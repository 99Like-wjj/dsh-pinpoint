import { PROBE_GLOBAL, PROBE_SOURCE, PROBE_VERSION } from "../browser/probe-source";
import type { SidebarRightLike } from "../types";
import type { Rect } from "../../shared/protocol";
import {
  discoverArtifact, getArtifactRect, getImageGeometry, readExcelSelection, readExcelSelectionRect, readPdfSelection, readPdfTextRects, inspectHtmlFrame, isPreviewElementVisible, selectedTextInPreview,
} from "./dom";
import { HTML_BRIDGE_FLAG, createBridgeToken, injectHtmlProbeBridge } from "./html-bridge";
import type {
  ArtifactDiscovery, ArtifactInfo, ArtifactReadResult, ExcelSelectionData, PdfSelectionData,
} from "./types";

export interface ImageGeometry { img: HTMLImageElement; box: Rect; contentBox: Rect; naturalWidth: number; naturalHeight: number }

interface PendingRpc {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}

export type ArtifactFrameEventKind = "view" | "geometry" | "load";
export interface ArtifactManagerHandlers {
  onFrameEvent?: (iframe: HTMLIFrameElement, kind: ArtifactFrameEventKind) => void;
}

interface HtmlBridgeEntry {
  iframe: HTMLIFrameElement;
  token: string;
  originalSrc: string;
  patchedSrc: string;
  generatedUrl: string | null;
  loaded: boolean;
  installing: boolean;
  ready: Promise<boolean>;
  pending: Map<number, PendingRpc>;
}

/** Coordinates artifact preview discovery, the HTML frame probe, and selection readers. */
export class ArtifactManager {
  private sidebarRight: SidebarRightLike | undefined;
  private handlers: ArtifactManagerHandlers = {};
  private htmlBridges = new WeakMap<HTMLIFrameElement, HtmlBridgeEntry>();
  private bridgeSet = new Set<HtmlBridgeEntry>();
  private watchedFrames = new Map<HTMLIFrameElement, () => void>();
  private rpcSeq = 0;
  private messageListenerAttached = false;
  private disposed = false;

  constructor(sidebarRight?: SidebarRightLike) {
    this.sidebarRight = sidebarRight;
  }

  setSidebarRight(sidebarRight: SidebarRightLike | undefined): void { this.sidebarRight = sidebarRight; }

  setHandlers(handlers: ArtifactManagerHandlers): void { this.handlers = handlers; }

  private emitFrameEvent(iframe: HTMLIFrameElement, kind: ArtifactFrameEventKind): void {
    if (this.disposed) return;
    try { this.handlers.onFrameEvent?.(iframe, kind); } catch { /* handlers must never break probing */ }
  }

  private watchFrame(iframe: HTMLIFrameElement): void {
    this.installMessageListener();
    for (const [frame, off] of [...this.watchedFrames]) {
      if (frame.isConnected) continue;
      off();
      this.watchedFrames.delete(frame);
      const stale = this.htmlBridges.get(frame);
      if (stale) this.retireBridge(stale);
    }
    if (this.watchedFrames.has(iframe)) return;
    const onLoad = (): void => {
      const entry = this.htmlBridges.get(iframe);
      if (entry?.installing) return;
      if (entry) {
        entry.loaded = false;
        for (const pending of entry.pending.values()) {
          clearTimeout(pending.timer);
          pending.reject(new Error("bridge-reloaded"));
        }
        entry.pending.clear();
      }
      this.emitFrameEvent(iframe, "load");
    };
    try { iframe.addEventListener("load", onLoad); } catch { /* noop */ }
    this.watchedFrames.set(iframe, () => { try { iframe.removeEventListener("load", onLoad); } catch { /* noop */ } });
  }

  discover(sessionId: string | null): ArtifactDiscovery {
    const found = discoverArtifact(this.sidebarRight, sessionId);
    if (found.info && !isPreviewElementVisible(found.info)) return { info: null };
    return found;
  }

  rectOf(info: ArtifactInfo): Rect { return getArtifactRect(info); }

  imageGeometry(info: ArtifactInfo): ImageGeometry | null { return getImageGeometry(info); }

  readPdf(info: ArtifactInfo): ArtifactReadResult<PdfSelectionData> { return readPdfSelection(info); }

  pdfTextRects(info: ArtifactInfo, pageNumber: number, selectedText: string): Rect[] { return readPdfTextRects(info, pageNumber, selectedText); }

  readExcel(info: ArtifactInfo): ArtifactReadResult<ExcelSelectionData> { return readExcelSelection(info); }

  excelSelectionRect(info: ArtifactInfo): Rect | null { return readExcelSelectionRect(info); }

  hasSelection(info: ArtifactInfo): boolean { return selectedTextInPreview(info); }

  /** The HTML iframe effective mode; re-reads the live sandbox attribute/DOM access. */
  htmlMode(info: ArtifactInfo): "interactive" | "static" | "opaque" {
    const iframe = info.container.querySelector<HTMLIFrameElement>("iframe[data-html-preview]");
    if (!iframe) return "static";
    const inspected = inspectHtmlFrame(iframe);
    info.html = inspected;
    return inspected.mode;
  }

  private htmlFrame(info: ArtifactInfo): HTMLIFrameElement | null {
    return info.container.querySelector<HTMLIFrameElement>("iframe[data-html-preview]");
  }

  private installMessageListener(): void {
    if (this.messageListenerAttached || this.disposed || typeof window === "undefined") return;
    window.addEventListener("message", this.onWindowMessage);
    this.messageListenerAttached = true;
  }

  private readonly onWindowMessage = (event: MessageEvent): void => {
    const data = event.data as Record<string, unknown> | null;
    if (!data || typeof data !== "object") return;
    if (data.__dshPinpointFrameEvent === 1) {
      const kind = data.kind === "view" ? "view" : data.kind === "geometry" ? "geometry" : null;
      if (!kind) return;
      for (const iframe of this.watchedFrames.keys()) {
        let win: Window | null = null;
        try { win = iframe.contentWindow; } catch { continue; }
        if (win && win === event.source) {
          this.emitFrameEvent(iframe, kind);
          return;
        }
      }
      return;
    }
    if (data[HTML_BRIDGE_FLAG] !== 1) return;
    for (const entry of [...this.bridgeSet]) {
      let win: Window | null = null;
      try { win = entry.iframe.contentWindow; } catch { continue; }
      if (!win || win !== event.source || data.token !== entry.token) continue;
      const id = typeof data.id === "number" ? data.id : Number(data.id);
      const pending = entry.pending.get(id);
      if (!pending) return;
      entry.pending.delete(id);
      clearTimeout(pending.timer);
      if (typeof data.error === "string" && data.error) pending.reject(new Error(data.error));
      else pending.resolve(data.result);
      return;
    }
  };

  private rpcToBridge<T = unknown>(entry: HtmlBridgeEntry, method: string, args: unknown[], timeoutMs = 6000): Promise<T> {
    this.installMessageListener();
    let win: Window | null = null;
    try { win = entry.iframe.contentWindow; } catch { win = null; }
    if (!win) return Promise.reject(new Error("no-html-frame"));
    const id = ++this.rpcSeq;
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        entry.pending.delete(id);
        reject(new Error("bridge-timeout"));
      }, timeoutMs);
      entry.pending.set(id, {
        resolve: (value) => resolve(value as T),
        reject,
        timer,
      });
      try {
        win.postMessage({ [HTML_BRIDGE_FLAG]: 1, token: entry.token, id, method, args }, "*");
      } catch {
        entry.pending.delete(id);
        clearTimeout(timer);
        reject(new Error("bridge-post-failed"));
      }
    });
  }

  private retireBridge(entry: HtmlBridgeEntry): void {
    if (!this.bridgeSet.delete(entry)) return;
    entry.loaded = false;
    for (const pending of entry.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(new Error("bridge-disposed"));
    }
    entry.pending.clear();
    if (entry.generatedUrl) {
      try { URL.revokeObjectURL(entry.generatedUrl); } catch { /* noop */ }
    }
    if (this.htmlBridges.get(entry.iframe) === entry) this.htmlBridges.delete(entry.iframe);
  }

  private async runBridgeInstall(entry: HtmlBridgeEntry, originalSrc: string): Promise<boolean> {
    let html: string;
    try {
      const response = await fetch(originalSrc, { cache: "no-store", credentials: "omit" });
      if (!response.ok) return false;
      html = await response.text();
    } catch { return false; }
    if (this.disposed) return false;
    const patched = injectHtmlProbeBridge(html, entry.token);
    if (!patched) return false;
    let patchedSrc: string;
    try { patchedSrc = URL.createObjectURL(new Blob([patched], { type: "text/html" })); } catch { return false; }
    entry.generatedUrl = patchedSrc;
    entry.patchedSrc = patchedSrc;
    const loaded = await new Promise<boolean>((resolve) => {
      let settled = false;
      const finish = (ok: boolean): void => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { entry.iframe.removeEventListener("load", onLoad); } catch { /* noop */ }
        resolve(ok);
      };
      const onLoad = (): void => finish(true);
      const timer = setTimeout(() => finish(false), 5000);
      try {
        entry.iframe.addEventListener("load", onLoad, { once: true });
        entry.iframe.src = patchedSrc;
      } catch { finish(false); }
    });
    if (!loaded || this.disposed) return false;
    try {
      const version = await this.rpcToBridge<number>(entry, "getVersion", [], 4000);
      entry.loaded = version === PROBE_VERSION;
      return entry.loaded;
    } catch { return false; }
  }

  private startHtmlBridge(iframe: HTMLIFrameElement, originalSrc: string): Promise<boolean> {
    if (this.disposed) return Promise.resolve(false);
    this.installMessageListener();
    const entry: HtmlBridgeEntry = {
      iframe,
      token: createBridgeToken(),
      originalSrc,
      patchedSrc: "",
      generatedUrl: null,
      loaded: false,
      installing: true,
      ready: Promise.resolve(false),
      pending: new Map(),
    };
    this.htmlBridges.set(iframe, entry);
    this.bridgeSet.add(entry);
    entry.ready = this.runBridgeInstall(entry, originalSrc).finally(() => { entry.installing = false; });
    return entry.ready;
  }

  /** Install the probe inside either an accessible HTML frame or a script-enabled opaque blob frame. */
  async ensureHtmlProbe(info: ArtifactInfo, force = false): Promise<boolean> {
    const iframe = this.htmlFrame(info);
    if (!iframe) return false;
    this.watchFrame(iframe);
    if (inspectHtmlFrame(iframe).mode === "static") return false;
    let win: (Window & Record<string, any>) | null = null;
    let doc: Document | null = null;
    try { doc = iframe.contentDocument; win = iframe.contentWindow as typeof win; } catch { doc = null; win = null; }
    if (doc && win && doc.documentElement) {
      try {
        const existing = win[PROBE_GLOBAL] as { version?: number } | undefined;
        if (!force && existing && existing.version === PROBE_VERSION) return true;
      } catch { /* fall through to bridge path */ }
      try {
        const script = doc.createElement("script");
        script.textContent = PROBE_SOURCE;
        script.setAttribute("data-pinpoint-probe", "");
        (doc.head ?? doc.documentElement).appendChild(script);
        script.remove();
      } catch { /* CSP may refuse inline scripts */ }
      try {
        const installed = win[PROBE_GLOBAL] as { version?: number } | undefined;
        return Boolean(installed && installed.version === PROBE_VERSION);
      } catch { return false; }
    }
    let src = "";
    try { src = iframe.getAttribute("src") || iframe.src || ""; } catch { src = ""; }
    let entry0 = this.htmlBridges.get(iframe);
    if (entry0?.installing) {
      try { return await entry0.ready; } catch { return false; }
    }
    if (!/^blob:/i.test(src)) return false;
    let entry = entry0;
    if (entry && (force || (src !== entry.originalSrc && src !== entry.patchedSrc))) {
      const original = entry.originalSrc;
      this.retireBridge(entry);
      entry = undefined;
      src = original;
    }
    if (!entry) return await this.startHtmlBridge(iframe, src);
    if (!entry.loaded) {
      const original = entry.originalSrc;
      this.retireBridge(entry);
      return await this.startHtmlBridge(iframe, original);
    }
    if (src === entry.patchedSrc) return true;
    try { return await entry.ready; } catch { return false; }
  }

  /** Call a probe method inside an HTML frame (direct same-origin or slow-path postMessage RPC). */
  async execHtml<T = unknown>(info: ArtifactInfo, method: string, ...args: unknown[]): Promise<T> {
    const iframe = this.htmlFrame(info);
    if (!iframe) throw new Error("no-html-frame");
    let win: (Window & Record<string, any>) | null = null;
    try { win = iframe.contentWindow as typeof win; } catch { win = null; }
    try {
      const probe = (win as unknown as Record<string, Record<string, (...a: unknown[]) => unknown>> | null)?.[PROBE_GLOBAL];
      if (probe && typeof probe[method] === "function") {
        const fn = probe[method] as (...a: unknown[]) => unknown;
        const raw = fn.apply(probe, args);
        return JSON.parse(JSON.stringify(raw === undefined ? null : raw)) as T;
      }
    } catch { /* cross-origin access is expected in the opaque sandbox */ }
    const entry = this.htmlBridges.get(iframe);
    if (entry && entry.loaded) return await this.rpcToBridge<T>(entry, method, args);
    throw new Error("probe-missing");
  }

  async injectHtmlProbeForce(info: ArtifactInfo): Promise<boolean> { return this.ensureHtmlProbe(info); }

  /** Best-effort scroll of an element into view inside an HTML preview. */
  async revealHtmlSelector(info: ArtifactInfo, selector: string): Promise<boolean> {
    try {
      const result = await this.execHtml<{ found: boolean }>(info, "reveal", selector);
      return Boolean(result && result.found);
    } catch { return false; }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.messageListenerAttached && typeof window !== "undefined") {
      try { window.removeEventListener("message", this.onWindowMessage); } catch { /* noop */ }
    }
    this.messageListenerAttached = false;
    for (const off of this.watchedFrames.values()) { try { off(); } catch { /* noop */ } }
    this.watchedFrames.clear();
    for (const entry of [...this.bridgeSet]) this.retireBridge(entry);
    this.bridgeSet.clear();
    this.htmlBridges = new WeakMap();
  }
}
