import {
  LIMITS,
  defaultSettings,
  normalizeSettings,
  type AnnotationItem,
  type ImageStroke,
  type PendingBatch,
  type PinpointSaveResponse,
  type PinpointSettings,
  type Rect,
  type ReplyTextAnchor,
  type ScreenshotRef,
  type SiteAuthorization,
  type SiteExtensionDeclaration,
  type TargetElement,
  type TextAnchor,
  type TweakChange,
  type ChatCardItemSummary,
} from "../shared/protocol";
import { createId, sanitizeAnnotationItem, validateComment } from "../shared/sanitize";
import { normalizeOrigin, sanitizeSiteDeclaration } from "../shared/site-extension";
import { screenRectToImageRect } from "../shared/artifacts";
import { ApiError, ConflictError, createApi, type PinpointApi, type HealthResponse } from "./api";
import { describeError } from "./errors";
import { ADJUST_PROPERTY_IDS, buildTweaks, cancelAdjust, changedAdjustProperties, createAdjustState, hasAdjustChanges, previewChanges, redoAdjust, resetAdjustProperty, resetAllAdjust, setAdjustProperty, undoAdjust, type AdjustProvenance, type AdjustState } from "./adjust";
import { clampFloatingPosition, cropScreenshotRect, imageDisplayRect, intersectRect, isDragDistance, pageToHost, rectFromPoints, rectsEqual, type Point } from "./geometry";
import { emptyPinpointState, type DraftTarget, type EditorState, type ImageTool, type PageInfo, type PinpointState, type PinRuntime, type RuntimeAnchorState, type SessionSyncState, type SiteUiState, type Surface } from "./state";
import { ExternalStore, buildSaveRequest, createEmptySession, pendingItems, reduceConflict, reduceLoadFailure, reduceLoaded, reduceLocalItems, reduceSaveSuccess, reduceSyncFailure, recordChatSeqs } from "./store";
import { buildAnnotationItem, buildSurfaceKey } from "./build-item";
import {
  artifactAnchorState, artifactFileMatches, artifactSurfaceKey, browserAnchorState, browserSurfaceKey, groupItems, itemGroupKey, itemKindLabel, itemTargetSummary,
  itemsOnSurface, originOfUrl, replySurfaceKey, urlWithoutHash,
} from "./surface";
import { ArtifactManager } from "./artifacts/manager";
import type { ArtifactInfo, ExcelSelectionData } from "./artifacts/types";
import { basenameOf, visibleRectOf } from "./artifacts/dom";
import { BrowserWebview, discoverWebIframe, discoverWebview, elementVisible, isWebviewSupported, sessionScopeElement, webviewRect, type BrowserEventHandlers } from "./browser/webview-adapter";
import { ToolbarAdapter, type ToolbarLabels } from "./browser/toolbar-adapter";
import { captureAndUploadScreenshot } from "./screenshot";
import { matchSite, modeSelectors, findSiteObject, siteModes } from "./site/site-helpers";
import { ReplyChipEnhancer } from "./reply/reply-chip-enhancer";
import { REPLY_TEXT_SELECTORS, clearReplyHighlights, locateReplyText, readReplySelection, type ReplySelectionInfo } from "./reply/reply-text";
import type { PinpointContext, SidebarRightLike, Translate, WebviewElementLike } from "./types";

export interface ControllerDeps {
  ctx?: PinpointContext;
  api?: PinpointApi;
  t: Translate;
  sidebarRight?: SidebarRightLike;
  now?: () => number;
  makeId?: () => string;
  enableDom?: boolean;
}

type EditMap = Record<string, AnnotationItem>;
type LocatableItem = AnnotationItem | ChatCardItemSummary;
interface HtmlPageMeta {
  viewKey?: string;
  viewLabel?: string;
  route?: string;
  pageUrl?: string;
  documentId?: string;
  viewport?: { width: number; height: number; scrollX: number; scrollY: number };
}

export interface ControllerOptions extends ControllerDeps {}

/** Editor title key from the draft target. */
export function editorTitleKey(draft: DraftTarget): string {
  if (draft.surfaceKind === "reply-text") return "editor.titleReply";
  switch (draft.targetKind) {
    case "region": return draft.artifact?.kind === "image" ? "editor.titleImage" : "editor.titleRegion";
    case "text": return "editor.titleText";
    case "cell-range": return "editor.titleCellRange";
    case "reply-text": return "editor.titleReply";
    default: return "editor.titleElement";
  }
}

function isEditableTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el || typeof el.tagName !== "string") return false;
  const tag = el.tagName.toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  return Boolean(el.closest && el.closest('[contenteditable="true"], [role="textbox"]'));
}

function sameSite(a: SiteUiState | null, b: SiteUiState | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.origin === b.origin && a.authorized === b.authorized && a.activeModeId === b.activeModeId
    && a.activeObjectId === b.activeObjectId && JSON.stringify(a.declaration) === JSON.stringify(b.declaration);
}

function unionRects(rects: Rect[] | undefined): Rect | null {
  if (!rects || rects.length === 0) return null;
  let x1 = Infinity; let y1 = Infinity; let x2 = -Infinity; let y2 = -Infinity;
  for (const r of rects) {
    x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y);
    x2 = Math.max(x2, r.x + r.width); y2 = Math.max(y2, r.y + r.height);
  }
  if (!Number.isFinite(x1) || !Number.isFinite(y1) || x2 <= x1 || y2 <= y1) return null;
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

function syntheticTarget(rect: Rect, kind = "region"): TargetElement {
  return {
    selector: "", path: kind, tag: kind, role: kind, ariaName: "", text: "", rect,
    nodePosition: { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 },
  };
}

function sameSurfaceIdentity(a: Surface | null, b: Surface | null): boolean {
  if (a === b) return true;
  if (!a || !b || a.kind !== b.kind) return false;
  if (a.kind === "browser" && b.kind === "browser") {
    return a.page?.url === b.page?.url && a.page?.documentId === b.page?.documentId;
  }
  if (a.kind === "artifact" && b.kind === "artifact") {
    return a.info.kind === b.info.kind
      && a.info.resourceAddress === b.info.resourceAddress
      && a.info.filePath === b.info.filePath
      && a.info.tabId === b.info.tabId
      && a.info.container === b.info.container
      && a.info.previewEl === b.info.previewEl
      && a.info.viewKey === b.info.viewKey
      && a.info.sheetName === b.info.sheetName;
  }
  return false;
}

function sameSurface(a: Surface | null, b: Surface | null): boolean {
  if (!sameSurfaceIdentity(a, b)) return false;
  if (!a || !b) return a === b;
  if (!rectsEqual(a.visibleRect ?? null, b.visibleRect ?? null)) return false;
  if (a.kind === "browser" && b.kind === "browser") {
    return a.available === b.available && a.probeReady === b.probeReady && a.page?.title === b.page?.title && a.unavailableReason === b.unavailableReason;
  }
  if (a.kind === "artifact" && b.kind === "artifact") {
    return a.available === b.available && a.unavailableReason === b.unavailableReason && a.info.title === b.info.title
      && a.info.htmlMode === b.info.htmlMode && a.info.viewLabel === b.info.viewLabel
      && a.info.pageUrl === b.info.pageUrl && a.info.documentId === b.info.documentId;
  }
  return false;
}

function surfaceDefaultSubMode(surface: Surface): "element" | "region" | "text" {
  if (surface.kind === "artifact") {
    if (surface.info.kind === "pdf" || surface.info.kind === "office" || surface.info.kind === "excel") return "text";
    return "element";
  }
  return "element";
}

function isPointerCaptureSurface(surface: Surface): boolean {
  if (surface.kind === "browser") return surface.available;
  if (surface.info.kind === "html") return surface.available;
  if (surface.info.kind === "image") return surface.available;
  return false;
}

function draftFromItem(item: LocatableItem, anchorRect: Rect | null, t: Translate): DraftTarget {
  const draft: DraftTarget = {
    targetKind: item.kind,
    surfaceKind: item.surfaceKind,
    label: t("chat.itemLabel", { n: item.seq }),
    summary: itemTargetSummary(item as AnnotationItem, t),
    anchorRect,
  };
  if (item.target) draft.target = item.target as TargetElement;
  if ("areaRect" in item && item.areaRect) draft.areaRect = item.areaRect;
  if ("includedElements" in item && item.includedElements) draft.includedElements = item.includedElements;
  if ("selectedText" in item && item.selectedText) draft.selectedText = item.selectedText;
  if ("textAnchor" in item && item.textAnchor) draft.textAnchor = item.textAnchor;
  if ("artifact" in item && item.artifact) draft.artifact = { ...item.artifact };
  if ("replyText" in item && item.replyText) draft.replyText = item.replyText;
  if (item.pageUrl) draft.pageUrl = item.pageUrl;
  if (item.pageTitle) draft.pageTitle = item.pageTitle;
  if ("documentId" in item && item.documentId) draft.documentId = item.documentId;
  if ("theme" in item && item.theme) draft.theme = item.theme;
  if ("dpr" in item && item.dpr) draft.dpr = item.dpr;
  if ("viewport" in item && item.viewport) draft.viewport = item.viewport;
  if ("siteExtension" in item && item.siteExtension) {
    const se = item.siteExtension;
    draft.siteExtension = {
      siteOrigin: se.siteOrigin, extensionId: se.extensionId,
      ...(se.label ? { label: se.label } : {}), ...(se.objectId ? { objectId: se.objectId } : {}), ...(se.modeId ? { modeId: se.modeId } : {}),
    };
  }
  return draft;
}

/**
 * Central client controller. Owns session-isolated pending batches with optimistic CAS sync,
 * surface discovery (browser webview / artifact preview), selection/editor state, pins,
 * screenshots, site-extension bridging and reply/reply-text locating.
 */
export class PinpointController {
  readonly store = new ExternalStore<PinpointState>(emptyPinpointState(defaultSettings()));
  readonly api: PinpointApi;
  readonly t: Translate;
  readonly browser: BrowserWebview;
  readonly artifacts: ArtifactManager;
  readonly toolbar = new ToolbarAdapter();
  private deps: ControllerDeps;
  private ctx?: PinpointContext;
  private sidebarRight?: SidebarRightLike;
  private now: () => number;
  private makeId: () => string;
  private inflight = new Map<string, Promise<boolean>>();
  private surfaceSeq = 0;
  private pageSeq = 0;
  private hoverSeq = 0;
  private pinSeq = 0;
  private pinTimer: ReturnType<typeof setInterval> | null = null;
  private refreshRaf = 0;
  private hoverRaf = 0;
  private pendingHover: Point | null = null;
  private lastPointer: Point | null = null;
  private selectionTimer: ReturnType<typeof setTimeout> | null = null;
  private highlightTimer: ReturnType<typeof setTimeout> | null = null;
  private rectHighlightTimer: ReturnType<typeof setTimeout> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private toastSeq = 0;
  private domCleanup: Array<() => void> = [];
  private mutationObserver: MutationObserver | null = null;
  private surfaceResizeObserver: ResizeObserver | null = null;
  private observedSurfaceEl: Element | null = null;
  private observedSurfaceContainer: Element | null = null;
  private htmlPageMeta = new WeakMap<HTMLIFrameElement, HtmlPageMeta>();
  private htmlProbeFailedFrame: Element | null = null;
  private htmlProbeRetryAt = 0;
  private surfaceEpoch = 0;
  private geometryPumpRaf = 0;
  private geometryPumpUntil = 0;
  private pinsRefreshTimer: ReturnType<typeof setTimeout> | null = null;
  private chipEnhancer: ReplyChipEnhancer | null = null;
  private sentItems = new Map<string, Map<number, LocatableItem>>();
  private toolbarHostEl: Element | null = null;
  private siteBridgeInstalled = false;
  private siteBridgeBusy = false;
  private browserProbeReady = false;
  private htmlProbeReady = false;
  private browserSupportedFlag = true;
  private disposed = false;
  private domInstalled = false;
  private editorSeq = 0;

  constructor(deps: ControllerDeps) {
    this.deps = deps;
    this.ctx = deps.ctx;
    this.sidebarRight = deps.sidebarRight;
    this.api = deps.api ?? createApi();
    this.t = deps.t;
    this.now = deps.now ?? (() => Date.now());
    this.makeId = deps.makeId ?? (() => createId("ann"));
    this.artifacts = new ArtifactManager(this.sidebarRight);
    this.artifacts.setHandlers({
      onFrameEvent: (iframe, kind) => { this.handleArtifactFrameEvent(iframe, kind); },
    });
    this.browser = new BrowserWebview({
      onPageChanged: () => this.handleBrowserPageChanged(),
      onReady: () => this.handleBrowserReady(),
      onGeometryChanged: () => this.scheduleSurfaceRefresh(),
      onDetached: () => this.scheduleSurfaceRefresh(),
    });
  }

  // ------------------------------------------------------------------ surface runtime helpers

  private clippedVisibleRect(el: Element | null): Rect | undefined {
    if (!el || typeof window === "undefined") return undefined;
    const rect = visibleRectOf(el, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });
    if (!rect || rect.width < 4 || rect.height < 4) return undefined;
    return rect;
  }

  private sidebarAllows(el: Element | null): boolean {
    if (!el) return false;
    let expanded: boolean | undefined;
    try { expanded = this.sidebarRight?.isExpanded?.(); } catch { expanded = undefined; }
    if (expanded === false) {
      // Floating panes remain available while the docked sidebar is collapsed.
      try { if (el.closest("[data-dockkit-float]")) return true; } catch { /* noop */ }
      return false;
    }
    return true;
  }

  private clearPinsRefreshTimer(): void {
    if (this.pinsRefreshTimer) {
      clearTimeout(this.pinsRefreshTimer);
      this.pinsRefreshTimer = null;
    }
  }

  private schedulePinsRefresh(delay = 40): void {
    if (this.disposed || this.pinsRefreshTimer) return;
    const epoch = this.surfaceEpoch;
    this.pinsRefreshTimer = setTimeout(() => {
      this.pinsRefreshTimer = null;
      if (epoch !== this.surfaceEpoch) return;
      void this.refreshPins();
    }, delay);
  }

  private hasActiveSurfaceTransition(): boolean {
    if (typeof document === "undefined" || typeof document.getAnimations !== "function") return false;
    try {
      const surface = this.state.surface;
      const target = surface?.kind === "artifact" ? surface.info.previewEl : this.browser.el;
      if (!target) return false;
      const session = target.closest("[data-sidebar-right-session]");
      for (const anim of document.getAnimations()) {
        const playState = anim.playState as string;
        if (playState !== "running" && playState !== "pending") continue;
        const effect = anim.effect as KeyframeEffect | null;
        const el = effect?.target as Element | null;
        if (!el) continue;
        if (el === session || el.contains(target) || target.contains(el) || el.closest?.("[data-sidebar-right-session]")) return true;
      }
    } catch { /* noop */ }
    return false;
  }

  /** Keep overlay geometry in lockstep with DSH's sidebar slide/fullscreen transitions. */
  private scheduleGeometryPump(durationMs = 900): void {
    if (this.disposed || typeof requestAnimationFrame !== "function" || typeof performance === "undefined") return;
    const now = performance.now();
    this.geometryPumpUntil = Math.max(this.geometryPumpUntil, now + durationMs);
    if (this.geometryPumpRaf) return;
    const tick = (): void => {
      this.geometryPumpRaf = 0;
      if (this.disposed) return;
      this.refreshSurface();
      if (performance.now() < this.geometryPumpUntil || this.hasActiveSurfaceTransition()) {
        this.geometryPumpRaf = requestAnimationFrame(tick);
      }
    };
    this.geometryPumpRaf = requestAnimationFrame(tick);
  }

  /** Synchronously drop every transient overlay/editor tied to the old surface and clean it up. */
  private beginSurfaceInvalidation(oldSurface: Surface | null, clearPins = true): void {
    this.surfaceEpoch++;
    this.pinSeq++;
    this.hoverSeq++;
    this.editorSeq++;
    this.clearPinsRefreshTimer();
    const s = this.state;
    const patch: Partial<PinpointState> = { hover: null, drag: null, highlightPinId: null, highlightRect: null };
    if (clearPins && Object.keys(s.pins).length > 0) patch.pins = {};
    if (s.editor && s.editor.draft.surfaceKind !== "reply-text") {
      patch.editor = null;
      patch.replyDraft = null;
    }
    if (s.mode === "annotate") {
      patch.mode = "off";
      patch.paused = false;
      patch.subMode = "element";
      patch.surfaceNotice = null;
    }
    if (Object.keys(patch).length > 0) this.patch(patch);
    this.observeSurface(null);
    if (oldSurface) {
      void this.clearPreviewOn(oldSurface);
      if (oldSurface.kind === "browser") {
        void this.browser.exec("setPickingActive", false).catch(() => undefined);
      }
    }
    this.updateToolbar(this.toolbarHostEl);
    this.updateChipSeqs();
  }

  private applyHtmlMeta(info: ArtifactInfo, meta: HtmlPageMeta | undefined): void {
    if (!meta) return;
    if (meta.viewKey) info.viewKey = meta.viewKey; else delete info.viewKey;
    if (meta.viewLabel) info.viewLabel = meta.viewLabel; else delete info.viewLabel;
    if (meta.pageUrl) info.pageUrl = meta.pageUrl; else delete info.pageUrl;
    if (meta.documentId) info.documentId = meta.documentId; else delete info.documentId;
    if (meta.viewport) info.viewport = { ...meta.viewport }; else delete info.viewport;
  }

  private async readHtmlPageMeta(info: ArtifactInfo): Promise<HtmlPageMeta | null> {
    try {
      const raw = await this.artifacts.execHtml<{
        url?: string; documentId?: string; route?: string; viewKey?: string; viewLabel?: string;
        viewport?: { width?: number; height?: number; scrollX?: number; scrollY?: number };
      }>(info, "getPageInfo");
      if (!raw || typeof raw !== "object") return null;
      const meta: HtmlPageMeta = {};
      if (typeof raw.viewKey === "string" && raw.viewKey) meta.viewKey = raw.viewKey.slice(0, 200);
      if (typeof raw.viewLabel === "string" && raw.viewLabel) meta.viewLabel = raw.viewLabel.slice(0, 200);
      if (typeof raw.route === "string") meta.route = raw.route.slice(0, 300);
      if (meta.route) meta.pageUrl = meta.route;
      if (typeof raw.documentId === "string" && raw.documentId) meta.documentId = raw.documentId.slice(0, 120);
      if (raw.viewport) {
        const width = Number(raw.viewport.width); const height = Number(raw.viewport.height);
        const scrollX = Number(raw.viewport.scrollX) || 0; const scrollY = Number(raw.viewport.scrollY) || 0;
        if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
          meta.viewport = { width, height, scrollX, scrollY };
        }
      }
      const iframe = info.html?.iframe ?? (info.previewEl instanceof HTMLIFrameElement ? info.previewEl : null);
      if (iframe) this.htmlPageMeta.set(iframe, meta);
      return meta;
    } catch { return null; }
  }

  /** Ensure the HTML probe is alive, read its page meta, and re-key the active surface by view. */
  private async prepareHtmlSurface(info: ArtifactInfo, force = false): Promise<boolean> {
    const previewEl = info.html?.iframe ?? info.previewEl;
    const epoch = this.surfaceEpoch;
    this.htmlProbeFailedFrame = null;
    const ok = await this.artifacts.ensureHtmlProbe(info, force);
    const currentAfter = this.state.surface;
    const stillCurrent = Boolean(currentAfter && currentAfter.kind === "artifact" && currentAfter.info.kind === "html" && currentAfter.info.previewEl === previewEl);
    if (!ok) {
      this.htmlProbeReady = false;
      this.htmlProbeFailedFrame = previewEl;
      this.htmlProbeRetryAt = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 1200;
      if (stillCurrent && currentAfter && currentAfter.kind === "artifact") {
        this.patch({ surface: { ...currentAfter, available: false, unavailableReason: "artifacts.probeLost" } });
        this.syncPinTimer();
      }
      if (typeof setTimeout === "function") {
        setTimeout(() => {
          if (!this.disposed && this.htmlProbeFailedFrame === previewEl) this.scheduleSurfaceRefresh();
        }, 1250);
      }
      return false;
    }
    if (!stillCurrent) return false;
    if (epoch !== this.surfaceEpoch) return false;
    this.htmlProbeReady = true;
    this.htmlProbeFailedFrame = null;
    const meta = await this.readHtmlPageMeta(info);
    if (this.disposed || epoch !== this.surfaceEpoch) return false;
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.kind !== "html" || latest.info.previewEl !== previewEl) return false;
    if (!meta) {
      this.patch({ surface: { ...latest, available: false, unavailableReason: "artifacts.probeLost" } });
      this.syncPinTimer();
      return false;
    }
    const nextInfo: ArtifactInfo = { ...latest.info };
    this.applyHtmlMeta(nextInfo, meta);
    const nextKey = artifactSurfaceKey(this.state.activeSessionId ?? "", nextInfo.resourceAddress, nextInfo.filePath, nextInfo.tabId || nextInfo.title, nextInfo.viewKey);
    const viewChanged = Boolean(latest.info.viewKey && latest.info.viewKey !== nextInfo.viewKey)
      || (!latest.info.viewKey && Boolean(nextInfo.viewKey) && (this.state.mode === "annotate" || Boolean(this.state.editor)));
    if (viewChanged) {
      this.beginSurfaceInvalidation(latest, true);
      const current = this.state.surface;
      if (!current || current.kind !== "artifact" || current.info.previewEl !== previewEl) return false;
      const nextSurface: Surface = { ...current, info: nextInfo, available: true, unavailableReason: undefined };
      this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: null });
      this.observeSurface(nextSurface);
      this.updateToolbar(this.toolbarHostEl);
      this.syncPinTimer();
      this.refreshPinsSoon();
      return true;
    }
    const nextSurface: Surface = { ...latest, info: nextInfo, available: true, unavailableReason: undefined };
    this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: null });
    this.observeSurface(nextSurface);
    this.updateToolbar(this.toolbarHostEl);
    this.syncPinTimer();
    this.refreshPinsSoon();
    return true;
  }

  private async handleHtmlViewChanged(iframe: HTMLIFrameElement): Promise<void> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "html" || surface.info.previewEl !== iframe) return;
    const epoch = this.surfaceEpoch;
    let meta: HtmlPageMeta | null = null;
    try {
      if (!this.htmlProbeReady) {
        const ok = await this.artifacts.ensureHtmlProbe(surface.info);
        if (!ok) { await this.handleHtmlFrameLoad(iframe); return; }
        this.htmlProbeReady = true;
      }
      meta = await this.readHtmlPageMeta(surface.info);
    } catch { meta = null; }
    if (this.disposed || epoch !== this.surfaceEpoch) return;
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.kind !== "html" || latest.info.previewEl !== iframe) return;
    if (!meta) { await this.handleHtmlFrameLoad(iframe); return; }
    const nextInfo: ArtifactInfo = { ...latest.info };
    this.applyHtmlMeta(nextInfo, meta);
    const nextKey = artifactSurfaceKey(this.state.activeSessionId ?? "", nextInfo.resourceAddress, nextInfo.filePath, nextInfo.tabId || nextInfo.title, nextInfo.viewKey);
    if (latest.info.viewKey === nextInfo.viewKey) {
      const nextSurface: Surface = { ...latest, info: nextInfo, available: true, unavailableReason: undefined };
      this.patch({ surface: nextSurface, surfaceKey: nextKey });
      this.schedulePinsRefresh(0);
      return;
    }
    this.beginSurfaceInvalidation(latest, true);
    const cur = this.state.surface;
    if (!cur || cur.kind !== "artifact" || cur.info.previewEl !== iframe) return;
    const nextSurface: Surface = { ...cur, info: nextInfo, available: true, unavailableReason: undefined };
    this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: null });
    this.observeSurface(nextSurface);
    this.updateToolbar(this.toolbarHostEl);
    this.syncPinTimer();
    this.refreshPinsSoon();
  }

  private async handleHtmlFrameLoad(iframe: HTMLIFrameElement): Promise<void> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "html" || surface.info.previewEl !== iframe) return;
    this.beginSurfaceInvalidation(surface, true);
    this.htmlProbeReady = false;
    this.htmlPageMeta.delete(iframe);
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.previewEl !== iframe) return;
    const clearedInfo: ArtifactInfo = { ...latest.info };
    delete clearedInfo.viewKey; delete clearedInfo.viewLabel; delete clearedInfo.pageUrl; delete clearedInfo.documentId; delete clearedInfo.viewport;
    const cleared: Surface = { ...latest, info: clearedInfo, available: false, unavailableReason: "artifacts.probeLost" };
    const clearedKey = artifactSurfaceKey(this.state.activeSessionId ?? "", clearedInfo.resourceAddress, clearedInfo.filePath, clearedInfo.tabId || clearedInfo.title);
    this.patch({ surface: cleared, surfaceKey: clearedKey });
    this.syncPinTimer();
    const ok = await this.prepareHtmlSurface(clearedInfo, true);
    if (!ok && !this.disposed) {
      const cur = this.state.surface;
      if (cur && cur.kind === "artifact" && cur.info.previewEl === iframe && !cur.available) {
        this.toast("info", this.t("artifacts.probeLost"));
      }
    }
  }

  private handleArtifactFrameEvent(iframe: HTMLIFrameElement, kind: "view" | "geometry" | "load"): void {
    if (this.disposed) return;
    const surface = this.state.surface;
    const matches = Boolean(surface && surface.kind === "artifact" && surface.info.kind === "html"
      && (surface.info.html?.iframe === iframe || surface.info.previewEl === iframe));
    if (kind === "geometry") {
      if (matches) this.schedulePinsRefresh(24);
      return;
    }
    if (!matches) return;
    if (kind === "view") { void this.handleHtmlViewChanged(iframe); return; }
    if (kind === "load") void this.handleHtmlFrameLoad(iframe);
  }

  // ------------------------------------------------------------------ store helpers

  private get state(): PinpointState { return this.store.getSnapshot(); }

  private patch(partial: Partial<PinpointState>): void {
    this.store.update((s) => ({ ...s, ...partial }));
  }

  private patchSession(sessionId: string, updater: (session: SessionSyncState) => SessionSyncState): void {
    this.store.update((s) => {
      const current = s.sessions[sessionId] ?? createEmptySession(sessionId);
      const next = updater(current);
      if (next === current) return s;
      return { ...s, sessions: { ...s.sessions, [sessionId]: next } };
    });
    this.afterSessionChanged(sessionId);
  }

  private afterSessionChanged(sessionId: string): void {
    if (sessionId === this.state.activeSessionId) {
      this.syncPinTimer();
    }
    this.updateChipSeqs();
  }

  private patchEditor(partial: Partial<EditorState>): void {
    const editor = this.state.editor;
    if (!editor) return;
    this.patch({ editor: { ...editor, ...partial } });
  }

  toast(kind: "info" | "success" | "error", text: string, ms = 3600): void {
    const id = ++this.toastSeq;
    this.patch({ toast: { id, kind, text } });
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastTimer = null;
      if (this.state.toast?.id === id) this.patch({ toast: null });
    }, ms);
  }

  // ------------------------------------------------------------------ sessions

  setActiveSession(sessionId: string | null): void {
    if (this.state.activeSessionId === sessionId) return;
    const oldSurface = this.state.surface;
    this.surfaceEpoch++;
    this.pinSeq++;
    this.hoverSeq++;
    this.editorSeq++;
    this.clearPinsRefreshTimer();
    if (this.geometryPumpRaf) { try { cancelAnimationFrame(this.geometryPumpRaf); } catch { /* noop */ } this.geometryPumpRaf = 0; }
    if (oldSurface && (this.state.editor || this.state.mode === "annotate")) {
      void this.clearPreviewOn(oldSurface);
    }
    this.browser.detach();
    this.toolbarHostEl = null;
    this.browserProbeReady = false;
    this.htmlProbeReady = false;
    this.htmlProbeFailedFrame = null;
    this.htmlPageMeta = new WeakMap();
    this.siteBridgeInstalled = false;
    this.observeSurface(null);
    this.patch({
      activeSessionId: sessionId, mode: "off", paused: false, hover: null, drag: null, editor: null, replyDraft: null,
      site: null, pins: {}, highlightPinId: null, highlightRect: null, surface: null, surfaceKey: null, unsupportedPreview: null, surfaceNotice: null,
      injectFailed: false,
    });
    if (sessionId) void this.ensureSessionLoaded(sessionId);
    this.refreshSurface();
    this.updateChipSeqs();
  }

  async ensureSessionLoaded(sessionId: string): Promise<void> {
    const existing = this.state.sessions[sessionId];
    if (existing?.loaded || existing?.loading) return;
    this.patchSession(sessionId, (s) => ({ ...s, loading: true, error: null }));
    try {
      const batch = await this.api.getPending(sessionId);
      this.patchSession(sessionId, (s) => {
        const loaded = reduceLoaded(s, batch);
        return { ...loaded, loading: false };
      });
      if (sessionId === this.state.activeSessionId) this.refreshPinsSoon();
    } catch (error) {
      const message = describeError(error, this.t);
      this.patchSession(sessionId, (s) => ({ ...reduceLoadFailure(s, message), loading: false }));
      if (sessionId === this.state.activeSessionId) this.toast("error", this.t("attachment.loadFailed", { reason: message }));
    }
  }

  /** Refresh pending state for a session (e.g. after the composer sent a message). Remembers a sent snapshot. */
  async refreshSession(sessionId: string): Promise<void> {
    const session = this.state.sessions[sessionId];
    if (!session || session.loading || session.syncing || session.dirty) return;
    try {
      const batch = await this.api.getPending(sessionId);
      this.patchSession(sessionId, (s) => reduceLoaded(s, batch));
      if (sessionId === this.state.activeSessionId) {
        this.refreshPinsSoon();
        this.updateChipSeqs();
        if (this.state.editor && !batch && session.batch && session.batch.items.length > 0) {
          // pending was consumed by sending; close any stale editor
          this.patch({ editor: null });
        }
      }
    } catch { /* keep last known snapshot; sending may simply not have finished yet */ }
  }

  /** Serialized per-session optimistic sync (PUT with CAS / DELETE on empty). */
  private async syncNow(sessionId: string): Promise<boolean> {
    while (this.inflight.has(sessionId)) {
      try { await this.inflight.get(sessionId); } catch { /* loop re-reads state */ }
    }
    const session = this.state.sessions[sessionId];
    if (!session) return true;
    if (!session.dirty) return !session.error;
    if (!session.batch && !session.confirmed) {
      this.patchSession(sessionId, (s) => ({ ...s, dirty: false, error: null }));
      return true;
    }
    const snapshotView = this.state.sessions[sessionId] as SessionSyncState;
    const request = buildSaveRequest(snapshotView);
    this.patchSession(sessionId, (s) => ({ ...s, syncing: true }));
    const run = (async (): Promise<boolean> => {
      try {
        let response: PinpointSaveResponse;
        if (request.items.length === 0) {
          if (!snapshotView.confirmed) response = { ok: true, batch: null, revision: 0 };
          else response = await this.api.deletePending({ sessionId, expectedRevision: request.expectedRevision, ...(request.id ? { id: request.id } : {}) });
        } else {
          response = await this.api.savePending(request);
        }
        this.patchSession(sessionId, (s) => reduceSaveSuccess({ ...s, syncing: false }, response, request.items));
        return true;
      } catch (error) {
        if (error instanceof ConflictError) {
          this.patchSession(sessionId, (s) => ({ ...reduceConflict(s, error.latest), syncing: false }));
          this.toast("error", this.t("toast.conflict"));
        } else {
          const kind = request.items.length === 0 ? "clear" : "save";
          const message = describeError(error, this.t);
          this.patchSession(sessionId, (s) => ({ ...reduceSyncFailure({ ...s, syncing: false }, { kind, message }), syncing: false }));
          this.toast("error", this.t("toast.saveFailed", { reason: message }));
        }
        return false;
      }
    })();
    this.inflight.set(sessionId, run);
    let ok = false;
    try { ok = await run; } finally { this.inflight.delete(sessionId); }
    if (ok) {
      // Local edits that landed while the request was in flight are synced next (outside the inflight guard).
      const latest = this.state.sessions[sessionId];
      if (latest?.dirty && !latest.error) return await this.syncNow(sessionId);
    }
    return ok;
  }

  private lastSessionError(sessionId: string): string {
    const err = this.state.sessions[sessionId]?.error;
    return err?.message || this.t("errors.unknown");
  }

  // ------------------------------------------------------------------ pending mutations

  private commitItems(sessionId: string, items: AnnotationItem[]): void {
    this.patchSession(sessionId, (s) => reduceLocalItems(s, items, { now: this.now(), makeBatchId: this.makeId }));
  }

  async deleteItem(itemId: string): Promise<boolean> {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const session = this.state.sessions[sessionId];
    const items = pendingItems(session);
    if (!items.some((i) => i.id === itemId)) return false;
    const editor = this.state.editor;
    if (editor?.itemId === itemId) await this.clearPreview();
    this.commitItems(sessionId, items.filter((i) => i.id !== itemId));
    const ok = await this.syncNow(sessionId);
    if (ok) {
      if (this.state.editor?.itemId === itemId) this.patch({ editor: null, replyDraft: null });
      if (this.state.highlightPinId === itemId) this.patch({ highlightPinId: null });
      this.refreshPinsSoon();
      this.updateChipSeqs();
    } else if (this.state.editor && this.state.editor.adjust && hasAdjustChanges(this.state.editor.adjust)) {
      void this.applyAdjustPreview();
    }
    return ok;
  }

  async clearPending(sessionId: string): Promise<boolean> {
    const session = this.state.sessions[sessionId];
    if (!session || !session.batch) return true;
    if (this.state.editor && this.state.activeSessionId === sessionId) await this.clearPreview();
    this.patch({ editor: null, replyDraft: null, hover: null, drag: null });
    this.commitItems(sessionId, []);
    const ok = await this.syncNow(sessionId);
    if (ok) {
      this.patch({ pins: {}, highlightPinId: null, highlightRect: null });
      this.toast("info", this.t("attachment.cleared"));
    } else {
      this.toast("error", this.t("toast.clearFailed", { reason: this.lastSessionError(sessionId) }));
    }
    this.updateChipSeqs();
    return ok;
  }

  async discardAll(): Promise<void> {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return;
    const ok = await this.clearPending(sessionId);
    if (ok) this.toast("info", this.t("toast.discardDone"));
  }

  // ------------------------------------------------------------------ settings / health / sites

  async loadSettings(): Promise<void> {
    this.patch({ settingsLoading: true });
    try {
      const settings = normalizeSettings(await this.api.getSettings());
      this.patch({ settings, settingsLoading: false, settingsError: null });
    } catch (error) {
      this.patch({ settingsLoading: false, settingsError: describeError(error, this.t) });
    }
  }

  async updateSettings(patch: Partial<PinpointSettings>): Promise<boolean> {
    const previous = this.state.settings;
    const optimistic = normalizeSettings({ ...previous, ...patch });
    this.patch({ settings: optimistic, settingsError: null });
    try {
      const next = normalizeSettings(await this.api.putSettings(patch));
      this.patch({ settings: next, settingsError: null });
      return true;
    } catch (error) {
      this.patch({ settings: previous, settingsError: this.t("settings.saveFailed") });
      this.toast("error", this.t("settings.saveFailed"));
      void error;
      return false;
    }
  }

  async loadSites(): Promise<void> {
    this.patch({ sitesLoading: true, sitesError: null });
    try {
      const sites = await this.api.getSites(this.state.activeSessionId ?? undefined);
      this.patch({ sites, sitesLoading: false });
      this.refreshSiteState();
    } catch (error) {
      this.patch({ sitesLoading: false, sitesError: describeError(error, this.t) });
    }
  }

  async loadHealth(): Promise<void> {
    try {
      const health: HealthResponse = await this.api.getHealth();
      this.patch({ health: { storage: health.storage, version: health.version } });
    } catch (error) {
      this.patch({ health: { error: describeError(error, this.t) } });
    }
  }

  private updateSitesList(site: SiteAuthorization): void {
    this.store.update((s) => {
      const idx = s.sites.findIndex((x) => x.origin === site.origin);
      const sites = idx >= 0 ? s.sites.map((x, i) => (i === idx ? site : x)) : [...s.sites, site];
      return { ...s, sites };
    });
    this.refreshSiteState();
  }

  async setSiteEnabled(originInput: string, enabled: boolean): Promise<boolean> {
    let origin: string;
    try { origin = normalizeOrigin(originInput); } catch { return false; }
    const prev = this.state.site;
    if (prev && prev.origin === origin) this.patch({ site: { ...prev, busy: true } });
    try {
      const site = await this.api.putSite({ origin, enabled });
      const currentSite = this.state.site;
      if (currentSite && currentSite.origin === origin) this.patch({ site: { ...currentSite, busy: false } });
      this.updateSitesList(site);
      if (!enabled) {
        await this.removeSiteBridgeFromPage();
        this.toast("info", this.t("toast.siteRevoked"));
      } else {
        await this.installSiteBridgeAndRead();
      }
      return true;
    } catch (error) {
      if (prev) this.patch({ site: { ...prev, busy: false } });
      this.toast("error", this.t("settings.siteSaveFailed") + ": " + describeError(error, this.t));
      return false;
    }
  }

  private siteDeclaration(): SiteExtensionDeclaration | null {
    const site = this.state.site;
    if (!site?.authorized) return null;
    return site.declaration;
  }

  private refreshSiteState(): void {
    const surface = this.state.surface;
    let origin: string | null = null;
    if (surface?.kind === "browser" && surface.page) origin = originOfUrl(surface.page.url);
    if (!origin) {
      if (this.state.site) this.patch({ site: null });
      return;
    }
    const match = matchSite(this.state.sites, origin);
    const declaration = match?.authorized ? (match.declaration ?? null) : null;
    const prev = this.state.site;
    const prevMode = prev && prev.origin === origin ? prev.activeModeId : null;
    const activeModeId = prevMode && declaration && siteModes(declaration).some((m) => m.id === prevMode) ? prevMode : null;
    const next: SiteUiState = {
      origin, authorized: Boolean(match?.authorized), declaration, activeModeId, activeObjectId: null,
      busy: prev && prev.origin === origin ? Boolean(prev.busy) : false,
    };
    if (!sameSite(prev, next)) this.patch({ site: next });
  }

  private async installSiteBridgeAndRead(): Promise<void> {
    if (this.siteBridgeBusy) return;
    const surface = this.state.surface;
    const site = this.state.site;
    if (!site?.authorized || surface?.kind !== "browser" || !this.browser.connected) return;
    this.siteBridgeBusy = true;
    try {
      const installed = await this.browser.exec<boolean>("installSiteBridge");
      if (!installed) return;
      this.siteBridgeInstalled = true;
      let raw: unknown = null;
      try { raw = await this.browser.exec<unknown>("getSiteDeclaration"); } catch { raw = null; }
      if (raw) {
        const declaration = sanitizeSiteDeclaration(raw);
        const auth = this.state.sites.find((s) => s.origin === site.origin);
        if (JSON.stringify(auth?.declaration ?? null) !== JSON.stringify(declaration)) {
          try {
            const saved = await this.api.putSiteDeclaration({ origin: site.origin, declaration });
            this.updateSitesList(saved);
            return;
          } catch (error) {
            this.toast("error", this.t("settings.siteSaveFailed") + ": " + describeError(error, this.t));
          }
        }
      }
      this.refreshSiteState();
    } catch (error) {
      if (!(error instanceof Error && /missing|execute/i.test(error.message))) {
        // bridge installation failures are non-fatal; keep standard mode working
      }
    } finally {
      this.siteBridgeBusy = false;
    }
  }

  private async removeSiteBridgeFromPage(): Promise<void> {
    if (this.state.surface?.kind !== "browser" || !this.browser.connected) return;
    try { await this.browser.exec("removeSiteBridge"); } catch { /* ignore */ }
    this.siteBridgeInstalled = false;
  }

  selectSiteMode(modeId: string | null): void {
    const site = this.state.site;
    const declaration = this.siteDeclaration();
    if (!site?.authorized || !declaration) return;
    if (modeId !== null && !siteModes(declaration).some((m) => m.id === modeId)) return;
    this.patch({ site: { ...site, activeModeId: modeId }, hover: null });
  }

  async selectSiteObject(objectId: string): Promise<void> {
    const site = this.state.site;
    const declaration = this.siteDeclaration();
    if (!site?.authorized || !declaration) return;
    const object = findSiteObject(declaration, objectId);
    if (!object) return;
    try {
      const res = await this.callProbe<{ found: boolean; target?: TargetElement }>("describe", object.selector);
      if (!res?.found || !res.target) {
        this.toast("error", this.t("mode.siteObjectMissing", { label: object.label || object.id }));
        return;
      }
      await this.openElementEditor(res.target, {
        siteOrigin: site.origin, extensionId: declaration.id, ...(declaration.label ? { label: declaration.label } : {}), objectId: object.id,
      });
    } catch {
      this.toast("error", this.t("mode.siteObjectMissing", { label: object.label || object.id }));
    }
  }

  // ------------------------------------------------------------------ surface discovery

  private updateToolbar(host: Element | null): void {
    const mode = this.state.mode;
    if (!host || !host.isConnected) {
      this.toolbar.detach();
      this.toolbarHostEl = null;
      if (this.state.toolbarFallback) this.patch({ toolbarFallback: false });
      return;
    }
    const isWebview = host.tagName.toLowerCase() === "webview";
    const labels: ToolbarLabels = isWebview
      ? { label: this.t("tool.annotate"), title: this.t(mode === "annotate" ? "tool.exit" : "tool.enter"), disabled: false }
      : { label: this.t("tool.annotate"), title: this.t("tool.unsupported"), disabled: true };
    if (this.toolbarHostEl !== host || this.toolbar.current === "none") {
      this.toolbarHostEl = host;
      this.toolbar.attach(host as WebviewElementLike, labels, () => { void this.toggleMode(); });
    }
    this.toolbar.update(labels, mode === "annotate", host);
    const fallback = this.toolbar.current === "floating";
    if (fallback !== this.state.toolbarFallback) {
      this.patch({ toolbarFallback: fallback });
      if (fallback) this.toast("info", this.t("tool.toolbarFallback"));
    }
  }

  private findToolbarHost(sessionId: string | null): Element | null {
    const webview = discoverWebview(sessionId);
    if (webview) return webview;
    let candidates: WebviewElementLike[] = [];
    try { candidates = Array.from(document.querySelectorAll<WebviewElementLike>('webview[data-sidebar-browser-frame="webview"]')); } catch { candidates = []; }
    const scoped = sessionId ? candidates.filter((el) => Boolean(el.closest('[data-sidebar-right-session="' + sessionId.replace(/"/g, '\\"') + '"]'))) : candidates;
    const visible = scoped.find((el) => elementVisible(el, 40)) ?? scoped[0];
    if (visible) return visible;
    if (!this.browserSupportedFlag) return discoverWebIframe();
    return null;
  }

  private applyGeometryToPins(dx: number, dy: number, nextSurface: Surface | null): void {
    const current = this.state.pins;
    if (!nextSurface || Object.keys(current).length === 0) return;
    const clip = nextSurface.visibleRect ?? nextSurface.rect;
    let changed = false;
    const pins: Record<string, PinRuntime> = {};
    for (const [id, pin] of Object.entries(current)) {
      let rect = pin.rect;
      let rects = pin.rects;
      if (dx !== 0 || dy !== 0) {
        if (rect) { rect = { ...rect, x: rect.x + dx, y: rect.y + dy }; changed = true; }
        if (rects) { rects = rects.map((r) => ({ ...r, x: r.x + dx, y: r.y + dy })); changed = true; }
      }
      let visible = pin.visible;
      if (pin.anchorState === "ok" && rect) {
        visible = Boolean(intersectRect(rect, clip)) || Boolean(rects?.some((r) => Boolean(intersectRect(r, clip))));
      } else {
        visible = false;
      }
      if (visible !== pin.visible) changed = true;
      const nextPin: PinRuntime = { rect, anchorState: pin.anchorState, visible };
      if (rects) nextPin.rects = rects;
      pins[id] = nextPin;
    }
    if (changed) this.patch({ pins });
  }

  /** Synchronous surface discovery, throttled by scheduleSurfaceRefresh. */
  refreshSurface(): void {
    if (this.disposed) return;
    if (typeof document === "undefined") return;
    const seq = ++this.surfaceSeq;
    const sessionId = this.state.activeSessionId;
    const supported = isWebviewSupported();
    this.browserSupportedFlag = supported;
    if (supported !== this.state.browserSupported) this.patch({ browserSupported: supported });

    const prevSurfaceRef = this.state.surface;
    let webviewEl = discoverWebview(sessionId);
    if (webviewEl && !this.sidebarAllows(webviewEl)) webviewEl = null;
    const toolbarHost = this.findToolbarHost(sessionId);
    const discovery = this.artifacts.discover(sessionId);
    let unsupported = discovery.unsupported ?? null;
    let nextSurface: Surface | null = null;
    let nextKey: string | null = null;

    if (!supported) {
      // DSH Web / non-Electron hosts: never inject scripts or show annotation UI; explain why.
      const previewRect = discovery.info ? this.artifacts.rectOf(discovery.info) : null;
      if (previewRect) {
        unsupported = { reasonKey: "pins.unsupportedWeb", rect: previewRect, title: discovery.info?.title || "" };
      } else if (discovery.unsupported) {
        unsupported = { reasonKey: "pins.unsupportedWeb", rect: discovery.unsupported.rect, title: discovery.unsupported.title };
      }
    } else if (webviewEl) {
      this.browser.attach(webviewEl);
      const prev = this.state.surface;
      const prevPage = prev?.kind === "browser" && prev.page ? prev.page : null;
      const visibleRect = this.clippedVisibleRect(webviewEl);
      if (visibleRect) {
        nextSurface = { kind: "browser", rect: webviewRect(webviewEl), visibleRect, available: this.browserProbeReady, probeReady: this.browserProbeReady, page: prevPage };
        nextKey = nextSurface.page ? browserSurfaceKey(sessionId ?? "", nextSurface.page.url, nextSurface.page.documentId) : null;
      }
    } else if (discovery.info && this.sidebarAllows(discovery.info.container)) {
      const info = discovery.info;
      if (info.kind === "html") {
        const iframe = info.html?.iframe ?? (info.previewEl instanceof HTMLIFrameElement ? info.previewEl : null);
        if (iframe) {
          const cached = this.htmlPageMeta.get(iframe);
          if (cached) this.applyHtmlMeta(info, cached);
        }
        if (prevSurfaceRef?.kind !== "artifact" || prevSurfaceRef.info.kind !== "html" || prevSurfaceRef.info.previewEl !== info.previewEl) {
          this.htmlProbeReady = false;
          this.htmlProbeFailedFrame = null;
        }
      }
      const rect = this.artifacts.rectOf(info);
      const visibleRect = this.clippedVisibleRect(info.previewEl);
      if (visibleRect) {
        let available = true;
        let reason: string | undefined;
        if (!info.resourceAddress && !info.filePath) { available = false; reason = "artifacts.noSource"; }
        if (info.kind === "html") {
          const mode = this.artifacts.htmlMode(info);
          info.htmlMode = mode;
          if (mode === "static") { available = false; reason = "artifacts.htmlStatic"; }
          else if (mode === "opaque") { available = false; reason = "artifacts.htmlOpaque"; }
          else if (this.htmlProbeFailedFrame === info.previewEl && typeof performance !== "undefined" && performance.now() < this.htmlProbeRetryAt) {
            available = false; reason = "artifacts.probeLost";
          }
        }
        nextSurface = {
          kind: "artifact", info, rect, visibleRect, available,
          ...(reason ? { unavailableReason: reason } : {}),
        };
        nextKey = artifactSurfaceKey(sessionId ?? "", info.resourceAddress, info.filePath, info.tabId || info.title, info.viewKey);
        unsupported = null;
      }
    }

    // Preserve browser page info when rect-only changes.
    if (nextSurface?.kind === "browser" && nextSurface.page === null) {
      const prev = this.state.surface;
      if (prev?.kind === "browser" && prev.page) nextSurface.page = prev.page;
    }
    const prevSurface = this.state.surface;
    const identityChanged = !sameSurfaceIdentity(prevSurface, nextSurface);
    const metaChanged = !sameSurface(prevSurface, nextSurface) || !rectsEqual(prevSurface?.rect ?? null, nextSurface?.rect ?? null);
    if (identityChanged) {
      if (prevSurface) this.beginSurfaceInvalidation(prevSurface, true);
      this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: unsupported });
      this.observeSurface(nextSurface);
      if (nextSurface?.kind === "browser" && this.state.mode === "annotate") this.browserProbeReady = Boolean(nextSurface.probeReady);
      this.updateToolbar(toolbarHost);
      this.syncPinTimer();
      if (nextSurface) this.refreshPinsSoon();
    } else if (metaChanged) {
      const dx = prevSurface && nextSurface ? nextSurface.rect.x - prevSurface.rect.x : 0;
      const dy = prevSurface && nextSurface ? nextSurface.rect.y - prevSurface.rect.y : 0;
      this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: unsupported });
      this.applyGeometryToPins(dx, dy, nextSurface);
      this.observeSurface(nextSurface);
      this.schedulePinsRefresh(60);
      this.updateToolbar(toolbarHost);
      this.syncPinTimer();
    } else {
      if ((this.state.unsupportedPreview === null) !== (unsupported === null)) {
        this.patch({ unsupportedPreview: unsupported });
      }
      this.updateToolbar(toolbarHost);
    }

    if (seq === this.surfaceSeq) {
      if (nextSurface?.kind === "browser" && webviewEl && (!this.browserProbeReady || !nextSurface.page)) void this.syncBrowserPage(webviewEl);
      if (nextSurface?.kind === "artifact" && nextSurface.info.kind === "html" && nextSurface.info.htmlMode !== "static" && nextSurface.info.htmlMode !== "opaque") {
        const iframe = nextSurface.info.html?.iframe ?? (nextSurface.info.previewEl instanceof HTMLIFrameElement ? nextSurface.info.previewEl : null);
        const metaLoaded = Boolean(nextSurface.info.viewKey) || Boolean(iframe && this.htmlPageMeta.has(iframe));
        const retryReady = this.htmlProbeFailedFrame !== nextSurface.info.previewEl
          || typeof performance === "undefined" || performance.now() >= this.htmlProbeRetryAt;
        if ((!this.htmlProbeReady || !metaLoaded) && retryReady) void this.prepareHtmlSurface(nextSurface.info);
      }
      this.refreshSiteState();
      this.syncPinTimer();
    }
  }

  private observeSurface(surface: Surface | null): void {
    const el = surface == null ? null : (surface.kind === "browser" ? this.browser.el : surface.info.previewEl);
    const container = surface?.kind === "artifact" ? surface.info.container : null;
    if (this.observedSurfaceEl === el && this.observedSurfaceContainer === container) return;
    try { this.surfaceResizeObserver?.disconnect(); } catch { /* noop */ }
    this.observedSurfaceEl = el;
    this.observedSurfaceContainer = container;
    if (el && typeof ResizeObserver !== "undefined") {
      this.surfaceResizeObserver = new ResizeObserver(() => this.scheduleSurfaceRefresh());
      try { this.surfaceResizeObserver.observe(el); } catch { /* noop */ }
      if (container && container !== el) { try { this.surfaceResizeObserver.observe(container); } catch { /* noop */ } }
    }
  }

  private async syncBrowserPage(webviewEl: WebviewElementLike): Promise<void> {
    const seq = ++this.pageSeq;
    const sessionId = this.state.activeSessionId;
    let info: PageInfo | null = null;
    try {
      if (!this.browserProbeReady) {
        const ok = await this.browser.injectProbe();
        if (seq !== this.pageSeq) return;
        this.browserProbeReady = ok;
        if (!ok) {
          if (this.state.surface?.kind === "browser") this.patch({ surface: { ...this.state.surface, available: false, probeReady: false, unavailableReason: "pins.injectFailed" }, injectFailed: true });
          return;
        }
      }
      const raw = await this.browser.exec<{ url: string; title: string; documentId: string; viewport: { width: number; height: number; scrollX: number; scrollY: number }; dpr: number; theme: string }>("getPageInfo");
      if (seq !== this.pageSeq || sessionId !== this.state.activeSessionId) return;
      if (!raw || !raw.url) return;
      info = {
        url: raw.url, title: raw.title || "", documentId: raw.documentId || "",
        theme: raw.theme === "dark" ? "dark" : "light", dpr: raw.dpr || 1,
        viewport: {
          width: raw.viewport?.width || 0, height: raw.viewport?.height || 0,
          scrollX: raw.viewport?.scrollX || 0, scrollY: raw.viewport?.scrollY || 0,
        },
      };
      const prev = this.state.surface;
      if (!prev || prev.kind !== "browser" || this.browser.el !== webviewEl) return;
      const key = browserSurfaceKey(sessionId ?? "", info.url, info.documentId);
      const prevKey = this.state.surfaceKey;
      const nextSurface: Surface = { ...prev, page: info, available: true, probeReady: true, unavailableReason: undefined };
      const changedIdentity = Boolean(prevKey && prevKey !== key);
      if (changedIdentity) {
        this.beginSurfaceInvalidation(prev, true);
        this.patch({ surface: nextSurface, surfaceKey: key, injectFailed: false, unsupportedPreview: null });
        this.observeSurface(nextSurface);
        this.updateToolbar(this.toolbarHostEl);
      } else {
        this.patch({ surface: nextSurface, surfaceKey: key, injectFailed: false });
      }
      this.refreshSiteState();
      if (this.state.site?.authorized) void this.installSiteBridgeAndRead();
      this.refreshPinsSoon();
    } catch {
      if (seq !== this.pageSeq) return;
      this.browserProbeReady = false;
      if (this.state.surface?.kind === "browser") {
        this.patch({ surface: { ...this.state.surface, available: false, probeReady: false, unavailableReason: "pins.injectFailed" }, injectFailed: true });
      }
    }
  }

  private async ensureHtmlProbe(info: ArtifactInfo): Promise<void> {
    await this.prepareHtmlSurface(info);
  }

  private handleBrowserReady(): void {
    this.browserProbeReady = false;
    void (async () => {
      const ok = await this.browser.injectProbe();
      this.browserProbeReady = ok;
      this.scheduleSurfaceRefresh();
      if (ok) {
        this.refreshSurface();
        if (this.state.surface?.kind === "browser") {
          await this.syncBrowserPage(this.browser.el as WebviewElementLike);
        }
      }
    })();
  }

  private handleBrowserPageChanged(): void {
    // Page navigated: leave annotation mode, rollback previews, refresh identity/pins.
    this.browserProbeReady = false;
    this.htmlProbeReady = false;
    this.siteBridgeInstalled = false;
    if (this.state.mode === "annotate") void this.exitMode();
    else if (this.state.editor) void this.closeEditor();
    this.scheduleSurfaceRefresh();
  }

  scheduleSurfaceRefresh(): void {
    if (this.disposed || this.refreshRaf) return;
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn: () => void) => setTimeout(fn, 16) as unknown as number;
    this.refreshRaf = raf(() => {
      this.refreshRaf = 0;
      this.refreshSurface();
    });
  }

  // ------------------------------------------------------------------ mode / submode

  setSubMode(subMode: "element" | "region" | "text"): void {
    const surface = this.state.surface;
    if (surface?.kind === "artifact") {
      const k = surface.info.kind;
      if ((k === "pdf" || k === "office" || k === "excel") && subMode !== "text") return;
      if (k === "image") return;
    }
    this.patch({ subMode, hover: null });
  }

  setImageTool(tool: ImageTool): void {
    this.patch({ imageTool: tool, hover: null });
  }

  private async enterMode(): Promise<boolean> {
    const surface = this.state.surface;
    if (!surface) { this.toast("info", this.t("tool.noPage")); return false; }
    if (surface.kind === "artifact" && !surface.available) { this.toast("info", this.t(surface.unavailableReason || "tool.noPage")); return false; }
    if (surface.kind === "browser") {
      if (!this.browser.connected || !this.browser.el) { this.toast("error", this.t("pins.noWebview")); return false; }
      if (!surface.page) await this.syncBrowserPage(this.browser.el);
      const ok = await this.browser.injectProbe();
      if (!ok) {
        this.browserProbeReady = false;
        this.patch({ injectFailed: true });
        this.toast("error", this.t("toast.injectFailed"));
        return false;
      }
      this.browserProbeReady = true;
      const cur = this.state.surface;
      if (!cur || cur.kind !== "browser" || !cur.page) {
        await this.syncBrowserPage(this.browser.el);
      }
      const latest = this.state.surface;
      if (!latest || latest.kind !== "browser" || !latest.page) { this.toast("error", this.t("pins.noWebview")); return false; }
      this.patch({ surface: { ...latest, available: true, probeReady: true, unavailableReason: undefined } });
      try { await this.browser.exec("setPickingActive", true); } catch { /* probe may be resetting */ }
    } else {
      const info = surface.info;
      if (!info.resourceAddress && !info.filePath) { this.toast("error", this.t("artifacts.noSource")); return false; }
      if (info.kind === "html") {
        const ok = await this.prepareHtmlSurface(info);
        if (!ok) { this.toast("error", this.t("artifacts.probeLost")); return false; }
        this.htmlProbeReady = true;
      }
    }
    const finalSurface = this.state.surface;
    if (!finalSurface) return false;
    if (finalSurface.kind === "artifact" && finalSurface.info.kind === "html" && !finalSurface.info.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return false;
    }
    this.patch({
      mode: "annotate", subMode: surfaceDefaultSubMode(finalSurface), imageTool: "region", paused: false,
      hover: null, drag: null, editor: null, replyDraft: null, surfaceNotice: null,
      surfaceKey: this.currentSurfaceKey(),
    });
    this.afterModeChanged();
    return true;
  }

  async exitMode(): Promise<void> {
    if (this.state.mode !== "annotate") return;
    const oldSurface = this.state.surface;
    this.hoverSeq++;
    this.editorSeq++;
    this.patch({ mode: "off", paused: false, hover: null, drag: null, editor: null, replyDraft: null, subMode: "element" });
    await this.clearPreviewOn(oldSurface);
    if (oldSurface?.kind === "browser" && this.browser.connected) {
      try { await this.browser.exec("setPickingActive", false); } catch { /* page changed */ }
    }
    this.syncPinTimer();
    this.updateToolbar(this.toolbarHostEl);
    this.refreshPinsSoon();
  }

  async toggleMode(): Promise<void> {
    if (this.state.mode === "annotate") await this.exitMode();
    else await this.enterMode();
  }

  setPaused(paused: boolean): void {
    if (this.state.paused === paused) return;
    this.patch({ paused, ...(paused ? { hover: null, drag: null } : {}) });
  }

  togglePinsHidden(): void {
    const nextHidden = !this.state.pinsHidden;
    this.patch({ pinsHidden: nextHidden });
    this.syncPinTimer();
    if (!nextHidden) this.refreshPinsSoon();
  }

  setModeBarPos(pos: Point | null, size?: { width: number; height: number }): void {
    if (pos === null) { this.patch({ modeBarPos: null }); return; }
    if (typeof window === "undefined") return;
    const barSize = size ?? { width: 520, height: 48 };
    this.patch({ modeBarPos: clampFloatingPosition(pos, barSize, { width: window.innerWidth, height: window.innerHeight }, 6) });
  }

  private afterModeChanged(): void {
    this.syncPinTimer();
    this.refreshPinsSoon();
    this.updateToolbar(this.toolbarHostEl);
    if (this.state.site?.authorized) void this.installSiteBridgeAndRead();
  }

  private currentSurfaceKey(): string | null {
    const s = this.state;
    const sessionId = s.activeSessionId;
    if (!sessionId || !s.surface) return null;
    if (s.surface.kind === "browser") {
      return s.surface.page ? browserSurfaceKey(sessionId, s.surface.page.url, s.surface.page.documentId) : null;
    }
    return artifactSurfaceKey(sessionId, s.surface.info.resourceAddress, s.surface.info.filePath, s.surface.info.tabId || s.surface.info.title, s.surface.info.viewKey);
  }

  // ------------------------------------------------------------------ probe helpers

  private async callProbeOn<T = unknown>(surface: Surface | null, method: string, ...args: unknown[]): Promise<T> {
    if (!surface) throw new Error("no-surface");
    if (surface.kind === "browser") return await this.browser.exec<T>(method, ...args);
    if (surface.info.kind === "html") {
      try {
        return await this.artifacts.execHtml<T>(surface.info, method, ...args);
      } catch (error) {
        // The iframe document may have been replaced/navigated (preview reload); re-inject once and retry.
        const message = error instanceof Error ? error.message : "";
        if (/probe-missing|no-html-frame|bridge-timeout|bridge-post-failed|bridge-reloaded|bridge-disposed/.test(message)) {
          const ok = await this.artifacts.ensureHtmlProbe(surface.info, true);
          if (ok) {
            const iframe = surface.info.html?.iframe ?? (surface.info.previewEl instanceof HTMLIFrameElement ? surface.info.previewEl : null);
            if (iframe) void this.handleHtmlViewChanged(iframe);
            return await this.artifacts.execHtml<T>(surface.info, method, ...args);
          }
        }
        throw error;
      }
    }
    throw new Error("surface-not-probe");
  }

  private async callProbe<T = unknown>(method: string, ...args: unknown[]): Promise<T> {
    return await this.callProbeOn(this.state.surface, method, ...args);
  }

  private async clearPreviewOn(surface: Surface | null): Promise<void> {
    if (!surface) return;
    try { await this.callProbeOn(surface, "clearPreview"); } catch { /* no surface/probe */ }
  }

  private async probeInfoFor(surface: Surface | null): Promise<PageInfo | null> {
    if (!surface) return null;
    try {
      const raw = await this.callProbeOn<{
        url: string; title: string; documentId: string; route?: string; viewKey?: string; viewLabel?: string;
        viewport: { width: number; height: number; scrollX: number; scrollY: number }; dpr: number; theme: string;
      }>(surface, "getPageInfo");
      if (!raw || !raw.url) return null;
      const out: PageInfo = {
        url: raw.url, title: raw.title || "", documentId: raw.documentId || "",
        theme: raw.theme === "dark" ? "dark" : "light", dpr: raw.dpr || 1,
        viewport: {
          width: raw.viewport?.width || 0, height: raw.viewport?.height || 0,
          scrollX: raw.viewport?.scrollX || 0, scrollY: raw.viewport?.scrollY || 0,
        },
      };
      if (typeof raw.route === "string" && raw.route) out.route = raw.route;
      if (typeof raw.viewKey === "string" && raw.viewKey) out.viewKey = raw.viewKey.slice(0, 200);
      if (typeof raw.viewLabel === "string" && raw.viewLabel) out.viewLabel = raw.viewLabel.slice(0, 200);
      return out;
    } catch { return null; }
  }

  private probeInfo(): Promise<PageInfo | null> {
    return this.probeInfoFor(this.state.surface);
  }

  private toHost(rect: Rect): Rect {
    const surface = this.state.surface;
    if (!surface) return rect;
    return pageToHost(rect, surface.rect);
  }

  private pageMetadata(surface: Surface, page: PageInfo | null): Partial<DraftTarget> {
    const out: Partial<DraftTarget> = {};
    const url = surface.kind === "browser"
      ? (page?.url || "")
      : (page?.route || surface.info.pageUrl || surface.info.filePath || surface.info.resourceAddress || "");
    if (url) out.pageUrl = url;
    const title = page?.title || (surface.kind === "artifact" ? surface.info.title : "");
    if (title) out.pageTitle = title;
    if (page?.documentId) out.documentId = page.documentId;
    if (page?.theme) out.theme = page.theme;
    if (page?.dpr) out.dpr = page.dpr;
    if (page?.viewport) out.viewport = page.viewport;
    if (surface.kind === "artifact") {
      const info = surface.info;
      const artifact: NonNullable<DraftTarget["artifact"]> = { kind: "html" };
      if (info.filePath) artifact.filePath = info.filePath;
      if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
      artifact.mimeType = "text/html";
      const viewKey = page?.viewKey || info.viewKey;
      if (viewKey) artifact.viewKey = viewKey;
      const viewLabel = page?.viewLabel || info.viewLabel;
      if (viewLabel) artifact.viewLabel = viewLabel;
      out.artifact = artifact;
    }
    return out;
  }

  // ------------------------------------------------------------------ pointer / selection

  private surfaceLocal(hostX: number, hostY: number): Point {
    const surface = this.state.surface;
    if (!surface) return { x: hostX, y: hostY };
    return { x: hostX - surface.rect.x, y: hostY - surface.rect.y };
  }

  hoverAt(hostX: number, hostY: number): void {
    this.lastPointer = { x: hostX, y: hostY };
    if (this.state.mode !== "annotate" || this.state.paused || this.state.editor) {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    const surface = this.state.surface;
    if (!surface || !isPointerCaptureSurface(surface)) {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    if (surface.kind === "artifact" && surface.info.kind === "image") {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    if (this.state.subMode === "text") {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    const local = this.surfaceLocal(hostX, hostY);
    const seq = ++this.hoverSeq;
    const epoch = this.surfaceEpoch;
    const declaration = this.siteDeclaration();
    const selectors = declaration && this.state.site?.activeModeId ? modeSelectors(declaration, this.state.site.activeModeId) : null;
    void (async () => {
      try {
        let target: TargetElement | null = null;
        let siteModeId: string | undefined;
        if (selectors && selectors.length > 0 && surface.kind === "browser") {
          const res = await this.callProbeOn<{ matched: boolean; target?: TargetElement }>(surface, "hitTestMode", selectors, local.x, local.y);
          if (seq !== this.hoverSeq || epoch !== this.surfaceEpoch) return;
          if (res?.matched && res.target) { target = res.target; siteModeId = this.state.site?.activeModeId ?? undefined; }
        } else {
          const res = await this.callProbeOn<{ found: boolean; crossOrigin?: boolean; target?: TargetElement }>(surface, "hitTest", local.x, local.y);
          if (seq !== this.hoverSeq || epoch !== this.surfaceEpoch) return;
          if (res?.crossOrigin) {
            this.patch({ hover: res.target ? { target: res.target, rect: this.toHost(res.target.rect), label: this.t("pins.crossOrigin"), crossOrigin: true } : null });
            return;
          }
          if (res?.found && res.target) target = res.target;
        }
        if (!target) { this.patch({ hover: null }); return; }
        const label = target.ariaName || target.text || target.selector || target.tag;
        this.patch({ hover: { target, rect: this.toHost(target.rect), label }, ...(siteModeId ? {} : {}) });
      } catch {
        if (seq === this.hoverSeq && epoch === this.surfaceEpoch) this.patch({ hover: null });
      }
    })();
  }

  private scheduleHover(hostX: number, hostY: number): void {
    this.lastPointer = { x: hostX, y: hostY };
    if (this.hoverRaf) return;
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn: () => void) => setTimeout(fn, 16) as unknown as number;
    this.hoverRaf = raf(() => {
      this.hoverRaf = 0;
      const p = this.pendingHover;
      this.pendingHover = null;
      if (p) this.hoverAt(p.x, p.y);
    });
    this.pendingHover = { x: hostX, y: hostY };
  }

  pointerMove(hostX: number, hostY: number): void {
    const drag = this.state.drag;
    if (!drag) { this.scheduleHover(hostX, hostY); return; }
    let dragging = drag.dragging;
    if (!dragging && isDragDistance(drag.start, { x: hostX, y: hostY })) dragging = true;
    const nextDrag = { ...drag, current: { x: hostX, y: hostY }, dragging };
    if (dragging && drag.mode === "pen") {
      const stroke = drag.stroke ? [...drag.stroke] : [];
      const last = stroke[stroke.length - 1];
      if (!last || Math.hypot(last.x - hostX, last.y - hostY) >= 1.5) stroke.push({ x: hostX, y: hostY });
      nextDrag.stroke = stroke;
    }
    this.patch({ drag: nextDrag });
    if (dragging && drag.mode === "text") {
      const surface = this.state.surface;
      if (surface) {
        const start = this.surfaceLocal(drag.start.x, drag.start.y);
        const end = this.surfaceLocal(hostX, hostY);
        void this.callProbe("selectTextBetweenPoints", start, end).catch(() => undefined);
      }
    }
  }

  pointerDown(hostX: number, hostY: number): void {
    if (this.state.mode !== "annotate" || this.state.paused || this.state.editor) return;
    const surface = this.state.surface;
    if (!surface || !surface.available || !isPointerCaptureSurface(surface)) return;
    const dragMode: "region" | "text" | "pen" = surface.kind === "artifact" && surface.info.kind === "image"
      ? (this.state.imageTool === "pen" ? "pen" : "region")
      : this.state.subMode === "text" ? "text" : "region";
    this.patch({
      drag: { start: { x: hostX, y: hostY }, current: { x: hostX, y: hostY }, dragging: false, mode: dragMode, ...(dragMode === "pen" ? { stroke: [{ x: hostX, y: hostY }] } : {}) },
      hover: null,
    });
  }

  cancelDrag(): void {
    if (this.state.drag) this.patch({ drag: null, hover: null });
  }

  async pointerUp(hostX: number, hostY: number): Promise<void> {
    const drag = this.state.drag;
    if (!drag) return;
    const surface = this.state.surface;
    this.patch({ drag: null });
    if (!surface || this.state.editor) return;
    const epoch = this.surfaceEpoch;
    const startLocal = { x: drag.start.x - surface.rect.x, y: drag.start.y - surface.rect.y };
    const endLocal = { x: hostX - surface.rect.x, y: hostY - surface.rect.y };
    try {
      if (drag.dragging) {
        if (drag.mode === "text") {
          try { await this.callProbeOn(surface, "selectTextBetweenPoints", startLocal, endLocal); } catch { /* noop */ }
          if (epoch !== this.surfaceEpoch) return;
          const sel = await this.callProbeOn<{ selectedText: string; prefix?: string; suffix?: string; containerSelector?: string; rects?: Rect[]; tooLong?: boolean } | null>(surface, "getSelection");
          if (epoch !== this.surfaceEpoch || !sel || !sel.selectedText) return;
          await this.openTextEditorFromSelection(sel);
        } else if (drag.mode === "pen") {
          if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
          await this.openImagePenEditor(surface, drag.stroke ?? [{ x: hostX, y: hostY }]);
        } else if (surface.kind === "artifact" && surface.info.kind === "image") {
          await this.openImageRegionEditor(surface, rectFromPoints(startLocal, endLocal));
        } else {
          const rect = rectFromPoints(startLocal, endLocal);
          if (rect.width < 2 || rect.height < 2) return;
          const res = await this.callProbeOn<{ elements: TargetElement[] }>(surface, "elementsInRect", rect);
          if (epoch !== this.surfaceEpoch) return;
          await this.openRegionEditor(rect, res?.elements ?? []);
        }
        return;
      }
      // click selecting an element
      if (surface.kind === "artifact" && surface.info.kind === "image") return;
      if (this.state.subMode !== "element") return;
      await this.pickElementAt(endLocal, surface);
    } catch (error) {
      this.toast("error", describeError(error, this.t));
    }
  }

  private async pickElementAt(local: Point, surface: Surface): Promise<void> {
    const epoch = this.surfaceEpoch;
    const declaration = this.siteDeclaration();
    const modeId = this.state.site?.activeModeId ?? null;
    const selectors = declaration && modeId ? modeSelectors(declaration, modeId) : null;
    if (selectors && selectors.length > 0 && surface.kind === "browser") {
      const res = await this.callProbeOn<{ matched: boolean; target?: TargetElement; selector?: string }>(surface, "hitTestMode", selectors, local.x, local.y);
      if (epoch !== this.surfaceEpoch) return;
      if (!res?.matched || !res.target) { this.toast("info", this.t("mode.siteModeEmpty")); return; }
      await this.openElementEditor(res.target, {
        siteOrigin: this.state.site!.origin, extensionId: declaration!.id,
        ...(declaration!.label ? { label: declaration!.label } : {}), ...(modeId ? { modeId } : {}),
      });
      return;
    }
    const res = await this.callProbeOn<{ found: boolean; crossOrigin?: boolean; target?: TargetElement }>(surface, "hitTest", local.x, local.y);
    if (epoch !== this.surfaceEpoch) return;
    if (!res || !res.found || !res.target) return;
    if (res.crossOrigin) { this.toast("info", this.t("pins.crossOrigin")); return; }
    await this.openElementEditor(res.target);
  }

  async openElementEditor(target: TargetElement, siteExtension?: DraftTarget["siteExtension"]): Promise<void> {
    const surface = this.state.surface;
    if (!surface) return;
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    const draft: DraftTarget = {
      targetKind: "element",
      surfaceKind: surface.kind === "browser" ? "browser-element" : "html-element",
      target,
      label: target.ariaName || target.text || target.selector || target.tag,
      summary: (target.ariaName || target.text || target.selector || target.tag).slice(0, 120),
      anchorRect: this.toHost(target.rect),
      ...this.pageMetadata(surface, page),
    };
    if (page && !draft.documentId) draft.documentId = surface.kind === "browser" ? "doc" : "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    if (siteExtension) draft.siteExtension = siteExtension;
    await this.openEditor(draft);
  }

  private async openRegionEditor(rectLocal: Rect, elements: TargetElement[]): Promise<void> {
    const surface = this.state.surface;
    if (!surface) return;
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    const included = elements.slice(0, LIMITS.includedElements);
    const target = included[0] ?? syntheticTarget(rectLocal, "region");
    const draft: DraftTarget = {
      targetKind: "region",
      surfaceKind: surface.kind === "browser" ? "browser-region" : "html-region",
      target,
      areaRect: rectLocal,
      includedElements: included,
      label: this.t("editor.titleRegion"),
      summary: this.t("editor.regionSize", { w: Math.round(rectLocal.width), h: Math.round(rectLocal.height) }),
      anchorRect: this.toHost(rectLocal),
      ...this.pageMetadata(surface, page),
    };
    if (draft.surfaceKind.startsWith("html-") && !draft.documentId) draft.documentId = "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    await this.openEditor(draft);
  }

  private async openTextEditorFromSelection(sel: { selectedText: string; prefix?: string; suffix?: string; containerSelector?: string; rects?: Rect[]; tooLong?: boolean }): Promise<void> {
    const surface = this.state.surface;
    if (!surface) return;
    if (sel.tooLong || sel.selectedText.length > LIMITS.selectedText) { this.toast("error", this.t("reply.tooLong", { max: LIMITS.selectedText })); return; }
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    let target: TargetElement | null = null;
    if (sel.containerSelector) {
      try {
        const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", sel.containerSelector, null, true);
        if (epoch !== this.surfaceEpoch) return;
        if (res?.found && res.target) target = res.target;
      } catch { /* synthesize below */ }
    }
    const rects = Array.isArray(sel.rects) ? sel.rects.slice(0, 40) : [];
    const box = unionRects(rects) ?? target?.rect ?? { x: 0, y: 0, width: 1, height: 1 };
    if (!target) target = syntheticTarget(box, "text");
    const textAnchor: TextAnchor = { selectedText: sel.selectedText };
    if (sel.prefix) textAnchor.prefix = sel.prefix;
    if (sel.suffix) textAnchor.suffix = sel.suffix;
    if (sel.containerSelector) textAnchor.containerSelector = sel.containerSelector;
    if (rects.length > 0) textAnchor.rects = rects;
    const draft: DraftTarget = {
      targetKind: "text",
      surfaceKind: surface.kind === "browser" ? "browser-text" : "html-text",
      target,
      selectedText: sel.selectedText,
      textAnchor,
      label: this.t("editor.titleText"),
      summary: sel.selectedText.slice(0, 120),
      anchorRect: this.toHost(box),
      ...this.pageMetadata(surface, page),
    };
    if (draft.surfaceKind.startsWith("html-") && !draft.documentId) draft.documentId = "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    await this.openEditor(draft);
  }

  private async openPdfSelection(info: ArtifactInfo): Promise<void> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || this.state.editor || this.state.mode !== "annotate") return;
    const result = this.artifacts.readPdf(info);
    if (!result.ok) {
      if (this.artifacts.hasSelection(info)) this.toast("error", this.t(result.errorKey));
      return;
    }
    const data = result.data;
    if (data.tooLong) { this.toast("error", this.t("reply.tooLong", { max: LIMITS.selectedText })); return; }
    const rects = data.rects;
    const box = unionRects(rects) ?? { x: surface.rect.x + 12, y: surface.rect.y + 12, width: 1, height: 1 };
    const textAnchor: TextAnchor = { selectedText: data.selectedText, pageNumber: data.pageNumber };
    if (data.prefix) textAnchor.prefix = data.prefix;
    if (data.suffix) textAnchor.suffix = data.suffix;
    if (rects.length > 0) textAnchor.rects = rects;
    const artifact: NonNullable<DraftTarget["artifact"]> = {
      kind: info.kind === "office" ? "office" : "pdf",
      pageNumber: data.pageNumber,
      ...(data.pageCount > 0 ? { pageCount: data.pageCount } : {}),
    };
    if (info.filePath) artifact.filePath = info.filePath;
    if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
    const kindKey = info.kind === "office" ? "artifacts.targetOffice" : "artifacts.targetPdf";
    const draft: DraftTarget = {
      targetKind: "text",
      surfaceKind: info.kind === "office" ? "office-text" : "pdf-text",
      selectedText: data.selectedText,
      textAnchor,
      artifact,
      label: this.t("editor.titleText"),
      summary: this.t("artifacts.page", { n: data.pageNumber }) + " · " + data.selectedText.slice(0, 80),
      anchorRect: box,
    };
    await this.openEditor(draft);
  }

  private async openExcelSelection(info: ArtifactInfo): Promise<void> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || this.state.editor || this.state.mode !== "annotate") return;
    const result = this.artifacts.readExcel(info);
    if (!result.ok) {
      if (this.artifacts.hasSelection(info)) this.toast("error", this.t(result.errorKey));
      return;
    }
    const data = result.data;
    const artifact: NonNullable<DraftTarget["artifact"]> = { kind: "excel", sheetName: data.sheetName, range: data.range };
    if (info.filePath) artifact.filePath = info.filePath;
    if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
    const draft: DraftTarget = {
      targetKind: "cell-range",
      surfaceKind: "excel-range",
      artifact,
      label: this.t("editor.titleCellRange"),
      summary: data.address,
      anchorRect: this.artifacts.excelSelectionRect(info) ?? { x: surface.rect.x + 12, y: surface.rect.y + 12, width: 1, height: 1 },
    };
    await this.openEditor(draft);
  }

  private async openImagePenEditor(surface: Surface, strokeHost: Point[]): Promise<void> {
    if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const geo = this.artifacts.imageGeometry(surface.info);
    if (!geo) { this.toast("error", this.t("artifacts.imageMissing")); return; }
    const sx = geo.naturalWidth / geo.contentBox.width;
    const sy = geo.naturalHeight / geo.contentBox.height;
    const points = strokeHost.map((p) => ({
      x: Math.max(0, Math.min(geo.naturalWidth, Math.round((p.x - geo.contentBox.x) * sx))),
      y: Math.max(0, Math.min(geo.naturalHeight, Math.round((p.y - geo.contentBox.y) * sy))),
    }));
    if (points.length < 2) return;
    let x1 = Infinity; let y1 = Infinity; let x2 = -Infinity; let y2 = -Infinity;
    for (const p of points) { x1 = Math.min(x1, p.x); y1 = Math.min(y1, p.y); x2 = Math.max(x2, p.x); y2 = Math.max(y2, p.y); }
    const imageRect: Rect = { x: Math.round(x1), y: Math.round(y1), width: Math.max(1, Math.round(x2 - x1)), height: Math.max(1, Math.round(y2 - y1)) };
    const artifact: NonNullable<DraftTarget["artifact"]> = {
      kind: "image", imageRect, naturalWidth: geo.naturalWidth, naturalHeight: geo.naturalHeight,
      strokes: [{ points, color: "#ef4444", width: 3 }],
    };
    if (surface.info.filePath) artifact.filePath = surface.info.filePath;
    if (surface.info.resourceAddress) artifact.resourceAddress = surface.info.resourceAddress;
    const display = imageDisplayRect(imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    await this.openEditor({
      targetKind: "region", surfaceKind: "image-region", artifact, strokes: artifact.strokes,
      label: this.t("editor.titleImage"),
      summary: this.t("editor.regionSize", { w: imageRect.width, h: imageRect.height }),
      anchorRect: display,
    });
  }

  private async openImageRegionEditor(surface: Surface, displayRectLocal: Rect): Promise<void> {
    if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const geo = this.artifacts.imageGeometry(surface.info);
    if (!geo) { this.toast("error", this.t("artifacts.imageMissing")); return; }
    let imageRect: Rect;
    try {
      const displayHost = { ...displayRectLocal, x: displayRectLocal.x + surface.rect.x, y: displayRectLocal.y + surface.rect.y };
      imageRect = screenRectToImageRect(displayHost, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    } catch {
      this.toast("info", this.t("toast.noSelection"));
      return;
    }
    const artifact: NonNullable<DraftTarget["artifact"]> = {
      kind: "image", imageRect, naturalWidth: geo.naturalWidth, naturalHeight: geo.naturalHeight,
    };
    if (surface.info.filePath) artifact.filePath = surface.info.filePath;
    if (surface.info.resourceAddress) artifact.resourceAddress = surface.info.resourceAddress;
    const display = imageDisplayRect(imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    await this.openEditor({
      targetKind: "region", surfaceKind: "image-region", artifact,
      label: this.t("editor.titleImage"),
      summary: this.t("editor.regionSize", { w: imageRect.width, h: imageRect.height }),
      anchorRect: display,
    });
  }

  // ------------------------------------------------------------------ editor / adjust

  private async openEditor(draft: DraftTarget, options: { itemId?: string; comment?: string; tweaks?: TweakChange[] } = {}): Promise<void> {
    const epoch = this.surfaceEpoch;
    const seq = ++this.editorSeq;
    if (this.state.editor) await this.clearPreviewOn(this.state.surface);
    if (this.disposed || epoch !== this.surfaceEpoch || seq !== this.editorSeq) return;
    const adjustResult = draft.target ? await this.readAdjustBase(draft) : null;
    if (this.disposed || epoch !== this.surfaceEpoch || seq !== this.editorSeq) return;
    let adjust: AdjustState | null = null;
    if (adjustResult) {
      adjust = createAdjustState(draft.target!.selector, adjustResult.before, adjustResult.provenance);
      if (options.tweaks && options.tweaks.length > 0 && adjust) {
        const current: Record<string, string> = { ...adjust.current };
        for (const tweak of options.tweaks) {
          if (Object.prototype.hasOwnProperty.call(current, tweak.property)) current[tweak.property] = tweak.after;
        }
        adjust = { ...adjust, current, historyHistory: [adjust.before, current], index: 1 };
      }
    }
    const editor: EditorState = {
      itemId: options.itemId ?? null,
      draft,
      surfaceKey: this.state.surfaceKey ?? "",
      comment: options.comment ?? "",
      adjust,
      adjustOpen: false,
      error: null,
      saving: false,
      anchorRect: draft.anchorRect,
    };
    this.patch({ editor, hover: null, drag: null, replyDraft: null });
    if (adjust && hasAdjustChanges(adjust)) void this.applyAdjustPreview();
  }

  private async readAdjustBase(draft: DraftTarget): Promise<{ before: Record<string, string>; provenance: Record<string, AdjustProvenance> } | null> {
    const surface = this.state.surface;
    const selector = draft.target?.selector;
    if (!surface || !selector) return null;
    const supported = surface.kind === "browser" || (surface.kind === "artifact" && surface.info.kind === "html");
    if (!supported) return null;
    if (draft.surfaceKind !== "browser-element" && draft.surfaceKind !== "html-element") return null;
    try {
      const res = await this.callProbe<{ found: boolean; styles?: Record<string, string>; text?: string; provenance?: Record<string, AdjustProvenance> }>("getComputedStyles", selector, [...ADJUST_PROPERTY_IDS]);
      if (!res?.found || !res.styles) return null;
      const before: Record<string, string> = {};
      for (const id of ADJUST_PROPERTY_IDS) before[id] = typeof res.styles[id] === "string" ? res.styles[id] : "";
      before.text = typeof res.text === "string" ? res.text : "";
      return { before, provenance: res.provenance ?? {} };
    } catch { return null; }
  }

  setEditorComment(comment: string): void {
    if (!this.state.editor) return;
    this.patchEditor({ comment: comment.slice(0, 4000), error: null });
  }

  toggleEditorAdjust(): void {
    const editor = this.state.editor;
    if (!editor) return;
    if (!editor.adjust) { this.toast("info", this.t("editor.adjustUnsupported")); return; }
    this.patchEditor({ adjustOpen: !editor.adjustOpen });
  }

  async applyAdjustPreview(): Promise<void> {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    const changes = previewChanges(editor.adjust);
    try {
      await this.callProbe("applyPreview", editor.adjust.selector, changes);
    } catch { /* target may be detached while editing */ }
  }

  private setEditorAdjust(next: AdjustState): void {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    if (next === editor.adjust) return;
    this.patchEditor({ adjust: next });
    void this.applyAdjustPreview();
  }

  adjustSet(property: string, value: string): void {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    this.setEditorAdjust(setAdjustProperty(editor.adjust, property, value));
  }

  adjustUndo(): void {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(undoAdjust(editor.adjust));
  }

  adjustRedo(): void {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(redoAdjust(editor.adjust));
  }

  adjustResetProperty(property: string): void {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(resetAdjustProperty(editor.adjust, property));
  }

  adjustResetAll(): void {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(resetAllAdjust(editor.adjust));
  }

  async clearPreview(): Promise<void> {
    await this.clearPreviewOn(this.state.surface);
  }

  async closeEditor(): Promise<void> {
    const editor = this.state.editor;
    if (!editor) return;
    if (editor.saving) return;
    await this.clearPreviewOn(this.state.surface);
    if (this.state.editor !== editor) return;
    this.patch({ editor: null, replyDraft: null, hover: null, drag: null });
  }

  private async captureDraftScreenshot(draft: DraftTarget): Promise<{ screenshot?: ScreenshotRef; error?: string }> {
    if (draft.surfaceKind === "reply-text") return {};
    if (draft.surfaceKind.startsWith("browser-")) {
      const surface = this.state.surface;
      if (!surface || surface.kind !== "browser" || !this.browser.connected) return { error: "no-capture-api" };
      let sel: Rect | null = null;
      if (draft.targetKind === "region") sel = draft.areaRect ?? null;
      else if (draft.targetKind === "text") sel = unionRects(draft.textAnchor?.rects) ?? draft.target?.rect ?? null;
      else sel = draft.target?.rect ?? null;
      if (!sel || !draft.viewport) return { error: "no-target-rect" };
      const crop = cropScreenshotRect(sel, { width: draft.viewport.width, height: draft.viewport.height });
      if (!crop) return { error: "no-target-rect" };
      return await captureAndUploadScreenshot(this.browser, crop, (body) => this.api.uploadShot(body));
    }
    // Artifacts have no supported screenshot API in the host DOM; keep the annotation without an image.
    return { error: "artifact-preview" };
  }

  async saveEditor(): Promise<boolean> {
    const editor = this.state.editor;
    const sessionId = this.state.activeSessionId;
    if (!editor || editor.saving || !sessionId) return false;
    const tweaks = editor.adjust ? buildTweaks(editor.adjust) : [];
    let comment: string;
    try {
      comment = validateComment(editor.comment, tweaks.length > 0);
    } catch (error) {
      const message = error instanceof Error && /too long|4000/i.test(error.message) ? this.t("editor.tooLong", { max: LIMITS.comment }) : this.t("editor.emptyError");
      this.patchEditor({ error: message });
      return false;
    }
    if (comment.length > LIMITS.comment) {
      this.patchEditor({ error: this.t("editor.tooLong", { max: LIMITS.comment }) });
      return false;
    }
    const epoch = this.surfaceEpoch;
    this.patchEditor({ saving: true, error: null });
    const shot = await this.captureDraftScreenshot(editor.draft);
    const stillEditing = (): boolean => Boolean(this.state.editor?.saving && this.state.editor.draft === editor.draft);
    if (this.disposed || epoch !== this.surfaceEpoch || !stillEditing()) return false;
    // Preview must be rolled back after capturing tweaks and before leaving the editor.
    await this.clearPreviewOn(this.state.surface);
    if (this.disposed || epoch !== this.surfaceEpoch || !stillEditing()) return false;
    const session = this.state.sessions[sessionId] ?? createEmptySession(sessionId);
    const items = session.batch?.items ?? [];
    const existingIndex = editor.itemId ? items.findIndex((i) => i.id === editor.itemId) : -1;
    const existing = existingIndex >= 0 ? items[existingIndex] : undefined;
    const index = existingIndex >= 0 ? existingIndex : items.length;
    const now = this.now();
    let item: AnnotationItem;
    try {
      const draftItem = buildAnnotationItem({
        draft: editor.draft, sessionId, index, now, id: existing?.id ?? this.makeId(), comment, tweaks,
        ...(shot.screenshot ? { screenshot: shot.screenshot } : {}),
        ...(shot.error ? { screenshotError: shot.error } : {}),
        ...(existing ? { existing } : {}),
      });
      item = sanitizeAnnotationItem(draftItem, index, now);
    } catch (error) {
      this.patchEditor({ saving: false, error: error instanceof Error ? error.message : this.t("errors.unknown") });
      if (editor.adjust && hasAdjustChanges(editor.adjust)) void this.applyAdjustPreview();
      return false;
    }
    if (this.disposed || epoch !== this.surfaceEpoch || this.state.activeSessionId !== sessionId) return false;
    const nextItems = existingIndex >= 0
      ? items.map((it, idx) => (idx === existingIndex ? item : it))
      : [...items, item];
    this.commitItems(sessionId, nextItems);
    const ok = await this.syncNow(sessionId);
    if (ok) {
      this.patch({ editor: null, hover: null, drag: null, replyDraft: null });
      this.toast("success", this.t("toast.saved", { n: item.seq }));
      if (this.state.settings.highlightPins) this.flashPin(item.id);
      this.refreshPinsSoon();
      this.updateChipSeqs();
    } else {
      const conflict = this.state.sessions[sessionId]?.error?.kind === "conflict";
      this.patchEditor({ saving: false, error: conflict ? this.t("toast.conflict") : this.t("toast.saveFailed", { reason: this.lastSessionError(sessionId) }) });
      if (this.state.editor?.adjust && hasAdjustChanges(this.state.editor.adjust)) void this.applyAdjustPreview();
    }
    return ok;
  }

  async deleteEditorItem(): Promise<boolean> {
    const editor = this.state.editor;
    if (!editor?.itemId) return false;
    const ok = await this.deleteItem(editor.itemId);
    return ok;
  }

  // ------------------------------------------------------------------ pins

  private syncPinTimer(): void {
    const s = this.state;
    const session = s.activeSessionId ? s.sessions[s.activeSessionId] : undefined;
    const items = pendingItems(session);
    const surface = s.surface;
    const wants = Boolean(items.length > 0 && surface && !s.pinsHidden && (surface.kind === "browser" ? Boolean(surface.page) : surface.available));
    if (wants && !this.pinTimer && typeof setInterval === "function") {
      this.pinTimer = setInterval(() => { void this.refreshPins(); }, 500);
    } else if (!wants) {
      if (this.pinTimer) {
        clearInterval(this.pinTimer);
        this.pinTimer = null;
      }
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
    }
  }

  refreshPinsSoon(): void {
    void this.refreshPins();
  }

  async refreshPins(): Promise<void> {
    const seq = ++this.pinSeq;
    const epoch = this.surfaceEpoch;
    const s = this.state;
    if (s.pinsHidden) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const sessionId = s.activeSessionId;
    const surface = s.surface;
    const session = sessionId ? s.sessions[sessionId] : undefined;
    if (!sessionId || !surface || !session) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const allItems = pendingItems(session);
    if (allItems.length === 0) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const onSurface = itemsOnSurface(allItems, sessionId, surface);
    const onSurfaceIds = new Set(onSurface.map((item) => item.id));
    const pins: Record<string, PinRuntime> = {};
    const info = surface.kind === "artifact" ? surface.info : null;
    let excelSelection: ExcelSelectionData | null = null;
    let excelSelectionRect: Rect | null = null;
    if (info?.kind === "excel") {
      const res = this.artifacts.readExcel(info);
      if (res.ok) excelSelection = res.data;
      excelSelectionRect = this.artifacts.excelSelectionRect(info);
    }
    let excelFallbackIndex = 0;
    for (const item of allItems) {
      if (!onSurfaceIds.has(item.id)) {
        let anchorState: RuntimeAnchorState | null = null;
        if (item.artifact && surface.kind === "artifact") {
          const fileMatch = artifactFileMatches(item, sessionId, surface.info.resourceAddress, surface.info.filePath);
          // Artifacts not currently open stay neutral in the pending list instead of claiming
          // that their page changed merely because another artifact is being viewed.
          if (fileMatch) {
            if (surface.info.kind === "html" && item.artifact.kind === "html") {
              if (surface.info.viewKey) anchorState = "other-view";
            } else if (surface.info.kind === "excel" && item.artifact.kind === "excel") {
              if (surface.info.sheetName) anchorState = "other-sheet";
            } else {
              anchorState = "page-changed";
            }
          }
        } else if (item.surfaceKind.startsWith("browser-") && surface.kind === "browser" && surface.page) {
          const state = browserAnchorState(item, sessionId, surface.page.url, surface.page.documentId);
          if (state !== "ok") anchorState = state;
        }
        if (anchorState) pins[item.id] = { rect: null, anchorState, visible: false };
        continue;
      }
      try {
        if (surface.kind === "browser" && surface.page) {
          const page = await this.callProbeOn<{ scrollX: number; scrollY: number; viewport?: { width: number; height: number } }>(surface, "getPageInfo");
          if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
          const docChanged = Boolean(item.documentId && surface.page.documentId && item.documentId !== surface.page.documentId);
          if (item.surfaceKind === "browser-region" && item.areaRect && item.viewport) {
            if (docChanged) {
              pins[item.id] = { rect: null, anchorState: "page-changed", visible: false };
            } else {
              const dx = (item.viewport.scrollX || 0) - (page?.scrollX || 0);
              const dy = (item.viewport.scrollY || 0) - (page?.scrollY || 0);
              const local = { x: item.areaRect.x + dx, y: item.areaRect.y + dy, width: item.areaRect.width, height: item.areaRect.height };
              pins[item.id] = { rect: pageToHost(local, surface.rect), anchorState: "ok", visible: false };
            }
          } else if (item.kind === "text") {
            const selected = item.selectedText || item.textAnchor?.selectedText || "";
            let hostRects: Rect[] = [];
            if (selected) {
              try {
                const tr = await this.callProbeOn<{ rects?: Rect[] } | null>(surface, "textRects", item.textAnchor?.containerSelector || item.target?.selector || "", selected, item.textAnchor?.prefix || "", item.textAnchor?.suffix || "");
                if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
              } catch { hostRects = []; }
            }
            const box = unionRects(hostRects);
            if (box) {
              pins[item.id] = { rect: box, rects: hostRects, anchorState: "ok", visible: false };
            } else if (item.target?.selector) {
              const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", item.target.selector, item.target.rect, true);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              pins[item.id] = res?.found && res.target
                ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false }
                : { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
            } else {
              pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            }
          } else if (item.target?.selector) {
            const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", item.target.selector, item.target.rect, true);
            if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
            if (res?.found && res.target) pins[item.id] = { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false };
            else pins[item.id] = { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
          } else {
            pins[item.id] = { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
          }
        } else if (surface.kind === "artifact") {
          const surfaceInfo = surface.info;
          if (surfaceInfo.kind === "html") {
            if (item.kind === "text") {
              const selected = item.selectedText || item.textAnchor?.selectedText || "";
              let hostRects: Rect[] = [];
              if (selected) {
                try {
                  const tr = await this.callProbeOn<{ rects?: Rect[] } | null>(surface, "textRects", item.textAnchor?.containerSelector || item.target?.selector || "", selected, item.textAnchor?.prefix || "", item.textAnchor?.suffix || "");
                  if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                  hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
                } catch { hostRects = []; }
              }
              const box = unionRects(hostRects);
              if (box) {
                pins[item.id] = { rect: box, rects: hostRects, anchorState: "ok", visible: false };
              } else if (item.target?.selector) {
                const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", item.target.selector, item.target.rect, true);
                if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                pins[item.id] = res?.found && res.target
                  ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false }
                  : { rect: null, anchorState: "detached", visible: false };
              } else {
                pins[item.id] = { rect: null, anchorState: "detached", visible: false };
              }
            } else if (item.kind === "region" && item.areaRect) {
              const page = await this.callProbeOn<{ viewport?: { scrollX: number; scrollY: number } }>(surface, "getPageInfo").catch(() => null);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              const dx = (item.viewport?.scrollX || 0) - (page?.viewport?.scrollX || 0);
              const dy = (item.viewport?.scrollY || 0) - (page?.viewport?.scrollY || 0);
              pins[item.id] = { rect: pageToHost({ ...item.areaRect, x: item.areaRect.x + dx, y: item.areaRect.y + dy }, surface.rect), anchorState: "ok", visible: false };
            } else if (item.target?.selector) {
              const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", item.target.selector, item.target.rect, true);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              pins[item.id] = res?.found && res.target
                ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false }
                : { rect: null, anchorState: "detached", visible: false };
            } else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
          } else if (surfaceInfo.kind === "image") {
            if (item.artifact?.imageRect) {
              const geo = this.artifacts.imageGeometry(surfaceInfo);
              const display = geo ? imageDisplayRect(item.artifact.imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight) : null;
              if (display) pins[item.id] = { rect: display, anchorState: "ok", visible: false };
              else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            } else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
          } else if (surfaceInfo.kind === "pdf" || surfaceInfo.kind === "office") {
            const pageNumber = item.artifact?.pageNumber || item.textAnchor?.pageNumber || 1;
            const pages = Array.from(surfaceInfo.container.querySelectorAll<HTMLElement>(".page"));
            const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
            if (!page) {
              pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            } else {
              const selected = item.selectedText || item.textAnchor?.selectedText || "";
              const liveRects = selected ? this.artifacts.pdfTextRects(surfaceInfo, pageNumber, selected) : [];
              const box = unionRects(liveRects);
              if (box) {
                pins[item.id] = { rect: box, rects: liveRects, anchorState: "ok", visible: false };
              } else {
                const pr = page.getBoundingClientRect();
                pins[item.id] = { rect: { x: pr.left + pr.width - 26, y: pr.top + 8, width: 1, height: 1 }, anchorState: "ok", visible: false };
              }
            }
          } else if (surfaceInfo.kind === "excel") {
            const clip = surface.visibleRect ?? surface.rect;
            const exact = Boolean(excelSelection && excelSelectionRect
              && item.artifact?.sheetName === excelSelection.sheetName && item.artifact?.range === excelSelection.range);
            const rect: Rect = exact && excelSelectionRect
              ? excelSelectionRect
              : { x: clip.x + 12, y: clip.y + 12 + excelFallbackIndex++ * 28, width: 1, height: 1 };
            pins[item.id] = { rect, anchorState: "ok", visible: false };
          } else {
            pins[item.id] = { rect: { x: surface.rect.x + 8, y: surface.rect.y + 8, width: 1, height: 1 }, anchorState: "ok", visible: false };
          }
        }
      } catch {
        pins[item.id] = { rect: null, anchorState: "detached", visible: false };
      }
    }
    if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
    const clip = surface.visibleRect ?? surface.rect;
    for (const key of Object.keys(pins)) {
      const pin = pins[key]!;
      if (pin.anchorState === "ok" && pin.rect) {
        const markerVisible = Boolean(intersectRect(pin.rect, clip));
        const rectsVisible = Boolean(pin.rects?.some((rect) => Boolean(intersectRect(rect, clip))));
        pin.visible = markerVisible || rectsVisible;
      } else {
        pin.visible = false;
      }
    }
    const current = this.state.pins;
    let changed = Object.keys(current).length !== Object.keys(pins).length;
    if (!changed) {
      for (const key of Object.keys(pins)) {
        const a = current[key]; const b = pins[key]!;
        if (!a || !b || a.anchorState !== b.anchorState || a.visible !== b.visible || !rectsEqual(a.rect, b.rect)) { changed = true; break; }
        const ar = a.rects ?? []; const br = b.rects ?? [];
        if (ar.length !== br.length || ar.some((rect, i) => !rectsEqual(rect, br[i]))) { changed = true; break; }
      }
    }
    if (changed) this.patch({ pins });
  }

  getAnchorState(itemId: string): RuntimeAnchorState {
    return this.state.pins[itemId]?.anchorState ?? "ok";
  }

  private flashPin(itemId: string): void {
    this.patch({ highlightPinId: itemId });
    if (this.highlightTimer) clearTimeout(this.highlightTimer);
    this.highlightTimer = setTimeout(() => {
      this.highlightTimer = null;
      if (this.state.highlightPinId === itemId) this.patch({ highlightPinId: null });
    }, 1600);
  }

  private flashRect(rect: Rect): void {
    this.patch({ highlightRect: rect });
    if (this.rectHighlightTimer) clearTimeout(this.rectHighlightTimer);
    this.rectHighlightTimer = setTimeout(() => {
      this.rectHighlightTimer = null;
      if (this.state.highlightRect === rect) this.patch({ highlightRect: null });
    }, 1600);
  }

  // ------------------------------------------------------------------ pointing at sent items (chips / chat card)

  noteSentFromCard(sessionId: string, items: Array<ChatCardItemSummary | AnnotationItem>): void {
    if (items.length === 0) return;
    let map = this.sentItems.get(sessionId);
    if (!map) { map = new Map(); this.sentItems.set(sessionId, map); }
    for (const item of items) {
      if (typeof item.seq === "number" && item.seq > 0) map.set(item.seq, item);
    }
    const seqs = items.map((i) => i.seq).filter((n): n is number => typeof n === "number" && n > 0);
    const session = this.state.sessions[sessionId];
    if (session) {
      const merged = new Set([...session.chatSeqs, ...seqs]);
      if (merged.size !== session.chatSeqs.length) this.patchSession(sessionId, (s) => recordChatSeqs(s, seqs));
    }
    this.updateChipSeqs();
  }

  private updateChipSeqs(): void {
    if (!this.chipEnhancer) return;
    this.chipEnhancer.refresh();
  }

  async locateBySeq(seq: number): Promise<boolean> {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    let item: LocatableItem | undefined = this.sentItems.get(sessionId)?.get(seq);
    if (!item) {
      const session = this.state.sessions[sessionId];
      const sent = session?.lastSent?.items.find((i) => i.seq === seq);
      if (sent) item = sent;
    }
    if (!item) {
      const pending = pendingItems(this.state.sessions[sessionId]).find((i) => i.seq === seq);
      if (pending) item = pending;
    }
    if (!item) { this.toast("info", this.t("toast.locateFailed")); return false; }
    return await this.locateItem(item);
  }

  /** Locate an item from a chat card or reply chip. */
  async locateItem(item: LocatableItem): Promise<boolean> {
    if (item.surfaceKind === "reply-text" && item.replyText) {
      const ok = locateReplyText(item.replyText);
      this.toast(ok ? "success" : "info", this.t(ok ? "toast.replyLocated" : "toast.replyNotLocated"));
      return ok;
    }
    if (item.artifact) {
      const restored = await this.resolveArtifactAnchor(item, true);
      if (!restored.ok) {
        this.toast("info", restored.messageKey ? this.t(restored.messageKey) : this.t("toast.locateFailed"));
        return false;
      }
      if (restored.rect) {
        const pending = pendingItems(this.state.activeSessionId ? this.state.sessions[this.state.activeSessionId] : undefined).find((i) => i.id === item.id);
        if (pending) this.flashPin(pending.id);
        else {
          let rect = restored.rect;
          const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
          const current = this.state.surface;
          if (current?.kind === "artifact" && (current.info.kind === "pdf" || current.info.kind === "office") && selectedText) {
            const storedAnchor = "textAnchor" in item ? item.textAnchor : undefined;
            const pageNumber = item.artifact?.pageNumber || storedAnchor?.pageNumber || 1;
            const live = this.artifacts.pdfTextRects(current.info, pageNumber, selectedText);
            const box = unionRects(live);
            if (box) rect = box;
          }
          this.flashRect(rect);
        }
      }
      if (restored.messageKey) this.toast("info", this.t(restored.messageKey));
      this.refreshPinsSoon();
      return true;
    }
    if (item.surfaceKind.startsWith("browser-")) {
      const surface = this.state.surface;
      if (!surface || surface.kind !== "browser" || !surface.page || urlWithoutHash(item.pageUrl) !== urlWithoutHash(surface.page.url)) {
        this.toast("info", this.t("toast.pageUnavailable"));
        return false;
      }
      const revealed = await this.revealBrowserItem(item);
      if (!revealed.ok) { this.toast("info", this.t("toast.locateFailed")); return false; }
      const pending = pendingItems(this.state.activeSessionId ? this.state.sessions[this.state.activeSessionId] : undefined).find((i) => i.id === item.id);
      if (pending) this.flashPin(pending.id);
      else if (revealed.rect) this.flashRect(revealed.rect);
      this.refreshPinsSoon();
      return true;
    }
    this.toast("info", this.t("toast.locateFailed"));
    return false;
  }

  /** Edit an item from the attachment card (locate + open editor prefilled). */
  async editItem(itemId: string): Promise<boolean> {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const item = pendingItems(this.state.sessions[sessionId]).find((i) => i.id === itemId);
    if (!item) return false;
    if (this.state.editor) await this.closeEditor();
    const resolved = await this.resolveAnchorRectForEdit(item);
    if (!resolved.ok) {
      this.toast("info", this.t(resolved.messageKey || "toast.locateFailed"));
      return false;
    }
    const draft = draftFromItem(item, resolved.rect ?? null, this.t);
    const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
    const storedAnchor = "textAnchor" in item ? item.textAnchor : undefined;
    const artifactSurface = this.state.surface;
    if ((item.surfaceKind === "pdf-text" || item.surfaceKind === "office-text") && selectedText && artifactSurface?.kind === "artifact"
      && (artifactSurface.info.kind === "pdf" || artifactSurface.info.kind === "office")) {
      const pageNumber = item.artifact?.pageNumber || storedAnchor?.pageNumber || 1;
      const live = this.artifacts.pdfTextRects(artifactSurface.info, pageNumber, selectedText);
      const box = unionRects(live);
      if (live.length > 0 && box) {
        draft.textAnchor = { ...(draft.textAnchor ?? storedAnchor ?? { selectedText }), rects: live };
        draft.anchorRect = box;
      }
    }
    await this.openEditor(draft, { itemId: item.id, comment: item.comment, ...(item.tweaks ? { tweaks: item.tweaks } : {}) });
    return true;
  }

  private async revealBrowserItem(item: LocatableItem): Promise<{ ok: boolean; rect?: Rect }> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "browser") return { ok: false };
    if (item.target?.selector) {
      try {
        const res = await this.browser.exec<{ found: boolean; target?: TargetElement }>("reveal", item.target.selector);
        if (!res?.found) return { ok: false };
        return res.target ? { ok: true, rect: pageToHost(res.target.rect, surface.rect) } : { ok: true };
      } catch { return { ok: false }; }
    }
    if (item.kind === "region" && "areaRect" in item && item.areaRect && "viewport" in item && item.viewport) {
      try {
        const page = await this.browser.exec<{ scrollX: number; scrollY: number }>("getPageInfo");
        if (!page) return { ok: false };
        await this.browser.exec("scrollBy", (item.viewport.scrollX || 0) - (page.scrollX || 0), (item.viewport.scrollY || 0) - (page.scrollY || 0));
        return { ok: true, rect: pageToHost(item.areaRect, surface.rect) };
      } catch { return { ok: false }; }
    }
    if ("textAnchor" in item && item.textAnchor?.containerSelector) {
      try {
        const res = await this.browser.exec<{ found: boolean; target?: TargetElement }>("reveal", item.textAnchor.containerSelector);
        if (!res?.found) return { ok: false };
        return res.target ? { ok: true, rect: pageToHost(res.target.rect, surface.rect) } : { ok: true };
      } catch { return { ok: false }; }
    }
    return { ok: false };
  }

  private artifactMatches(item: LocatableItem, info: ArtifactInfo): boolean {
    const artifact = item.artifact;
    if (!artifact) return false;
    if (artifact.resourceAddress && info.resourceAddress) return artifact.resourceAddress === info.resourceAddress;
    if (artifact.filePath && info.filePath) return artifact.filePath === info.filePath;
    return artifact.kind === info.kind && item.surfaceKind.startsWith("html-") && info.kind === "html";
  }

  private async waitForArtifactMatch(item: LocatableItem, attempts = 14): Promise<boolean> {
    for (let i = 0; i < attempts; i++) {
      this.refreshSurface();
      const surface = this.state.surface;
      if (surface?.kind === "artifact" && this.artifactMatches(item, surface.info)) return true;
      await new Promise<void>((resolve) => setTimeout(resolve, 110));
    }
    this.refreshSurface();
    return false;
  }

  private async resolveArtifactAnchor(item: LocatableItem, allowOpen: boolean): Promise<{ ok: boolean; rect?: Rect; messageKey?: string }> {
    let surface = this.state.surface;
    let active = Boolean(surface?.kind === "artifact" && this.artifactMatches(item, surface.info));
    if (!active && allowOpen && item.artifact?.resourceAddress && this.sidebarRight) {
      try { this.sidebarRight.openResource(item.artifact.resourceAddress); } catch { /* unsupported address */ }
      active = await this.waitForArtifactMatch(item);
      surface = this.state.surface;
    }
    if (!active || !surface || surface.kind !== "artifact") return { ok: false, messageKey: "toast.locateFailed" };
    const info = surface.info;
    if (info.kind === "html") {
      if (item.artifact?.kind === "html" && (!item.artifact.viewKey || item.artifact.viewKey !== info.viewKey)) {
        return { ok: false, messageKey: "artifacts.otherPage" };
      }
      const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
      if (item.kind === "text" || selectedText) {
        const containerSelector = ("textAnchor" in item ? item.textAnchor?.containerSelector : undefined) || item.target?.selector || "";
        if (containerSelector) {
          try { await this.artifacts.revealHtmlSelector(info, containerSelector); } catch { /* best effort */ }
        }
        try {
          const tr = await this.callProbeOn<{ rects?: Rect[] } | null>(surface, "textRects", containerSelector, selectedText, ("textAnchor" in item ? item.textAnchor?.prefix : undefined) || "", ("textAnchor" in item ? item.textAnchor?.suffix : undefined) || "");
          const hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
          const box = unionRects(hostRects);
          if (box) return { ok: true, rect: box };
        } catch { /* fall through to container */ }
      }
      if (item.kind === "region" && item.areaRect) {
        const page = await this.callProbeOn<{ viewport?: { scrollX: number; scrollY: number } }>(surface, "getPageInfo").catch(() => null);
        const dx = ("viewport" in item ? item.viewport?.scrollX ?? 0 : 0) - (page?.viewport?.scrollX || 0);
        const dy = ("viewport" in item ? item.viewport?.scrollY ?? 0 : 0) - (page?.viewport?.scrollY || 0);
        return { ok: true, rect: pageToHost({ ...item.areaRect, x: item.areaRect.x + dx, y: item.areaRect.y + dy }, surface.rect) };
      }
      if (item.target?.selector) {
        const ok = await this.artifacts.revealHtmlSelector(info, item.target.selector);
        if (!ok) return { ok: false, messageKey: "toast.locateFailed" };
        try {
          const res = await this.callProbeOn<{ found: boolean; target?: TargetElement }>(surface, "describe", item.target.selector, item.target.rect, true);
          const rect = res?.found && res.target ? pageToHost(res.target.rect, surface.rect) : undefined;
          return rect ? { ok: true, rect } : { ok: true };
        } catch { return { ok: true }; }
      }
      return { ok: false, messageKey: "toast.locateFailed" };
    }
    if (info.kind === "image" && item.artifact?.imageRect) {
      const geo = this.artifacts.imageGeometry(info);
      const display = geo ? imageDisplayRect(item.artifact.imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight) : null;
      if (!display) return { ok: false, messageKey: "artifacts.imageLocateFailed" };
      return { ok: true, rect: display };
    }
    if (info.kind === "excel") {
      if (item.artifact?.sheetName && info.sheetName && item.artifact.sheetName !== info.sheetName) {
        return { ok: false, messageKey: "artifacts.excelOtherSheet" };
      }
      const res = this.artifacts.readExcel(info);
      if (res.ok && item.artifact?.sheetName === res.data.sheetName && item.artifact?.range === res.data.range) {
        const rect = this.artifacts.excelSelectionRect(info);
        if (rect) return { ok: true, rect };
      }
      const clip = surface.visibleRect ?? surface.rect;
      return { ok: true, messageKey: "artifacts.excelLocateFailed", rect: { x: clip.x + 10, y: clip.y + 10, width: 1, height: 1 } };
    }
    if (info.kind === "pdf" || info.kind === "office") {
      const pageNumber = item.artifact?.pageNumber || ("textAnchor" in item ? item.textAnchor?.pageNumber : undefined) || 1;
      const pages = Array.from(info.container.querySelectorAll<HTMLElement>(".page"));
      const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
      if (!page) return { ok: false, messageKey: "artifacts.pdfLocateFailed" };
      try { page.scrollIntoView({ block: "center", behavior: "auto" }); } catch { /* noop */ }
      const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
      if (selectedText) {
        const live = this.artifacts.pdfTextRects(info, pageNumber, selectedText);
        const box = unionRects(live);
        if (box) return { ok: true, rect: box };
      }
      const pr = page.getBoundingClientRect();
      return { ok: true, rect: { x: pr.left + 12, y: pr.top + 12, width: 1, height: 1 } };
    }
    const clip = surface.visibleRect ?? surface.rect;
    return { ok: true, rect: { x: clip.x + 10, y: clip.y + 10, width: 1, height: 1 } };
  }

  private async resolveAnchorRectForEdit(item: AnnotationItem): Promise<{ ok: boolean; rect?: Rect; messageKey?: string }> {
    const sessionId = this.state.activeSessionId;
    if (item.surfaceKind === "reply-text" && item.replyText) {
      const ok = locateReplyText(item.replyText);
      if (!ok) return { ok: false, messageKey: "reply.notFound" };
      const found = document.querySelector<HTMLElement>(REPLY_TEXT_SELECTORS.assistantNode);
      const rect = found ? found.getBoundingClientRect() : null;
      return { ok: true, rect: rect ? { x: rect.left, y: rect.top, width: 1, height: 1 } : { x: 120, y: 120, width: 1, height: 1 } };
    }
    if (item.artifact) {
      const resolved = await this.resolveArtifactAnchor(item, true);
      if (!resolved.ok) return { ok: false, messageKey: resolved.messageKey };
      return { ok: true, rect: resolved.rect ?? (this.state.surface?.rect ?? { x: 120, y: 120, width: 1, height: 1 }) };
    }
    const surface = this.state.surface;
    if (!surface || surface.kind !== "browser" || !surface.page) return { ok: false, messageKey: "toast.pageUnavailable" };
    if (urlWithoutHash(item.pageUrl) !== urlWithoutHash(surface.page.url)) return { ok: false, messageKey: "toast.pageUnavailable" };
    if (item.target?.selector) {
      const res = await this.callProbe<{ found: boolean; target?: TargetElement }>("reveal", item.target.selector);
      if (res?.found && res.target) return { ok: true, rect: pageToHost(res.target.rect, surface.rect) };
      return { ok: false, messageKey: "toast.locateFailed" };
    }
    if (item.kind === "region" && item.areaRect && item.viewport) {
      try {
        const page = await this.callProbe<{ scrollX: number; scrollY: number }>("getPageInfo");
        await this.callProbe("scrollBy", (item.viewport.scrollX || 0) - (page.scrollX || 0), (item.viewport.scrollY || 0) - (page.scrollY || 0));
        return { ok: true, rect: pageToHost(item.areaRect, surface.rect) };
      } catch { return { ok: false, messageKey: "toast.locateFailed" }; }
    }
    return { ok: false, messageKey: "toast.locateFailed" };
  }

  // ------------------------------------------------------------------ reply text / reply chips

  openReplySelectionFromCurrentSelection(): boolean {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const info = readReplySelection(sessionId);
    if (!info) { this.toast("info", this.t("reply.emptySelection")); return false; }
    void this.openReplyEditor(info);
    return true;
  }

  async openReplyEditor(info: ReplySelectionInfo): Promise<void> {
    const draft: DraftTarget = {
      targetKind: "reply-text",
      surfaceKind: "reply-text",
      replyText: info.anchor,
      selectedText: info.anchor.selectedText,
      label: this.t("reply.editorTitle"),
      summary: info.anchor.selectedText.slice(0, 120),
      anchorRect: info.rect ? { x: info.rect.x, y: info.rect.y + info.rect.height, width: 1, height: 1 } : { x: 160, y: 160, width: 1, height: 1 },
    };
    await this.openEditor(draft);
  }

  // ------------------------------------------------------------------ pointer capture events from overlay components

  async pointerCancel(): Promise<void> { this.patch({ drag: null }); }

  async handleImageRegionDrag(startHost: Point, endHost: Point): Promise<void> {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const startLocal = { x: startHost.x - surface.rect.x, y: startHost.y - surface.rect.y };
    const endLocal = { x: endHost.x - surface.rect.x, y: endHost.y - surface.rect.y };
    await this.openImageRegionEditor(surface, rectFromPoints(startLocal, endLocal));
  }

  clearHover(): void {
    this.lastPointer = null;
    if (this.state.hover) this.patch({ hover: null });
  }

  async wheel(deltaX: number, deltaY: number): Promise<void> {
    const s = this.state;
    if (s.mode !== "annotate" || s.paused || s.editor) return;
    const surface = s.surface;
    if (!surface || !isPointerCaptureSurface(surface)) return;
    if (surface.kind === "browser") {
      try { await this.browser.exec("scrollBy", deltaX, deltaY); } catch { return; }
    } else if (surface.info.kind === "html") {
      try { await this.callProbe("scrollBy", deltaX, deltaY); } catch { return; }
    } else {
      return;
    }
    const p = this.lastPointer;
    if (p) this.scheduleHover(p.x, p.y);
  }

  attachSidebarRight(sidebarRight: SidebarRightLike | undefined): void {
    this.sidebarRight = sidebarRight;
    this.artifacts.setSidebarRight(sidebarRight);
    const mounted = sidebarRight?.mounted;
    if (mounted && this.domInstalled) {
      const off = mounted.subscribe(() => { const id = mounted.getSnapshot(); if (id) this.setActiveSession(id); });
      this.domCleanup.push(off);
      const id = mounted.getSnapshot();
      if (id && !this.state.activeSessionId) this.setActiveSession(id);
    }
    this.scheduleSurfaceRefresh();
  }

  // ------------------------------------------------------------------ DOM events

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented) return;
    if (event.isComposing) return;
    const key = event.key;
    if (key === "Escape") {
      if (this.state.editor) { event.preventDefault(); event.stopPropagation(); void this.closeEditor(); return; }
      if (this.state.drag) { event.preventDefault(); this.cancelDrag(); return; }
      if (this.state.mode === "annotate") { event.preventDefault(); void this.exitMode(); return; }
      return;
    }
    if (key === " " || key === "Spacebar") {
      if (this.state.mode !== "annotate" || this.state.editor || isEditableTarget(event.target)) return;
      event.preventDefault();
      if (!event.repeat && !this.state.paused) this.setPaused(true);
      return;
    }
    if (key === "Home" && this.state.mode === "annotate" && !this.state.editor && !isEditableTarget(event.target)) {
      if (this.state.modeBarPos) { event.preventDefault(); this.patch({ modeBarPos: null }); }
    }
  };

  private handleKeyUp = (event: KeyboardEvent): void => {
    if (event.isComposing) return;
    if ((event.key === " " || event.key === "Spacebar") && this.state.paused && !this.state.editor) {
      this.setPaused(false);
    }
  };

  private handleBlur = (): void => {
    if (this.state.paused) this.setPaused(false);
    if (this.state.drag) this.cancelDrag();
  };

  private handleResize = (): void => {
    this.scheduleSurfaceRefresh();
    this.schedulePinsRefresh(40);
    this.toolbar.positionFloating(this.toolbarHostEl ?? document.createElement("div"));
  };

  private handleTransitionEvent = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const surface = this.state.surface;
    const currentEl = surface?.kind === "artifact" ? surface.info.previewEl : surface?.kind === "browser" ? this.browser.el : null;
    const insideSidebar = Boolean(target.closest?.("[data-sidebar-right-session]"));
    const touchesSurface = Boolean(currentEl && (target === currentEl || target.contains(currentEl) || currentEl.contains(target)));
    if (!insideSidebar && !touchesSurface) return;
    if (event.type === "transitionrun" || event.type === "transitionstart" || event.type === "animationstart") {
      this.scheduleGeometryPump(1000);
    }
    this.scheduleSurfaceRefresh();
    if (event.type === "transitionend" || event.type === "transitioncancel" || event.type === "animationend" || event.type === "animationcancel") {
      this.schedulePinsRefresh(0);
    }
  };

  private handleDocumentScroll = (event: Event): void => {
    const target = event.target;
    const surface = this.state.surface;
    if (!surface) return;
    const container = surface.kind === "artifact" ? surface.info.container : this.browser.el;
    const isDocument = target === document || target === document.documentElement || target === document.body;
    const inside = Boolean(container && target instanceof Node && (target === container || container.contains(target)));
    const insideSidebar = target instanceof Element && Boolean(target.closest?.("[data-sidebar-right-session]"));
    if (!isDocument && !inside && !insideSidebar) return;
    this.scheduleSurfaceRefresh();
    if (inside || insideSidebar) this.schedulePinsRefresh(40);
  };

  private handleLocateEvent = (event: Event): void => {
    const detail = (event as CustomEvent<{ seq?: number; item?: LocatableItem }>).detail;
    if (detail && typeof detail.seq === "number") void this.locateBySeq(detail.seq);
    else if (detail?.item) void this.locateItem(detail.item);
  };

  private handleMouseUp = (event: MouseEvent): void => {
    if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact") return;
    const info = surface.info;
    const target = event.target as Node | null;
    if (!target || !info.container.contains(target)) return;
    if (info.kind === "excel") this.scheduleExcelRead(info);
    else if (info.kind === "pdf" || info.kind === "office") this.schedulePdfRead(info);
  };

  private handleSelectionChange = (): void => {
    if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact") return;
    const info = surface.info;
    if (info.kind === "pdf" || info.kind === "office") this.schedulePdfRead(info);
  };

  private schedulePdfRead(info: ArtifactInfo): void {
    if (this.selectionTimer) clearTimeout(this.selectionTimer);
    this.selectionTimer = setTimeout(() => {
      this.selectionTimer = null;
      const surface = this.state.surface;
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      if (!surface || surface.kind !== "artifact" || surface.info.container !== info.container) return;
      void this.openPdfSelection(info);
    }, 140);
  }

  private scheduleExcelRead(info: ArtifactInfo): void {
    if (this.selectionTimer) clearTimeout(this.selectionTimer);
    this.selectionTimer = setTimeout(() => {
      this.selectionTimer = null;
      const surface = this.state.surface;
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      if (!surface || surface.kind !== "artifact" || surface.info.container !== info.container) return;
      void this.openExcelSelection(info);
    }, 90);
  }

  private isRelevantMutation(mutation: MutationRecord): boolean {
    const isOurs = (node: Node | null): boolean => {
      const el = node && node.nodeType === 1 ? node as Element : node?.parentElement ?? null;
      return Boolean(el && typeof el.closest === "function" && el.closest("[data-pinpoint-ui]"));
    };
    if (isOurs(mutation.target)) return false;
    if (mutation.type === "attributes") {
      const el = mutation.target as Element;
      if (el.closest && el.closest("[data-sidebar-right-session]")) return true;
      return Boolean(el.matches && el.matches("webview, iframe, [data-sidebar-right-session], [data-sidebar-right-tab], [data-html-preview], [data-pdf-preview], [data-excel-preview], [data-image-preview], [data-textpreview-state]"));
    }
    const nodes = [...Array.from(mutation.addedNodes), ...Array.from(mutation.removedNodes)];
    const relevantSel = "webview, iframe, [data-sidebar-right-session], [data-sidebar-right-tab], [data-html-preview], [data-pdf-preview], [data-excel-preview], [data-image-preview], [data-textpreview-state], [data-textpreview-url], [data-textpreview-failed]";
    for (const node of nodes) {
      if (node.nodeType !== 1) continue;
      const el = node as Element;
      if (el.matches && (el.matches(relevantSel) || el.querySelector(relevantSel))) return true;
    }
    return false;
  }

  installDom(): void {
    if (this.domInstalled || typeof document === "undefined" || this.deps.enableDom === false) return;
    this.domInstalled = true;
    document.addEventListener("keydown", this.handleKeyDown, true);
    document.addEventListener("keyup", this.handleKeyUp, true);
    window.addEventListener("blur", this.handleBlur);
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("pinpoint:locate", this.handleLocateEvent);
    document.addEventListener("mouseup", this.handleMouseUp, true);
    document.addEventListener("pointerup", this.handleMouseUp, true);
    document.addEventListener("selectionchange", this.handleSelectionChange);
    document.addEventListener("scroll", this.handleDocumentScroll, true);
    const transitionEvents = ["transitionrun", "transitionstart", "transitionend", "transitioncancel", "animationstart", "animationend", "animationcancel"] as const;
    for (const type of transitionEvents) document.addEventListener(type, this.handleTransitionEvent, true);
    this.domCleanup.push(() => document.removeEventListener("scroll", this.handleDocumentScroll, true));
    this.domCleanup.push(() => { for (const type of transitionEvents) document.removeEventListener(type, this.handleTransitionEvent, true); });
    this.domCleanup.push(() => document.removeEventListener("keydown", this.handleKeyDown, true));
    this.domCleanup.push(() => document.removeEventListener("keyup", this.handleKeyUp, true));
    this.domCleanup.push(() => window.removeEventListener("blur", this.handleBlur));
    this.domCleanup.push(() => window.removeEventListener("resize", this.handleResize));
    this.domCleanup.push(() => window.removeEventListener("pinpoint:locate", this.handleLocateEvent));
    this.domCleanup.push(() => document.removeEventListener("mouseup", this.handleMouseUp, true));
    this.domCleanup.push(() => document.removeEventListener("pointerup", this.handleMouseUp, true));
    this.domCleanup.push(() => document.removeEventListener("selectionchange", this.handleSelectionChange));

    if (typeof MutationObserver !== "undefined") {
      this.mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (this.isRelevantMutation(mutation)) { this.scheduleSurfaceRefresh(); break; }
        }
      });
      try {
        this.mutationObserver.observe(document.body ?? document.documentElement, {
          childList: true, subtree: true,
          attributes: true,
          attributeFilter: ["hidden", "style", "class", "src", "aria-hidden", "inert", "data-sidebar-right-open", "data-sidebar-right-opening", "data-sidebar-right-panel", "data-sidebar-right-tab", "data-sidebar-right-session", "data-dockkit-pane-active", "data-dockkit-float-active", "data-textpreview-state", "data-textpreview-url"],
        });
      } catch { /* observation best-effort */ }
      this.domCleanup.push(() => { try { this.mutationObserver?.disconnect(); } catch { /* noop */ } this.mutationObserver = null; });
    }

    const mounted = this.sidebarRight?.mounted;
    if (mounted) {
      const off = mounted.subscribe(() => {
        const id = mounted.getSnapshot();
        if (id) this.setActiveSession(id);
      });
      this.domCleanup.push(off);
      const id = mounted.getSnapshot();
      if (id && !this.state.activeSessionId) this.setActiveSession(id);
    }
    const locale = this.ctx?.locale;
    if (locale?.subscribe) {
      const off = locale.subscribe(() => {
        this.store.update((s) => ({ ...s }));
        this.updateToolbar(this.toolbarHostEl);
        this.updateChipSeqs();
      });
      this.domCleanup.push(off);
    }

    this.chipEnhancer = new ReplyChipEnhancer({
      getValidSeqs: () => {
        const id = this.state.activeSessionId;
        const session = id ? this.state.sessions[id] : undefined;
        const seqs = new Set<number>();
        for (const s of session?.lastSent?.seqs ?? []) seqs.add(s);
        for (const s of session?.chatSeqs ?? []) seqs.add(s);
        return Array.from(seqs);
      },
      t: this.t,
      onLocate: (seq) => { void this.locateBySeq(seq); },
    });
    this.chipEnhancer.start();
    this.refreshSurface();
    void this.loadSettings();
    void this.loadHealth();
    void this.loadSites();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const off of this.domCleanup.splice(0)) { try { off(); } catch { /* noop */ } }
    if (this.pinTimer) { clearInterval(this.pinTimer); this.pinTimer = null; }
    this.clearPinsRefreshTimer();
    if (this.geometryPumpRaf) { try { cancelAnimationFrame(this.geometryPumpRaf); } catch { /* noop */ } this.geometryPumpRaf = 0; }
    if (this.selectionTimer) { clearTimeout(this.selectionTimer); this.selectionTimer = null; }
    if (this.highlightTimer) { clearTimeout(this.highlightTimer); this.highlightTimer = null; }
    if (this.rectHighlightTimer) { clearTimeout(this.rectHighlightTimer); this.rectHighlightTimer = null; }
    if (this.toastTimer) { clearTimeout(this.toastTimer); this.toastTimer = null; }
    if (this.refreshRaf) { try { cancelAnimationFrame(this.refreshRaf); } catch { /* noop */ } this.refreshRaf = 0; }
    if (this.hoverRaf) { try { cancelAnimationFrame(this.hoverRaf); } catch { /* noop */ } this.hoverRaf = 0; }
    try { this.mutationObserver?.disconnect(); } catch { /* noop */ }
    try { this.surfaceResizeObserver?.disconnect(); } catch { /* noop */ }
    try { this.chipEnhancer?.stop(); } catch { /* noop */ }
    this.chipEnhancer = null;
    try { this.toolbar.detach(); } catch { /* noop */ }
    try { this.artifacts.dispose(); } catch { /* noop */ }
    clearReplyHighlights();
    const browser = this.browser;
    void browser.teardown().catch(() => undefined);
    browser.detach();
    this.sentItems.clear();
  }
}

export { editorTitleKey as editorTitleKeyForDraft };
export type { HealthResponse };
