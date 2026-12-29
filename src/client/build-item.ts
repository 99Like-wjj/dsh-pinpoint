import type {
  AnnotationItem, ArtifactLocator, ScreenshotRef, TweakChange,
} from "../shared/protocol";
import { cleanString } from "../shared/sanitize";
import type { DraftTarget } from "./state";
import { artifactSurfaceKey, browserSurfaceKey, replySurfaceKey, urlWithoutHash } from "./surface";

export interface BuildItemInput {
  draft: DraftTarget;
  sessionId: string;
  /** 0-based position in the pending items array. */
  index: number;
  now: number;
  id: string;
  comment: string;
  tweaks?: TweakChange[];
  screenshot?: ScreenshotRef;
  screenshotError?: string;
  existing?: AnnotationItem;
}

export function buildSurfaceKey(sessionId: string, draft: DraftTarget): string {
  if (draft.surfaceKind === "reply-text" && draft.replyText) {
    return replySurfaceKey(sessionId, draft.replyText.messageId, draft.replyText.blockIndex);
  }
  if (draft.artifact) {
    return artifactSurfaceKey(sessionId, draft.artifact.resourceAddress, draft.artifact.filePath, draft.artifact.kind, draft.artifact.viewKey);
  }
  return browserSurfaceKey(sessionId, draft.pageUrl || "", draft.documentId || "");
}

/** Convert an editor draft into the shared AnnotationItem protocol shape. */
export function buildAnnotationItem(input: BuildItemInput): AnnotationItem {
  const { draft, sessionId, now } = input;
  const surfaceKey = input.existing?.surfaceKey ?? buildSurfaceKey(sessionId, draft);
  const item: AnnotationItem = {
    id: input.existing?.id ?? input.id,
    seq: input.index + 1,
    surfaceKind: draft.surfaceKind,
    surfaceKey,
    kind: draft.targetKind,
    comment: cleanString(input.comment, 4000),
    createdAt: input.existing?.createdAt ?? now,
    updatedAt: now,
    anchorState: "ok",
  };
  if (draft.pageUrl) item.pageUrl = draft.pageUrl;
  if (draft.pageTitle) item.pageTitle = draft.pageTitle;
  if (draft.documentId) item.documentId = draft.documentId;
  if (draft.theme) item.theme = draft.theme;
  if (typeof draft.dpr === "number") item.dpr = draft.dpr;
  if (draft.viewport) item.viewport = draft.viewport;
  if (draft.target) item.target = draft.target;
  if (draft.areaRect) item.areaRect = draft.areaRect;
  if (draft.includedElements && draft.includedElements.length > 0) item.includedElements = draft.includedElements;
  if (draft.selectedText) item.selectedText = draft.selectedText;
  if (draft.textAnchor) item.textAnchor = draft.textAnchor;
  if (draft.artifact) {
    const artifact: ArtifactLocator = { ...draft.artifact };
    if (draft.strokes && draft.strokes.length > 0 && artifact.kind === "image") artifact.strokes = draft.strokes;
    item.artifact = artifact;
  }
  if (draft.replyText) item.replyText = draft.replyText;
  if (draft.siteExtension) {
    item.siteExtension = {
      siteOrigin: draft.siteExtension.siteOrigin,
      extensionId: draft.siteExtension.extensionId,
      ...(draft.siteExtension.label ? { label: draft.siteExtension.label } : {}),
      ...(draft.siteExtension.objectId ? { objectId: draft.siteExtension.objectId } : {}),
      ...(draft.siteExtension.modeId ? { modeId: draft.siteExtension.modeId } : {}),
    };
  }
  const tweaks = input.tweaks ?? [];
  if (tweaks.length > 0) item.tweaks = tweaks;
  if (input.existing?.screenshot && !input.screenshot) item.screenshot = input.existing.screenshot;
  if (input.screenshot) item.screenshot = input.screenshot;
  if (input.screenshotError) item.screenshotError = cleanString(input.screenshotError, 240);
  else if (input.existing?.screenshotError && !input.screenshot) item.screenshotError = input.existing.screenshotError;
  return item;
}

export function draftPreviewText(draft: DraftTarget): string {
  if (draft.selectedText) return draft.selectedText.slice(0, 120);
  if (draft.target) return (draft.target.ariaName || draft.target.text || draft.target.selector).slice(0, 120);
  if (draft.replyText) return draft.replyText.selectedText.slice(0, 120);
  return draft.label;
}

export function browserUrlMatches(itemUrl: string | undefined, currentUrl: string): boolean {
  return urlWithoutHash(itemUrl) === urlWithoutHash(currentUrl);
}
