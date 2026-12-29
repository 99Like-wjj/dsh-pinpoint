import type { Rect } from "../../shared/protocol";
import { normalizeSheetRange, splitSheetRange } from "../../shared/artifacts";
import { imageContentRect, intersectRect, parseObjectPosition } from "../geometry";
import type { SidebarRightLike } from "../types";
import type {
  ArtifactDiscovery, ArtifactInfo, ArtifactKind, ArtifactReadResult, ExcelSelectionData, HtmlPreviewInfo, PdfSelectionData, UnsupportedPreview,
} from "./types";

/** Centralized DOM selectors for DSH 0.4.0-rc.1 document previews and the right sidebar. */
export const PREVIEW_SELECTORS = {
  session: "[data-sidebar-right-session]",
  tabBody: "[data-sidebar-right-tab]",
  tabState: "[data-textpreview-state]",
  tabUrl: "[data-textpreview-url]",
  tabPath: "[data-textpreview-path]",
  body: "[data-textpreview-body]",
  failed: "[data-textpreview-failed]",
  plain: "[data-textpreview-plain]",
  htmlFrame: "iframe[data-html-preview]",
  pdfHost: "[data-pdf-preview]",
  pdfPage: ".page",
  pdfTextLayer: ".textLayer",
  excelHost: "[data-excel-preview]",
  excelNameBox: ".fortune-name-box",
  excelActiveSheet: ".luckysheet-sheets-item-active",
  imageHost: "[data-image-preview]",
  image: "[data-image-preview] img",
} as const;

export function fileExtensionOf(path: string | undefined): string {
  if (!path) return "";
  const clean = path.split(/[?#]/)[0] ?? "";
  const idx = clean.lastIndexOf(".");
  return idx >= 0 ? clean.slice(idx + 1).toLowerCase() : "";
}

/** Parse a DSH resource address into the workspace file path it names. Never fabricates a path. */
export function parseFilePathFromAddress(address: string | undefined | null): string | undefined {
  if (!address || typeof address !== "string") return undefined;
  const clean = address.split(/[?#]/)[0] ?? "";
  const sessionPrefix = "dsh-resource://file/session/";
  const absolutePrefix = "dsh-resource://file/absolute/";
  let encoded: string | undefined;
  if (clean.startsWith(sessionPrefix)) {
    const rest = clean.slice(sessionPrefix.length);
    const slash = rest.indexOf("/");
    if (slash <= 0) return undefined;
    encoded = rest.slice(slash + 1);
  } else if (clean.startsWith(absolutePrefix)) {
    encoded = clean.slice(absolutePrefix.length);
  } else {
    return undefined;
  }
  if (!encoded) return undefined;
  try { return decodeURIComponent(encoded); } catch { return encoded; }
}

export function basenameOf(path: string | undefined): string {
  if (!path) return "";
  const clean = path.replace(/\\/g, "/");
  const idx = clean.lastIndexOf("/");
  return idx >= 0 ? clean.slice(idx + 1) : clean;
}

function visible(el: HTMLElement, min = 12): boolean {
  if (!el.isConnected) return false;
  const r = el.getBoundingClientRect();
  if (r.width < min || r.height < min) return false;
  let cur: Element | null = el;
  let guard = 0;
  while (cur && guard++ < 40) {
    if (cur instanceof HTMLElement && cur.hidden) return false;
    if (cur.getAttribute("aria-hidden") === "true" || cur.hasAttribute("inert")) return false;
    const cs = getComputedStyle(cur);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || Number(cs.opacity) === 0) return false;
    cur = cur.parentElement;
  }
  return true;
}

function findVisibleSessionPanel(sessionId: string | null): HTMLElement | null {
  let panels: HTMLElement[] = [];
  try { panels = Array.from(document.querySelectorAll<HTMLElement>(PREVIEW_SELECTORS.session)); } catch { return null; }
  const matching = panels.filter((el) => !sessionId || el.getAttribute("data-sidebar-right-session") === sessionId);
  for (const el of matching) {
    if (el.hidden || el.getAttribute("aria-hidden") === "true" || el.hasAttribute("inert")) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 80 || r.height < 80) continue;
    return el;
  }
  return null;
}

function classifyPreview(container: HTMLElement): { info?: Omit<ArtifactInfo, "filePath" | "resourceAddress" | "title" | "tabId">; unsupported?: string } {
  const htmlFrame = container.querySelector<HTMLIFrameElement>(PREVIEW_SELECTORS.htmlFrame);
  if (htmlFrame && visible(htmlFrame, 20)) {
    return { info: { kind: "html", container, previewEl: htmlFrame, html: inspectHtmlFrame(htmlFrame) } };
  }
  const failedEl = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.failed);
  const stateEl = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.tabState);
  const failedState = failedEl !== null && failedEl.getAttribute("data-textpreview-failed") !== null;
  if (failedState) return { unsupported: "artifacts.officeFailed" };
  const pdfHost = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.pdfHost);
  if (pdfHost && visible(pdfHost, 20)) {
    return { info: { kind: "pdf", container, previewEl: pdfHost } };
  }
  const excelHost = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.excelHost);
  if (excelHost && visible(excelHost, 20)) {
    return { info: { kind: "excel", container, previewEl: excelHost } };
  }
  const imageHost = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.imageHost);
  if (imageHost && visible(imageHost, 20)) {
    const img = imageHost.querySelector<HTMLImageElement>("img");
    return { info: { kind: "image", container, previewEl: img ?? imageHost } };
  }
  if (stateEl && stateEl.getAttribute("data-textpreview-state") === "loading") return { unsupported: "artifacts.previewLoading" };
  if (container.querySelector(PREVIEW_SELECTORS.plain)) return { unsupported: "artifacts.unsupported" };
  if (failedState) return { unsupported: "artifacts.unsupported" };
  return {};
}

export function inspectHtmlFrame(iframe: HTMLIFrameElement): HtmlPreviewInfo {
  const sandbox = iframe.getAttribute("sandbox");
  const allowsScripts = sandbox === null || /allow-scripts/.test(sandbox);
  let accessible = false;
  try {
    const doc = iframe.contentDocument;
    if (doc && doc.documentElement) accessible = true;
  } catch { accessible = false; }
  if (!allowsScripts) return { iframe, mode: "static" };
  if (accessible) return { iframe, mode: "interactive" };
  // DSH 0.4.0-rc.1 interactive preview is an opaque-origin blob iframe with scripts enabled.
  // The parent owns that blob URL, can read its bootstrap text without crossing the iframe
  // sandbox, and can install a postMessage probe while leaving allow-scripts-only intact.
  let src = "";
  try { src = iframe.getAttribute("src") || iframe.src || ""; } catch { src = ""; }
  if (/^blob:/i.test(src)) return { iframe, mode: "interactive" };
  return { iframe, mode: "opaque" };
}

function readPathLabel(container: HTMLElement): string | undefined {
  const el = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.tabPath);
  if (!el) return undefined;
  const title = el.getAttribute("title");
  const text = (title || el.textContent || "").trim();
  return text || undefined;
}

/** Active worksheet name in DSH's FortuneSheet preview (never cell contents). */
export function readExcelSheetName(container: HTMLElement): string | undefined {
  const el = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.excelActiveSheet);
  if (!el) return undefined;
  const raw = (el.textContent || "").trim().split(/\n/)[0]?.trim();
  return raw || undefined;
}

function kindFromPath(path: string | undefined, fallback: ArtifactKind): ArtifactKind {
  const ext = fileExtensionOf(path);
  if (ext === "docx" || ext === "pptx") return "office";
  if (ext === "pdf") return "pdf";
  if (ext === "xlsx" || ext === "xls" || ext === "csv") return "excel";
  if (ext === "html" || ext === "htm") return "html";
  if (["png", "jpg", "jpeg", "gif", "webp", "bmp", "ico", "svg"].includes(ext)) return "image";
  return fallback;
}

/** Discover the active artifact preview in the right sidebar. Returns null when not on a preview. */
export function discoverArtifact(sidebarRight: SidebarRightLike | undefined, sessionId: string | null): ArtifactDiscovery {
  let mounted: string | undefined;
  try { mounted = sidebarRight?.mounted?.getSnapshot?.(); } catch { mounted = undefined; }
  if (mounted !== undefined && sessionId && mounted !== sessionId) return { info: null };
  const panel = findVisibleSessionPanel(sessionId ?? mounted ?? null);
  if (!panel) return { info: null };
  let tab: { id: string; kind: string; contentId: string; title: string } | undefined;
  try { tab = sidebarRight?.active?.(); } catch { tab = undefined; }
  let bodies: HTMLElement[] = [];
  if (tab) {
    try {
      bodies = Array.from(panel.querySelectorAll<HTMLElement>(PREVIEW_SELECTORS.tabBody))
        .filter((el) => el.tagName === "DIV" && el.getAttribute("data-sidebar-right-tab") === tab!.id);
    } catch { bodies = []; }
    // Never fall back to another pane's/tab's body once the active tab is known: doing so can
    // annotate the wrong preview in split layouts or while the active tab is still loading.
    if (bodies.length === 0) return { info: null };
  } else {
    try {
      bodies = Array.from(panel.querySelectorAll<HTMLElement>(PREVIEW_SELECTORS.tabBody))
        .filter((el) => el.tagName === "DIV");
    } catch { bodies = []; }
    if (bodies.length > 1) {
      const focused = bodies.filter((el) => Boolean(el.closest("[data-dockkit-pane-active], [data-dockkit-float-active]")));
      if (focused.length > 0) bodies = focused;
    }
  }
  bodies = bodies.filter((el) => visible(el, 40));
  for (const container of bodies) {
    const stateRoot = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.tabState);
    const classified = classifyPreview(container);
    if (!classified.info && !classified.unsupported) continue;
    const urlAttr = stateRoot?.getAttribute("data-textpreview-url") ?? container.getAttribute("data-textpreview-url") ?? undefined;
    const activeTabId = container.getAttribute("data-sidebar-right-tab") ?? tab?.id;
    const activeTab = tab && activeTabId === tab.id ? tab : undefined;
    const resourceAddress = (urlAttr && urlAttr.startsWith("dsh-resource://") ? urlAttr : undefined) ?? activeTab?.contentId ?? undefined;
    const pathLabel = readPathLabel(container);
    const filePath = parseFilePathFromAddress(resourceAddress) ?? (pathLabel && (pathLabel.includes("/") || pathLabel.includes("\\")) ? pathLabel : undefined);
    const title = activeTab?.title || basenameOf(filePath) || pathLabel || resourceAddress || "preview";
    if (classified.unsupported) {
      const previewEl = container.querySelector<HTMLElement>(PREVIEW_SELECTORS.body) ?? container;
      const unsupported: UnsupportedPreview = { reasonKey: classified.unsupported, rect: rectOfElement(previewEl), title };
      return { info: null, unsupported };
    }
    const base = classified.info!;
    const extDerived = kindFromPath(filePath ?? pathLabel ?? resourceAddress, base.kind);
    const kind: ArtifactKind = base.kind === "pdf" && extDerived === "office" ? "office" : base.kind;
    const info: ArtifactInfo = {
      kind,
      container,
      previewEl: base.previewEl,
      html: base.html,
      title,
    };
    if (filePath) info.filePath = filePath;
    if (resourceAddress) info.resourceAddress = resourceAddress;
    if (activeTabId) info.tabId = activeTabId;
    if (kind === "html") info.mimeType = "text/html";
    if (kind === "excel") {
      const sheetName = readExcelSheetName(container);
      if (sheetName) info.sheetName = sheetName;
    }
    return { info };
  }
  return { info: null };
}

export function rectOfElement(el: Element): Rect {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

/** Intersect an element's rect with the viewport and every scroll/clipping ancestor. */
export function visibleRectOf(el: Element, viewport: Rect): Rect | null {
  let rect = intersectRect(rectOfElement(el), viewport);
  let cur = el.parentElement;
  while (rect && cur && cur !== document.documentElement && cur !== document.body) {
    const style = getComputedStyle(cur);
    const clipX = /(auto|scroll|hidden|clip)/.test(style.overflowX || style.overflow);
    const clipY = /(auto|scroll|hidden|clip)/.test(style.overflowY || style.overflow);
    if (clipX || clipY) {
      const box = cur.getBoundingClientRect();
      rect = intersectRect(rect, {
        x: box.left + cur.clientLeft,
        y: box.top + cur.clientTop,
        width: cur.clientWidth,
        height: cur.clientHeight,
      });
    }
    cur = cur.parentElement;
  }
  return rect;
}

export function getArtifactRect(info: ArtifactInfo): Rect {
  if (info.kind === "image") {
    const img = info.container.querySelector<HTMLImageElement>(PREVIEW_SELECTORS.image);
    if (img && visible(img, 8)) return rectOfElement(img);
  }
  if (info.kind === "pdf" || info.kind === "office") {
    const host = info.container.querySelector<HTMLElement>(PREVIEW_SELECTORS.pdfHost);
    if (host && visible(host, 20)) return rectOfElement(host);
  }
  if (info.kind === "excel") {
    const host = info.container.querySelector<HTMLElement>(PREVIEW_SELECTORS.excelHost);
    if (host && visible(host, 20)) return rectOfElement(host);
  }
  return rectOfElement(info.previewEl);
}

export function getImageGeometry(info: ArtifactInfo): { img: HTMLImageElement; box: Rect; contentBox: Rect; naturalWidth: number; naturalHeight: number } | null {
  const img = info.container.querySelector<HTMLImageElement>(PREVIEW_SELECTORS.image);
  if (!img || !img.isConnected) return null;
  const box = rectOfElement(img);
  const naturalWidth = img.naturalWidth || Number(img.getAttribute("width")) || 0;
  const naturalHeight = img.naturalHeight || Number(img.getAttribute("height")) || 0;
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || box.width < 1 || box.height < 1) return null;
  let contentBox = box;
  try {
    const cs = getComputedStyle(img);
    const pos = parseObjectPosition(cs.objectPosition || "50% 50%", { width: box.width, height: box.height });
    contentBox = imageContentRect(box, naturalWidth, naturalHeight, cs.objectFit || "fill", pos.x, pos.y);
  } catch { /* default to the element box */ }
  return { img, box, contentBox, naturalWidth, naturalHeight };
}

function pageElements(info: ArtifactInfo): HTMLElement[] {
  return Array.from(info.container.querySelectorAll<HTMLElement>(PREVIEW_SELECTORS.pdfPage));
}

function pageNumberFor(info: ArtifactInfo, node: Node): { pageNumber: number; pageCount: number; page: HTMLElement | null } {
  const pages = pageElements(info);
  const el = node.nodeType === 1 ? node as HTMLElement : node.parentElement;
  let cur: HTMLElement | null = el;
  while (cur && cur !== info.container) {
    if (cur.classList && cur.classList.contains("page")) {
      const attr = Number(cur.getAttribute("data-page-number") || "0");
      const idx = pages.indexOf(cur);
      return { pageNumber: attr > 0 ? attr : idx + 1, pageCount: pages.length, page: cur };
    }
    cur = cur.parentElement;
  }
  return { pageNumber: 1, pageCount: Math.max(1, pages.length), page: pages[0] ?? null };
}

function normalizeSpace(text: string): string { return text.replace(/\s+/g, " ").trim(); }

/** Read the current native text selection inside a PDF/Office preview text layer. */
export function readPdfSelection(info: ArtifactInfo): ArtifactReadResult<PdfSelectionData> {
  let sel: Selection | null = null;
  try { sel = window.getSelection(); } catch { return { ok: false, errorKey: "artifacts.pdfNoText" }; }
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return { ok: false, errorKey: "artifacts.needSelection" };
  const range = sel.getRangeAt(0);
  const anchorNode = sel.anchorNode;
  const focusNode = sel.focusNode;
  const inside = (node: Node | null) => Boolean(node && (info.container.contains(node) || info.container === node));
  if (!inside(anchorNode) && !inside(focusNode)) return { ok: false, errorKey: "artifacts.needSelection" };
  const page = pageNumberFor(info, range.commonAncestorContainer);
  if (!page.page) return { ok: false, errorKey: "artifacts.pdfNoText" };
  const text = sel.toString();
  if (!text || !text.trim()) return { ok: false, errorKey: "artifacts.needSelection" };
  if (text.length > 4000) return { ok: true, data: { selectedText: text.slice(0, 4000), pageNumber: page.pageNumber, pageCount: page.pageCount, rects: [], tooLong: true } };
  const pageText = normalizeSpace(page.page.textContent || "");
  const normalizedSel = normalizeSpace(text);
  const idx = pageText.indexOf(normalizedSel);
  let prefix: string | undefined;
  let suffix: string | undefined;
  if (idx >= 0) {
    prefix = pageText.slice(Math.max(0, idx - 120), idx);
    suffix = pageText.slice(idx + normalizedSel.length, idx + normalizedSel.length + 120);
  }
  const rects: Rect[] = [];
  try {
    const list = range.getClientRects();
    for (let i = 0; i < list.length && rects.length < 40; i++) {
      const r = list[i]!;
      if (r.width < 1 || r.height < 1) continue;
      rects.push({ x: Math.round(r.left * 100) / 100, y: Math.round(r.top * 100) / 100, width: Math.round(r.width * 100) / 100, height: Math.round(r.height * 100) / 100 });
    }
  } catch { /* rects best-effort */ }
  const data: PdfSelectionData = {
    selectedText: text,
    pageNumber: page.pageNumber,
    pageCount: page.pageCount,
    rects,
  };
  if (prefix) data.prefix = prefix;
  if (suffix) data.suffix = suffix;
  return { ok: true, data };
}

/** Read the selected cell range address from DSH's FortuneSheet preview (never cell contents). */
export function readExcelSelection(info: ArtifactInfo): ArtifactReadResult<ExcelSelectionData> {
  const nameBox = info.container.querySelector<HTMLElement>(PREVIEW_SELECTORS.excelNameBox);
  const sheetEl = info.container.querySelector<HTMLElement>(PREVIEW_SELECTORS.excelActiveSheet);
  const rawRange = (nameBox?.textContent || "").trim();
  let rawSheet = (sheetEl?.textContent || "").trim();
  if (!rawRange || !rawSheet) return { ok: false, errorKey: "artifacts.excelNoSelection" };
  // Some FortuneSheet builds append icons/dropdown glyphs; keep the first line and trim.
  rawSheet = rawSheet.split(/\n/)[0]!.trim();
  if (!rawRange || /[^A-Za-z0-9$: ]/.test(rawRange)) return { ok: false, errorKey: "artifacts.excelNoSelection" };
  try {
    const normalized = normalizeSheetRange(rawSheet, rawRange);
    const parts = splitSheetRange(normalized);
    if (!parts) return { ok: false, errorKey: "artifacts.excelNoSelection" };
    return { ok: true, data: { sheetName: parts.sheetName, range: parts.range, address: normalized } };
  } catch {
    return { ok: false, errorKey: "artifacts.excelNoSelection" };
  }
}

/** Screen rect of the selected cell range overlay in the FortuneSheet fallback, when available. */
export function readExcelSelectionRect(info: ArtifactInfo): Rect | null {
  try {
    const el = info.container.querySelector<HTMLElement>(".luckysheet-cell-selected");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    return { x: r.left, y: r.top, width: r.width, height: r.height };
  } catch { return null; }
}

/** Recompute live text-layer rects for a stored PDF/Office text selection on the current page. */
export function readPdfTextRects(info: ArtifactInfo, pageNumber: number, selectedText: string): Rect[] {
  try {
    if (!selectedText) return [];
    const pages = Array.from(info.container.querySelectorAll<HTMLElement>(".page"));
    const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
    const layer = page?.querySelector<HTMLElement>(".textLayer");
    if (!layer) return [];
    const walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    const rawStarts: number[] = [];
    let raw = "";
    let normalized = "";
    const normPos: Array<{ nodeIndex: number; offset: number }> = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      const value = node.nodeValue || "";
      if (!value) continue;
      const nodeIndex = nodes.length;
      nodes.push(node);
      rawStarts.push(raw.length);
      raw += value;
      for (let i = 0; i < value.length; i++) {
        const ch = value[i]!;
        if (/\s/.test(ch)) {
          if (normalized.length > 0 && !normalized.endsWith(" ")) {
            normalized += " ";
            normPos.push({ nodeIndex, offset: i });
          }
        } else {
          normalized += ch;
          normPos.push({ nodeIndex, offset: i });
        }
      }
    }
    if (nodes.length === 0) return [];
    let start: { nodeIndex: number; offset: number } | null = null;
    let end: { nodeIndex: number; offset: number } | null = null;
    const rawIdx = raw.indexOf(selectedText);
    if (rawIdx >= 0) {
      const rawEnd = rawIdx + selectedText.length;
      let si = 0;
      while (si + 1 < nodes.length && rawStarts[si + 1]! <= rawIdx) si++;
      let ei = si;
      while (ei + 1 < nodes.length && rawStarts[ei + 1]! < rawEnd) ei++;
      start = { nodeIndex: si, offset: rawIdx - rawStarts[si]! };
      end = { nodeIndex: ei, offset: Math.max(0, rawEnd - rawStarts[ei]!) };
    } else {
      const needle = selectedText.replace(/\s+/g, " ").trim();
      const idx = normalized.indexOf(needle);
      if (!needle || idx < 0) return [];
      const first = normPos[idx];
      const last = normPos[idx + needle.length - 1];
      if (!first || !last) return [];
      start = first;
      end = { nodeIndex: last.nodeIndex, offset: last.offset + 1 };
    }
    const range = document.createRange();
    try {
      range.setStart(nodes[start.nodeIndex]!, start.offset);
      range.setEnd(nodes[end.nodeIndex]!, end.offset);
    } catch { return []; }
    const list = range.getClientRects();
    const rects: Rect[] = [];
    for (let i = 0; i < list.length && rects.length < 40; i++) {
      const r = list[i]!;
      if (r.width < 1 || r.height < 1) continue;
      rects.push({ x: Math.round(r.left * 100) / 100, y: Math.round(r.top * 100) / 100, width: Math.round(r.width * 100) / 100, height: Math.round(r.height * 100) / 100 });
    }
    return rects;
  } catch { return []; }
}

export function selectedTextInPreview(info: ArtifactInfo): boolean {
  try {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
    const node = sel.anchorNode;
    return Boolean(node && info.container.contains(node));
  } catch { return false; }
}

export function isPreviewElementVisible(info: ArtifactInfo): boolean {
  if (!visible(info.container, 40) || !visible(info.previewEl, 12)) return false;
  const viewport: Rect = { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight };
  const clipped = visibleRectOf(info.previewEl, viewport);
  return Boolean(clipped && clipped.width >= 12 && clipped.height >= 12);
}

export function describePreviewTitle(info: ArtifactInfo): string {
  return info.title || basenameOf(info.filePath) || info.resourceAddress || "preview";
}
