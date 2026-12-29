export const PINPOINT_VERSION = "0.1.3";
export const API_PREFIX = "/api/pinpoint";
export const SOURCE_KIND = "dsh-pinpoint";
export const CHAT_NODE_KIND = "pinpoint-annotations";
export const CHAT_NODE_VERSION = 1;
export const PROBE_GLOBAL = "__dshPinpointProbe";
export const PROBE_VERSION = 2;

export const LIMITS = {
  comment: 4000,
  selectedText: 4000,
  targetText: 2000,
  selector: 600,
  path: 1000,
  htmlSnippet: 800,
  includedElements: 12,
  items: 50,
  snippedSites: 100,
  screenshotBytes: 2 * 1024 * 1024,
  requestBodyBytes: 10 * 1024 * 1024,
  maxImagesPerMessage: 5,
  retainedShotMs: 7 * 24 * 60 * 60 * 1000,
  previewWidth: 1600,
} as const;

export type SurfaceKind =
  | "browser-element" | "browser-region" | "browser-text"
  | "html-element" | "html-region" | "html-text"
  | "pdf-text" | "office-text" | "excel-range" | "image-region" | "reply-text";
export type TargetKind = "element" | "region" | "text" | "cell-range" | "reply-text";
export type ScreenshotPolicy = "always" | "region-only";
export type AnchorState = "ok" | "detached" | "page-changed";

export interface Rect { x: number; y: number; width: number; height: number }

export interface TargetElement {
  selector: string;
  path: string;
  tag: string;
  role: string;
  ariaName: string;
  text: string;
  rect: Rect;
  nodePosition: { x: number; y: number };
  htmlSnippet?: string;
  inShadowRoot?: boolean;
  shadowClosed?: boolean;
}

export interface TweakChange {
  property: string;
  before: string;
  after: string;
  selectorText?: string;
  sourceUrl?: string;
  sourceLine?: number;
}

export interface ArtifactLocator {
  kind: "html" | "pdf" | "office" | "excel" | "image";
  filePath?: string;
  resourceAddress?: string;
  mimeType?: string;
  pageNumber?: number;
  pageCount?: number;
  sheetName?: string;
  range?: string;
  imageRect?: Rect;
  naturalWidth?: number;
  naturalHeight?: number;
  strokes?: ImageStroke[];
  /** Stable in-page view identity for HTML artifacts (route + visible page fingerprint). */
  viewKey?: string;
  /** Human-readable page label from the artifact preview (untrusted evidence). */
  viewLabel?: string;
}

export interface ImageStroke {
  points: { x: number; y: number }[];
  color?: string;
  width?: number;
}

export interface TextAnchor {
  selectedText: string;
  prefix?: string;
  suffix?: string;
  containerSelector?: string;
  rects?: Rect[];
  pageNumber?: number;
}

export interface ReplyTextAnchor {
  sessionId: string;
  messageId: string;
  blockIndex: number;
  selectedText: string;
  prefix?: string;
  suffix?: string;
}

export interface SiteExtensionRef {
  siteOrigin: string;
  extensionId: string;
  label?: string;
  objectId?: string;
  modeId?: string;
}

export interface ScreenshotRef {
  id: string;
  mediaType: "image/png" | "image/jpeg" | "image/webp";
  bytes: number;
  width: number;
  height: number;
  capturedAt: number;
}

export interface AnnotationItem {
  id: string;
  seq: number;
  surfaceKind: SurfaceKind;
  surfaceKey: string;
  kind: TargetKind;
  pageUrl?: string;
  pageTitle?: string;
  documentId?: string;
  theme?: "light" | "dark";
  dpr?: number;
  viewport?: { width: number; height: number; scrollX: number; scrollY: number };
  target?: TargetElement;
  areaRect?: Rect;
  includedElements?: TargetElement[];
  selectedText?: string;
  textAnchor?: TextAnchor;
  comment: string;
  tweaks?: TweakChange[];
  artifact?: ArtifactLocator;
  replyText?: ReplyTextAnchor;
  siteExtension?: SiteExtensionRef;
  screenshot?: ScreenshotRef;
  screenshotError?: string;
  anchorState?: AnchorState;
  createdAt: number;
  updatedAt: number;
}

export interface PendingBatch {
  version: 1;
  id: string;
  sessionId: string;
  revision: number;
  createdAt: number;
  updatedAt: number;
  items: AnnotationItem[];
}

export interface PinpointSettings {
  version: 1;
  screenshotPolicy: ScreenshotPolicy;
  highlightPins: boolean;
}

export const DEFAULT_SETTINGS: PinpointSettings = {
  version: 1,
  screenshotPolicy: "always",
  highlightPins: false,
};

export interface SiteExtensionObject { id: string; selector: string; label?: string }
export interface SiteExtensionMode { id: string; label?: string; selectors: string[] }
export interface SiteExtensionDeclaration {
  version: 1;
  id: string;
  label?: string;
  prompt?: string;
  objects?: SiteExtensionObject[];
  modes?: SiteExtensionMode[];
}

export interface SiteAuthorization {
  origin: string;
  enabled: boolean;
  declaration?: SiteExtensionDeclaration;
  updatedAt: number;
}

export interface PendingSaveRequest {
  sessionId: string;
  expectedRevision: number;
  id?: string;
  items: AnnotationItem[];
}

export interface ShotUploadRequest { dataUrl: string; suggestedName?: string }

export interface PinpointErrorBody {
  ok: false;
  error: string;
  code?: string;
  stale?: boolean;
  batch?: PendingBatch | null;
  details?: Record<string, string | number | boolean>;
}

export interface PinpointPendingResponse {
  ok: true;
  batch: PendingBatch | null;
}

export interface PinpointSaveResponse {
  ok: true;
  batch: PendingBatch | null;
  revision: number;
}

export interface PinpointSettingsResponse {
  ok: true;
  settings: PinpointSettings;
}

export interface PinpointSitesResponse {
  ok: true;
  sites: SiteAuthorization[];
}

export interface PinpointShotResponse { ok: true; screenshot: ScreenshotRef }

export interface ChatCardItemSummary {
  id: string;
  seq: number;
  surfaceKind: SurfaceKind;
  kind: TargetKind;
  comment: string;
  pageUrl?: string;
  pageTitle?: string;
  target?: { selector: string; tag: string; ariaName?: string; text?: string; rect?: Rect };
  areaRect?: Rect;
  includedElements?: TargetElement[];
  selectedText?: string;
  tweaks?: TweakChange[];
  artifact?: ArtifactLocator;
  replyText?: ReplyTextAnchor;
  siteExtension?: SiteExtensionRef;
  screenshot?: ScreenshotRef;
  screenshotError?: string;
  anchorState?: AnchorState;
}

export interface ChatCardSource {
  kind: typeof SOURCE_KIND;
  version: 1;
  form: "snapshot";
  snapshotId: string;
  sessionId?: string;
  createdAt?: string;
  items: ChatCardItemSummary[];
  attachedImages?: number;
  skippedImages?: number;
  skipReason?: string;
}

export function isScreenshotPolicy(value: unknown): value is ScreenshotPolicy {
  return value === "always" || value === "region-only";
}

export function defaultSettings(): PinpointSettings { return { ...DEFAULT_SETTINGS }; }

export function normalizeSettings(value: unknown): PinpointSettings {
  const raw = value && typeof value === "object" ? value as Record<string, unknown> : {};
  return {
    version: 1,
    screenshotPolicy: isScreenshotPolicy(raw.screenshotPolicy) ? raw.screenshotPolicy : DEFAULT_SETTINGS.screenshotPolicy,
    highlightPins: raw.highlightPins === true,
  };
}
