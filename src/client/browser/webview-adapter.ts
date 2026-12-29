import type { Rect } from "../../shared/protocol";
import type { SidebarRightLike, WebviewElementLike } from "../types";
import { PROBE_GLOBAL, PROBE_SOURCE, PROBE_VERSION } from "./probe-source";

/** All browser-toolbar / webview DOM selectors are centralized in this adapter. */
export const BROWSER_SELECTORS = {
  webview: 'webview[data-sidebar-browser-frame="webview"]',
  webIframe: 'iframe[data-sidebar-browser-frame]',
  rightSession: "[data-sidebar-right-session]",
  rightTab: "[data-sidebar-right-tab]",
  composerSession: "[data-composer-session]",
} as const;

function cssEscape(value: string): string {
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") return CSS.escape(value);
  return value.replace(/[^a-zA-Z0-9_-]/g, (c) => "\\" + c);
}

export function elementVisible(el: Element | null, minSize = 24): boolean {
  if (!el || !el.isConnected) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < minSize || rect.height < minSize) return false;
  if (typeof window !== "undefined") {
    if (rect.right <= 0 || rect.bottom <= 0 || rect.left >= window.innerWidth || rect.top >= window.innerHeight) return false;
  }
  let cur: Element | null = el;
  let guard = 0;
  while (cur && guard++ < 40) {
    if (cur instanceof HTMLElement) {
      if (cur.hidden) return false;
      if (cur.hasAttribute("inert")) return false;
    }
    if (cur.getAttribute("aria-hidden") === "true") return false;
    const style = getComputedStyle(cur);
    if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse") return false;
    if (Number(style.opacity) === 0) return false;
    cur = cur.parentElement;
  }
  return true;
}

export function isWebviewSupported(doc: Document = document): boolean {
  try {
    if (doc.querySelector(BROWSER_SELECTORS.webview)) return true;
    const probe = doc.createElement("webview") as unknown as WebviewElementLike;
    if (typeof probe.executeJavaScript === "function") return true;
  } catch { /* fall through */ }
  try {
    return typeof customElements !== "undefined" && Boolean(customElements.get("webview"));
  } catch { return false; }
}

function hasLoadedPage(el: WebviewElementLike): boolean {
  let url = "";
  try { url = typeof el.getURL === "function" ? String(el.getURL() || "") : ""; } catch { url = ""; }
  if (!url) {
    try { url = String(el.getAttribute("src") || ""); } catch { url = ""; }
  }
  return Boolean(url) && url !== "about:blank" && !url.startsWith("about:blank#") && !url.startsWith("chrome://") && !url.startsWith("devtools://");
}

/** Choose the visible, loaded webview belonging to the active session (or any visible one). */
export function discoverWebview(sessionId: string | null, doc: Document = document): WebviewElementLike | null {
  let candidates: WebviewElementLike[] = [];
  try { candidates = Array.from(doc.querySelectorAll<WebviewElementLike>(BROWSER_SELECTORS.webview)); } catch { return null; }
  if (candidates.length === 0) return null;
  let scoped = candidates;
  if (sessionId) {
    const inSession = candidates.filter((el) => Boolean(el.closest(BROWSER_SELECTORS.rightSession + '[data-sidebar-right-session="' + cssEscape(sessionId) + '"]')));
    if (inSession.length > 0) scoped = inSession;
  }
  let best: WebviewElementLike | null = null;
  let bestArea = 0;
  for (const el of scoped) {
    if (!el.isConnected || !elementVisible(el, 80)) continue;
    if (!hasLoadedPage(el)) continue;
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area > bestArea) { best = el; bestArea = area; }
  }
  return best;
}

export function discoverWebIframe(doc: Document = document): HTMLIFrameElement | null {
  try {
    const list = Array.from(doc.querySelectorAll<HTMLIFrameElement>(BROWSER_SELECTORS.webIframe));
    return list.find((el) => elementVisible(el, 80)) ?? null;
  } catch { return null; }
}

export function webviewRect(el: Element): Rect {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(label + " timed out"));
    }, ms);
    promise.then(
      (value) => { if (settled) return; settled = true; clearTimeout(timer); resolve(value); },
      (error) => { if (settled) return; settled = true; clearTimeout(timer); reject(error); },
    );
  });
}

export interface BrowserEventHandlers {
  onPageChanged: () => void;
  onReady: () => void;
  onGeometryChanged: () => void;
  onDetached: () => void;
}

/** Owns one webview element's listeners and probe lifecycle. */
export class BrowserWebview {
  el: WebviewElementLike | null = null;
  private readonly handlers: BrowserEventHandlers;
  private cleanup: Array<() => void> = [];
  private resizeObserver: ResizeObserver | null = null;
  private probeReady = false;
  private injecting: Promise<boolean> | null = null;
  private lastUrl = "";
  private lastDocumentId = "";

  constructor(handlers: BrowserEventHandlers) {
    this.handlers = handlers;
  }

  get connected(): boolean { return Boolean(this.el && this.el.isConnected); }

  attach(el: WebviewElementLike): void {
    if (this.el === el) return;
    this.detach();
    this.el = el;
    this.probeReady = false;
    const on = (name: string, fn: (event: Event) => void) => {
      el.addEventListener(name, fn);
      this.cleanup.push(() => { try { el.removeEventListener(name, fn); } catch { /* noop */ } });
    };
    on("dom-ready", () => { this.probeReady = false; this.lastDocumentId = ""; this.handlers.onReady(); void this.injectProbe(); });
    on("did-navigate", () => { this.probeReady = false; this.lastDocumentId = ""; this.handlers.onPageChanged(); });
    on("did-navigate-in-page", (event) => {
      const e = event as Event & { isMainFrame?: boolean };
      if (e.isMainFrame === false) return;
      this.probeReady = false;
      this.handlers.onPageChanged();
    });
    on("did-start-loading", () => { this.probeReady = false; });
    on("did-stop-loading", () => { this.handlers.onGeometryChanged(); });
    on("page-title-updated", () => { this.handlers.onGeometryChanged(); });
    on("destroyed", () => { this.handlers.onDetached(); });
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => { this.handlers.onGeometryChanged(); });
      try { this.resizeObserver.observe(el); } catch { /* noop */ }
    }
  }

  detach(): void {
    for (const off of this.cleanup.splice(0)) { try { off(); } catch { /* noop */ } }
    try { this.resizeObserver?.disconnect(); } catch { /* noop */ }
    this.resizeObserver = null;
    this.el = null;
    this.probeReady = false;
    this.injecting = null;
  }

  get url(): string {
    try { return this.el && typeof this.el.getURL === "function" ? String(this.el.getURL() || "") : ""; } catch { return ""; }
  }

  private async run(code: string): Promise<unknown> {
    const el = this.el;
    if (!el || !el.isConnected || typeof el.executeJavaScript !== "function") throw new Error("no-execute-javascript");
    return withTimeout(el.executeJavaScript(code, true), 8000, "executeJavaScript");
  }

  /** Call one probe method and decode its JSON result. */
  async exec<T = unknown>(method: string, ...args: unknown[]): Promise<T> {
    const serialized = JSON.stringify(args)
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
    const code = "(function(){try{var p=window[" + JSON.stringify(PROBE_GLOBAL) + "];if(!p)return JSON.stringify({__missing:true});"
      + "var r=p[" + JSON.stringify(method) + "].apply(p," + serialized + ");"
      + "return JSON.stringify({v:(r===undefined?null:r)});}catch(e){return JSON.stringify({e:String(e&&e.message||e)});}})()";
    const raw = await this.run(code);
    const text = typeof raw === "string" ? raw : raw === null || raw === undefined ? "" : JSON.stringify(raw);
    if (!text) throw new Error("empty-probe-result");
    let parsed: { v?: T; e?: string; __missing?: boolean };
    try { parsed = JSON.parse(text) as typeof parsed; } catch { throw new Error("invalid-probe-result"); }
    if (parsed.__missing) { this.probeReady = false; throw new Error("probe-missing"); }
    if (parsed.e) throw new Error(parsed.e);
    return parsed.v as T;
  }

  async isReachable(): Promise<boolean> {
    try { await this.exec("getVersion"); this.probeReady = true; return true; } catch { return false; }
  }

  async injectProbe(): Promise<boolean> {
    if (this.probeReady && this.el?.isConnected) return true;
    if (this.injecting) return this.injecting;
    this.injecting = (async () => {
      const el = this.el;
      if (!el || !el.isConnected || typeof el.executeJavaScript !== "function") return false;
      try {
        const version = await this.exec<number>("getVersion");
        if (version === PROBE_VERSION) { this.probeReady = true; return true; }
      } catch { /* not installed yet */ }
      try {
        const result = await withTimeout(el.executeJavaScript(PROBE_SOURCE, true), 8000, "injectProbe");
        if (result === false) return false;
        this.probeReady = await this.isReachable();
        return this.probeReady;
      } catch { return false; }
    })().finally(() => { this.injecting = null; });
    return this.injecting;
  }

  /** Track document/url changes so the controller can exit mode and refresh pins. */
  async readPageIdentity(): Promise<{ url: string; documentId: string } | null> {
    try {
      const info = await this.exec<{ url: string; documentId: string }>("getPageInfo");
      this.lastUrl = String(info.url || "");
      this.lastDocumentId = String(info.documentId || "");
      return { url: this.lastUrl, documentId: this.lastDocumentId };
    } catch { return null; }
  }

  get identity(): { url: string; documentId: string } { return { url: this.lastUrl, documentId: this.lastDocumentId }; }

  /** Capture a page-relative rect; handles Promise and callback Electron signatures, Image and JPEG fallback. */
  async capture(rect: Rect): Promise<string | null> {
    const el = this.el;
    if (!el || !el.isConnected || typeof el.capturePage !== "function") return null;
    const attempt = async (r: Rect | undefined): Promise<string | null> => {
      try {
        const api = el.capturePage as unknown as (...args: unknown[]) => unknown;
        let image: unknown;
        if (api.length >= 2) {
          image = await new Promise((resolve) => {
            try {
              const ret = r ? api.call(el, r, (img: unknown) => resolve(img)) : api.call(el, (img: unknown) => resolve(img));
              if (ret && typeof (ret as Promise<unknown>).then === "function") (ret as Promise<unknown>).then(resolve, () => resolve(null));
            } catch { resolve(null); }
          });
        } else {
          const ret = r ? api.call(el, r) : api.call(el);
          image = await withTimeout(Promise.resolve(ret), 6000, "capturePage");
        }
        const dataUrl = nativeImageToDataUrl(image);
        if (!dataUrl) return null;
        return dataUrl;
      } catch { return null; }
    };
    let shot = await attempt(rect);
    if (shot) return shot;
    // Retry once without an explicit rect (some Electron builds ignore/refuse rects).
    shot = await attempt(undefined);
    return shot;
  }

  async teardown(): Promise<void> {
    try { if (this.el && this.el.isConnected) await this.exec("teardown"); } catch { /* page may be gone */ }
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunk)) as unknown as number[]);
  }
  try { return btoa(binary); } catch { return ""; }
}

export function nativeImageToDataUrl(image: unknown): string | null {
  if (!image || typeof image !== "object") return null;
  const img = image as {
    isEmpty?: () => boolean;
    toDataURL?: () => string;
    toJPEG?: (quality: number) => Uint8Array;
    toPNG?: () => Uint8Array;
  };
  try { if (typeof img.isEmpty === "function" && img.isEmpty()) return null; } catch { /* continue */ }
  try {
    if (typeof img.toDataURL === "function") {
      const url = img.toDataURL();
      if (typeof url === "string" && url.startsWith("data:image/")) return url;
    }
  } catch { /* fall through */ }
  try {
    if (typeof img.toJPEG === "function") {
      const bytes = img.toJPEG(85);
      if (bytes && bytes.length > 0) {
        const b64 = bytesToBase64(bytes);
        if (b64) return "data:image/jpeg;base64," + b64;
      }
    }
  } catch { /* fall through */ }
  try {
    if (typeof img.toPNG === "function") {
      const bytes = img.toPNG();
      if (bytes && bytes.length > 0) {
        const b64 = bytesToBase64(bytes);
        if (b64) return "data:image/png;base64," + b64;
      }
    }
  } catch { /* noop */ }
  return null;
}

export function sessionScopeElement(sessionId: string | null): HTMLElement | null {
  if (!sessionId) return null;
  try {
    const els = document.querySelectorAll<HTMLElement>(BROWSER_SELECTORS.rightSession);
    for (const el of els) {
      if (el.getAttribute("data-sidebar-right-session") === sessionId && !el.hidden) return el;
    }
  } catch { /* noop */ }
  return null;
}

export type { SidebarRightLike };
