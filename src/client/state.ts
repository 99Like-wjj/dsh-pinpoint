import type {
  AnchorState,
  AnnotationItem,
  ArtifactLocator,
  ImageStroke,
  PendingBatch,
  PinpointSettings,
  Rect,
  ReplyTextAnchor,
  ScreenshotRef,
  SiteAuthorization,
  SiteExtensionDeclaration,
  SiteExtensionRef,
  SurfaceKind,
  TargetElement,
  TargetKind,
  TextAnchor,
  TweakChange,
} from "../shared/protocol";
import type { AdjustState } from "./adjust";

export type Mode = "off" | "annotate";
export type SubMode = "element" | "region" | "text";
export type ImageTool = "region" | "pen";

export interface PageInfo {
  url: string;
  title: string;
  documentId: string;
  theme: "light" | "dark";
  viewport: { width: number; height: number; scrollX: number; scrollY: number };
  dpr: number;
  route?: string;
  viewKey?: string;
  viewLabel?: string;
}

export interface BrowserSurface {
  kind: "browser";
  rect: Rect;
  /** Visible intersection of rect with the viewport and every clipping ancestor. */
  visibleRect?: Rect;
  available: boolean;
  probeReady: boolean;
  page: PageInfo | null;
  tabId?: string;
  unavailableReason?: string;
}

export type ArtifactSurfaceInfo = import("./artifacts/types").ArtifactInfo;

export interface ArtifactSurface {
  kind: "artifact";
  info: ArtifactSurfaceInfo;
  rect: Rect;
  /** Visible intersection of rect with the viewport and every clipping ancestor. */
  visibleRect?: Rect;
  available: boolean;
  unavailableReason?: string;
}

export type Surface = BrowserSurface | ArtifactSurface;

export interface SiteUiState {
  origin: string;
  authorized: boolean;
  declaration: SiteExtensionDeclaration | null;
  activeModeId: string | null;
  activeObjectId: string | null;
  busy?: boolean;
}

export interface SiteExtensionSelection {
  siteOrigin: string;
  extensionId: string;
  label?: string;
  objectId?: string;
  modeId?: string;
}

export interface DraftTarget {
  targetKind: TargetKind;
  surfaceKind: SurfaceKind;
  target?: TargetElement;
  areaRect?: Rect;
  includedElements?: TargetElement[];
  selectedText?: string;
  textAnchor?: TextAnchor;
  artifact?: ArtifactLocator;
  replyText?: ReplyTextAnchor;
  siteExtension?: SiteExtensionSelection;
  pageUrl?: string;
  pageTitle?: string;
  documentId?: string;
  theme?: "light" | "dark";
  dpr?: number;
  viewport?: PageInfo["viewport"];
  /** Summary label for the editor header (already localized). */
  label: string;
  /** Selected text/range preview for the editor. */
  summary?: string;
  /** Image strokes in natural pixels (image artifact only). */
  strokes?: ImageStroke[];
  /** Host rect of the selected target (for editor placement). */
  anchorRect: Rect | null;
}

export interface EditorState {
  itemId: string | null;
  draft: DraftTarget;
  surfaceKey: string;
  comment: string;
  adjust: AdjustState | null;
  adjustOpen: boolean;
  error: string | null;
  saving: boolean;
  /** Where the editor should anchor in host viewport coordinates. */
  anchorRect: Rect | null;
}

export interface HoverState {
  target: TargetElement;
  rect: Rect; // host coords
  label: string;
  crossOrigin?: boolean;
  shadowClosed?: boolean;
}

export interface DragState {
  start: { x: number; y: number }; // host coords
  current: { x: number; y: number };
  dragging: boolean;
  mode: "region" | "text" | "pen";
  stroke?: { x: number; y: number }[];
}

export type RuntimeAnchorState = AnchorState | "other-view" | "other-sheet";

export interface PinRuntime {
  rect: Rect | null;     // host coords (marker anchor / full target box)
  /** Optional strike/highlight rects in host coords (live text selection rects). */
  rects?: Rect[];
  anchorState: RuntimeAnchorState;
  visible: boolean;
}

export interface PinToast {
  id: number;
  kind: "info" | "success" | "error";
  text: string;
}

export interface ReplyDraftState {
  anchor: ReplyTextAnchor;
  selectedText: string;
  anchorRect: Rect | null;
  messageElement?: HTMLElement | null;
}

export interface PinpointState {
  activeSessionId: string | null;
  sessions: Record<string, SessionSyncState>;
  settings: PinpointSettings;
  settingsLoading: boolean;
  settingsError: string | null;
  health: { storage?: string; version?: string; error?: string } | null;
  sites: SiteAuthorization[];
  sitesLoading: boolean;
  sitesError: string | null;
  mode: Mode;
  subMode: SubMode;
  imageTool: ImageTool;
  paused: boolean;
  pinsHidden: boolean;
  surface: Surface | null;
  surfaceKey: string | null;
  unsupportedPreview: { reasonKey: string; rect: Rect; title: string } | null;
  hover: HoverState | null;
  drag: DragState | null;
  editor: EditorState | null;
  replyDraft: ReplyDraftState | null;
  pins: Record<string, PinRuntime>;
  highlightPinId: string | null;
  /** Transient host-coordinate highlight for locating an already-sent annotation. */
  highlightRect: Rect | null;
  toast: PinToast | null;
  modeBarPos: { x: number; y: number } | null;
  site: SiteUiState | null;
  browserSupported: boolean;
  toolbarFallback: boolean;
  injectFailed: boolean;
  surfaceNotice: string | null;
  replyHighlightTick: number;
}

export interface SentSnapshot {
  sessionId: string;
  batchId: string;
  items: AnnotationItem[];
  seqs: number[];
  at: number;
}

export interface SessionSyncError {
  kind: "load" | "save" | "delete" | "clear" | "conflict";
  message: string;
}

export interface SessionSyncState {
  sessionId: string;
  loaded: boolean;
  loading: boolean;
  /** Optimistic batch currently shown to the user. */
  batch: PendingBatch | null;
  /** Last server-confirmed batch (CAS baseline). */
  confirmed: PendingBatch | null;
  syncing: boolean;
  dirty: boolean;
  error: SessionSyncError | null;
  lastSent: SentSnapshot | null;
  /** Seq numbers observed from sent chat cards (survives reload for reply chips). */
  chatSeqs: number[];
}

/** Operation helpers for the optimistic CAS sync loop. */
export interface MutationResultInputs {
  now: number;
  newBatchId: () => string;
}

export function sessionRevision(session: SessionSyncState | undefined): number {
  return session?.confirmed?.revision ?? 0;
}

export function pendingItems(session: SessionSyncState | undefined): AnnotationItem[] {
  return session?.batch?.items ?? [];
}

export function emptyPinpointState(settings: PinpointSettings): PinpointState {
  return {
    activeSessionId: null,
    sessions: {},
    settings,
    settingsLoading: true,
    settingsError: null,
    health: null,
    sites: [],
    sitesLoading: false,
    sitesError: null,
    mode: "off",
    subMode: "element",
    imageTool: "region",
    paused: false,
    pinsHidden: false,
    surface: null,
    surfaceKey: null,
    unsupportedPreview: null,
    hover: null,
    drag: null,
    editor: null,
    replyDraft: null,
    pins: {},
    highlightPinId: null,
    highlightRect: null,
    toast: null,
    modeBarPos: null,
    site: null,
    browserSupported: true,
    toolbarFallback: false,
    injectFailed: false,
    surfaceNotice: null,
    replyHighlightTick: 0,
  };
}

export type ReplyAnchor = ReplyTextAnchor;
export type { AnnotationItem, PendingBatch, ScreenshotRef, TweakChange, SiteExtensionRef };
