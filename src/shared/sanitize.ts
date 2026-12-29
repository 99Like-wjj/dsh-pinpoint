import {
  LIMITS, type AnnotationItem, type ArtifactLocator, type ImageStroke, type ReplyTextAnchor,
  type Rect, type SiteExtensionRef, type SurfaceKind, type TargetElement, type TargetKind, type TextAnchor,
  type TweakChange, type ScreenshotRef, type AnchorState, type PendingBatch,
} from "./protocol.ts";

export class PinpointValidationError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "PinpointValidationError";
    this.code = code;
  }
}

export function createId(prefix = "pin"): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  const uuid = typeof c?.randomUUID === "function"
    ? c.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${uuid}`;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function cleanString(value: unknown, max: number, trim = true): string {
  if (typeof value !== "string") return "";
  const normalized = value.replace(/\r\n?/g, "\n");
  const out = trim ? normalized.trim() : normalized;
  return out.length > max ? out.slice(0, max) : out;
}

export function requireString(value: unknown, name: string, max: number): string {
  const s = cleanString(value, max);
  if (!s) throw new PinpointValidationError("missing-field", `${name} is required`);
  return s;
}

export function finiteNumber(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

export function cleanRect(value: unknown, allowZero = false): Rect | undefined {
  if (!isRecord(value)) return undefined;
  const x = finiteNumber(value.x); const y = finiteNumber(value.y);
  const width = finiteNumber(value.width); const height = finiteNumber(value.height);
  if (x === null || y === null || width === null || height === null) return undefined;
  if (allowZero ? width < 0 || height < 0 : width <= 0 || height <= 0) return undefined;
  const clamp = (n: number, max: number) => Math.max(-max, Math.min(max, n));
  return { x: clamp(x, 1e6), y: clamp(y, 1e6), width: Math.min(width, 1e6), height: Math.min(height, 1e6) };
}

const SURFACE_KINDS = new Set<SurfaceKind>([
  "browser-element", "browser-region", "browser-text", "html-element", "html-region",
  "html-text", "pdf-text", "office-text", "excel-range", "image-region", "reply-text",
]);
const TARGET_KINDS = new Set<TargetKind>(["element", "region", "text", "cell-range", "reply-text"]);
const ARTIFACT_KINDS = new Set(["html", "pdf", "office", "excel", "image"]);
const SCREENSHOT_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const TWEAK_PROPERTIES = new Set(["text", "color", "background-color", "opacity", "font-family", "font-size", "font-weight", "border-color", "border-width", "border-radius", "padding", "margin", "width", "height", "flex-direction", "justify-content", "align-items", "gap", "row-gap", "column-gap"]);

export function cleanTargetElement(value: unknown): TargetElement {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-target", "target must be an object");
  const selector = cleanString(value.selector, LIMITS.selector);
  const path = cleanString(value.path, LIMITS.path);
  const tag = cleanString(value.tag, 64).toLowerCase();
  if (!selector && !path && !tag) throw new PinpointValidationError("invalid-target", "target has no selector, path or tag");
  const rect = cleanRect(value.rect);
  if (!rect) throw new PinpointValidationError("invalid-target", "target rect is invalid");
  const pos = isRecord(value.nodePosition) ? value.nodePosition : undefined;
  const px = finiteNumber(pos?.x); const py = finiteNumber(pos?.y);
  const out: TargetElement = {
    selector, path, tag: tag || "el",
    role: cleanString(value.role, 64),
    ariaName: cleanString(value.ariaName, 300),
    text: cleanString(value.text, LIMITS.targetText),
    rect,
    nodePosition: { x: px ?? rect.x + rect.width / 2, y: py ?? rect.y + rect.height / 2 },
  };
  const snippet = cleanString(value.htmlSnippet, LIMITS.htmlSnippet);
  if (snippet) out.htmlSnippet = snippet;
  if (value.inShadowRoot === true) out.inShadowRoot = true;
  if (value.shadowClosed === true) out.shadowClosed = true;
  return out;
}

export function cleanArtifact(value: unknown): ArtifactLocator {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-artifact", "artifact must be an object");
  const kind = String(value.kind ?? "");
  if (!ARTIFACT_KINDS.has(kind)) throw new PinpointValidationError("invalid-artifact", "unsupported artifact kind");
  const filePath = cleanString(value.filePath, 2048);
  const resourceAddress = cleanString(value.resourceAddress, 2048);
  if (!filePath && !resourceAddress) throw new PinpointValidationError("invalid-artifact", "artifact requires filePath or resourceAddress");
  const out: ArtifactLocator = { kind: kind as ArtifactLocator["kind"] };
  if (filePath) out.filePath = filePath;
  if (resourceAddress) out.resourceAddress = resourceAddress;
  const mime = cleanString(value.mimeType, 100); if (mime) out.mimeType = mime;
  if (kind === "html") {
    const viewKey = cleanString(value.viewKey, 200); if (viewKey) out.viewKey = viewKey;
    const viewLabel = cleanString(value.viewLabel, 200); if (viewLabel) out.viewLabel = viewLabel;
  }
  if (kind === "pdf" || kind === "office") {
    const page = finiteNumber(value.pageNumber);
    if (page === null || !Number.isInteger(page) || page < 1) throw new PinpointValidationError("invalid-artifact", "pageNumber must be a positive integer");
    out.pageNumber = page;
    const count = finiteNumber(value.pageCount); if (count !== null && Number.isInteger(count) && count >= page) out.pageCount = count;
  }
  if (kind === "excel") {
    out.sheetName = cleanString(value.sheetName, 200);
    out.range = cleanString(value.range, 300);
    if (!out.sheetName || !out.range) throw new PinpointValidationError("invalid-artifact", "Excel artifact requires sheetName and range");
  }
  if (kind === "image") {
    const rect = cleanRect(value.imageRect);
    if (!rect) throw new PinpointValidationError("invalid-artifact", "imageRect is required for image artifacts");
    out.imageRect = rect;
    const nw = finiteNumber(value.naturalWidth); const nh = finiteNumber(value.naturalHeight);
    if (nw !== null && nw > 0) out.naturalWidth = Math.floor(nw);
    if (nh !== null && nh > 0) out.naturalHeight = Math.floor(nh);
    if (Array.isArray(value.strokes)) {
      const strokes: ImageStroke[] = [];
      for (const raw of value.strokes.slice(0, 100)) {
        if (!isRecord(raw) || !Array.isArray(raw.points)) continue;
        const points = raw.points.slice(0, 3000).map((p) => {
          if (!isRecord(p)) return null;
          const x = finiteNumber(p.x); const y = finiteNumber(p.y);
          return x === null || y === null ? null : { x, y };
        }).filter((p): p is { x: number; y: number } => p !== null);
        if (points.length < 2) continue;
        const s: ImageStroke = { points };
        const color = cleanString(raw.color, 32); if (color) s.color = color;
        const width = finiteNumber(raw.width); if (width !== null && width > 0) s.width = Math.min(width, 100);
        strokes.push(s);
      }
      if (strokes.length) out.strokes = strokes;
    }
  }
  return out;
}

export function cleanTextAnchor(value: unknown): TextAnchor {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-text", "textAnchor must be an object");
  const selectedText = requireString(value.selectedText, "selectedText", LIMITS.selectedText);
  const out: TextAnchor = { selectedText };
  const prefix = cleanString(value.prefix, 200); if (prefix) out.prefix = prefix;
  const suffix = cleanString(value.suffix, 200); if (suffix) out.suffix = suffix;
  const containerSelector = cleanString(value.containerSelector, LIMITS.selector); if (containerSelector) out.containerSelector = containerSelector;
  if (Array.isArray(value.rects)) {
    const rects = value.rects.map((r) => cleanRect(r)).filter((r): r is Rect => Boolean(r)).slice(0, 40);
    if (rects.length) out.rects = rects;
  }
  const page = finiteNumber(value.pageNumber); if (page !== null && Number.isInteger(page) && page >= 1) out.pageNumber = page;
  return out;
}

export function cleanReplyTextAnchor(value: unknown): ReplyTextAnchor {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-reply", "replyText must be an object");
  const block = finiteNumber(value.blockIndex);
  if (block === null || !Number.isInteger(block) || block < 0) throw new PinpointValidationError("invalid-reply", "blockIndex must be a non-negative integer");
  const out: ReplyTextAnchor = {
    sessionId: requireString(value.sessionId, "sessionId", 200),
    messageId: requireString(value.messageId, "messageId", 200),
    blockIndex: block,
    selectedText: requireString(value.selectedText, "selectedText", LIMITS.selectedText),
  };
  const prefix = cleanString(value.prefix, 200); if (prefix) out.prefix = prefix;
  const suffix = cleanString(value.suffix, 200); if (suffix) out.suffix = suffix;
  return out;
}

export function cleanScreenshot(value: unknown): ScreenshotRef | undefined {
  if (!isRecord(value)) return undefined;
  const id = cleanString(value.id, 80);
  const mediaType = String(value.mediaType ?? "");
  const bytes = finiteNumber(value.bytes);
  const width = finiteNumber(value.width); const height = finiteNumber(value.height);
  const capturedAt = finiteNumber(value.capturedAt);
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(id) || !SCREENSHOT_TYPES.has(mediaType) || bytes === null || bytes <= 0 || bytes > LIMITS.screenshotBytes || width === null || height === null || width <= 0 || height <= 0) return undefined;
  return { id, mediaType: mediaType as ScreenshotRef["mediaType"], bytes: Math.round(bytes), width: Math.round(width), height: Math.round(height), capturedAt: capturedAt ?? Date.now() };
}

export function cleanTweaks(value: unknown): TweakChange[] {
  if (!Array.isArray(value)) return [];
  const out: TweakChange[] = [];
  for (const raw of value.slice(0, 80)) {
    if (!isRecord(raw)) continue;
    const property = cleanString(raw.property, 64).toLowerCase();
    if (!TWEAK_PROPERTIES.has(property)) continue;
    const after = cleanString(raw.after, 500, false);
    const before = cleanString(raw.before, 500, false);
    if (after === before) continue;
    const tweak: TweakChange = { property, before, after };
    const selectorText = cleanString(raw.selectorText, 600); if (selectorText) tweak.selectorText = selectorText;
    const sourceUrl = cleanString(raw.sourceUrl, 2048); if (sourceUrl) tweak.sourceUrl = sourceUrl;
    const line = finiteNumber(raw.sourceLine); if (line !== null && Number.isInteger(line) && line > 0) tweak.sourceLine = line;
    out.push(tweak);
  }
  return out;
}

export function cleanSiteExtensionRef(value: unknown): SiteExtensionRef | undefined {
  if (!isRecord(value)) return undefined;
  const siteOrigin = cleanString(value.siteOrigin, 500);
  const extensionId = cleanString(value.extensionId, 100);
  if (!siteOrigin || !extensionId) return undefined;
  const out: SiteExtensionRef = { siteOrigin, extensionId };
  const label = cleanString(value.label, 120); if (label) out.label = label;
  const objectId = cleanString(value.objectId, 100); if (objectId) out.objectId = objectId;
  const modeId = cleanString(value.modeId, 100); if (modeId) out.modeId = modeId;
  return out;
}

export function sanitizeAnnotationItem(value: unknown, index: number, now = Date.now()): AnnotationItem {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-item", "annotation must be an object");
  const surfaceKind = String(value.surfaceKind ?? "") as SurfaceKind;
  if (!SURFACE_KINDS.has(surfaceKind)) throw new PinpointValidationError("invalid-surface", "unsupported surfaceKind");
  const kind = String(value.kind ?? "") as TargetKind;
  if (!TARGET_KINDS.has(kind)) throw new PinpointValidationError("invalid-kind", "unsupported target kind");
  const id = cleanString(value.id, 80) || createId("ann");
  const sessionForSurface = cleanString(value.surfaceKey, 1000);
  if (!sessionForSurface) throw new PinpointValidationError("missing-field", "surfaceKey is required");
  const comment = cleanString(value.comment, LIMITS.comment);
  const tweaks = cleanTweaks(value.tweaks);
  if (!comment && tweaks.length === 0) throw new PinpointValidationError("empty-comment", "comment or at least one tweak is required");
  const createdAt = finiteNumber(value.createdAt) ?? now;
  const updatedAt = finiteNumber(value.updatedAt) ?? createdAt;
  const out: AnnotationItem = {
    id, seq: index + 1, surfaceKind, surfaceKey: sessionForSurface, kind, comment, createdAt, updatedAt,
  };
  const pageUrl = cleanString(value.pageUrl, 2048); if (pageUrl) out.pageUrl = pageUrl;
  const pageTitle = cleanString(value.pageTitle, 300); if (pageTitle) out.pageTitle = pageTitle;
  const documentId = cleanString(value.documentId, 120); if (documentId) out.documentId = documentId;
  if (value.theme === "light" || value.theme === "dark") out.theme = value.theme;
  const dpr = finiteNumber(value.dpr); if (dpr !== null && dpr > 0 && dpr <= 16) out.dpr = dpr;
  if (isRecord(value.viewport)) {
    const width = finiteNumber(value.viewport.width); const height = finiteNumber(value.viewport.height);
    const scrollX = finiteNumber(value.viewport.scrollX) ?? 0; const scrollY = finiteNumber(value.viewport.scrollY) ?? 0;
    if (width !== null && height !== null && width > 0 && height > 0) out.viewport = { width, height, scrollX, scrollY };
  }
  if (value.target !== undefined) out.target = cleanTargetElement(value.target);
  const areaRect = cleanRect(value.areaRect); if (areaRect) out.areaRect = areaRect;
  if (Array.isArray(value.includedElements)) {
    const list: TargetElement[] = [];
    for (const raw of value.includedElements.slice(0, LIMITS.includedElements)) {
      try { list.push(cleanTargetElement(raw)); } catch { /* skip malformed element */ }
    }
    if (list.length) out.includedElements = list;
  }
  const selectedText = cleanString(value.selectedText, LIMITS.selectedText); if (selectedText) out.selectedText = selectedText;
  if (value.textAnchor !== undefined) out.textAnchor = cleanTextAnchor(value.textAnchor);
  if (tweaks.length) out.tweaks = tweaks;
  if (value.artifact !== undefined) out.artifact = cleanArtifact(value.artifact);
  if (value.replyText !== undefined) out.replyText = cleanReplyTextAnchor(value.replyText);
  if (value.siteExtension !== undefined) {
    const site = cleanSiteExtensionRef(value.siteExtension);
    if (site) out.siteExtension = site;
  }
  const shot = cleanScreenshot(value.screenshot); if (shot) out.screenshot = shot;
  const shotErr = cleanString(value.screenshotError, 240); if (shotErr) out.screenshotError = shotErr;
  if (value.anchorState === "ok" || value.anchorState === "detached" || value.anchorState === "page-changed") out.anchorState = value.anchorState as AnchorState;
  const surface = out.surfaceKind;
  if (surface === "reply-text") {
    if (!out.replyText) throw new PinpointValidationError("missing-reply", "reply-text annotation requires replyText");
    if (kind !== "reply-text") throw new PinpointValidationError("invalid-kind", "reply-text annotation must use kind reply-text");
  } else if (out.artifact) {
    if (surface === "excel-range") {
      if (out.artifact.kind !== "excel" || kind !== "cell-range") throw new PinpointValidationError("invalid-artifact", "excel-range annotation must target an Excel cell range");
    } else if (surface === "pdf-text" || surface === "office-text") {
      if (out.artifact.kind !== "pdf" && out.artifact.kind !== "office") throw new PinpointValidationError("invalid-artifact", "PDF/Office annotation requires a pdf or office artifact");
      if (!out.selectedText && !out.textAnchor?.selectedText) throw new PinpointValidationError("missing-text", "PDF/Office annotation requires selected text");
    } else if (surface === "image-region") {
      if (out.artifact.kind !== "image" || !out.artifact.imageRect) throw new PinpointValidationError("invalid-artifact", "image annotation requires image artifact with imageRect");
    } else if (surface === "html-element" || surface === "html-region" || surface === "html-text") {
      if (out.artifact.kind !== "html") throw new PinpointValidationError("invalid-artifact", "HTML annotation requires an html artifact");
    }
  }
  if (surface.startsWith("browser-") || surface.startsWith("html-")) {
    if (!out.pageUrl || !out.documentId) throw new PinpointValidationError("missing-page", "browser/HTML annotation requires pageUrl and documentId");
    if (!out.target) throw new PinpointValidationError("missing-target", "browser/HTML annotation requires target");
    if (kind === "region" && !out.areaRect) throw new PinpointValidationError("missing-area", "region annotation requires areaRect");
    if (kind === "text" && (!out.selectedText || !out.textAnchor)) throw new PinpointValidationError("missing-text", "text annotation requires selectedText and textAnchor");
  }
  return out;
}

export function renumberItems(items: AnnotationItem[]): AnnotationItem[] {
  return items.map((item, index) => item.seq === index + 1 ? item : { ...item, seq: index + 1 });
}

export function sanitizeItems(values: unknown, now = Date.now()): AnnotationItem[] {
  if (!Array.isArray(values)) throw new PinpointValidationError("invalid-items", "items must be an array");
  if (values.length > LIMITS.items) throw new PinpointValidationError("too-many-items", `at most ${LIMITS.items} annotations are allowed`);
  const items = values.map((value, index) => sanitizeAnnotationItem(value, index, now));
  return renumberItems(items);
}

export function sanitizePendingBatch(value: unknown): PendingBatch {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-batch", "batch must be an object");
  const items = sanitizeItems(value.items, finiteNumber(value.updatedAt) ?? Date.now());
  return {
    version: 1,
    id: requireString(value.id, "id", 80),
    sessionId: requireString(value.sessionId, "sessionId", 200),
    revision: Math.max(0, Math.floor(finiteNumber(value.revision) ?? 0)),
    createdAt: finiteNumber(value.createdAt) ?? Date.now(),
    updatedAt: finiteNumber(value.updatedAt) ?? Date.now(),
    items,
  };
}

export function validateSelectionLength(text: string): void {
  if (text.length > LIMITS.selectedText) throw new PinpointValidationError("selection-too-long", `所选文本超过 ${LIMITS.selectedText} 字符，请缩小选区`);
}

export function validateComment(comment: string, hasTweaks: boolean): string {
  const value = comment.replace(/\r\n?/g, "\n").trim();
  if (value.length > LIMITS.comment) throw new PinpointValidationError("comment-too-long", `评论不能超过 ${LIMITS.comment} 字符`);
  if (!value && !hasTweaks) throw new PinpointValidationError("empty-comment", "评论不能为空");
  return value;
}
