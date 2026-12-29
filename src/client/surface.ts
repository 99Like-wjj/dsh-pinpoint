import type { AnnotationItem, Rect } from "../shared/protocol";
import type { Surface } from "./state";

export function urlWithoutHash(url: string | undefined): string {
  if (!url) return "";
  const idx = url.indexOf("#");
  return idx >= 0 ? url.slice(0, idx) : url;
}

export function originOfUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.origin;
  } catch { return null; }
}

export function browserSurfaceKey(sessionId: string, url: string, documentId: string): string {
  return sessionId + ":browser:" + urlWithoutHash(url) + ":" + documentId;
}

export function artifactSurfaceKey(sessionId: string, resourceAddress?: string, filePath?: string, fallback = "preview", viewKey?: string): string {
  const base = resourceAddress || filePath || fallback;
  return sessionId + ":artifact:" + base + (viewKey ? "#" + encodeURIComponent(viewKey) : "");
}

export function replySurfaceKey(sessionId: string, messageId: string, blockIndex: number): string {
  return sessionId + ":reply:" + messageId + ":" + blockIndex;
}

export function isReplyItem(item: AnnotationItem): boolean {
  return item.surfaceKind === "reply-text";
}

export function isBrowserItem(item: AnnotationItem): boolean {
  return item.surfaceKind === "browser-element" || item.surfaceKind === "browser-region" || item.surfaceKind === "browser-text";
}

export function isArtifactItem(item: AnnotationItem): boolean {
  return Boolean(item.artifact) && (item.surfaceKind === "html-element" || item.surfaceKind === "html-region" || item.surfaceKind === "html-text"
    || item.surfaceKind === "pdf-text" || item.surfaceKind === "office-text" || item.surfaceKind === "excel-range" || item.surfaceKind === "image-region");
}

/** Does this item belong to the current browser page (same session, URL and document)? */
export function browserAnchorState(item: AnnotationItem, sessionId: string | null, url: string, documentId: string): "ok" | "page-changed" | "detached" {
  if (!sessionId || !isBrowserItem(item)) return "detached";
  const prefix = sessionId + ":browser:";
  if (!item.surfaceKey.startsWith(prefix)) return "detached";
  const savedUrl = urlWithoutHash(item.pageUrl);
  const currentUrl = urlWithoutHash(url);
  if (!savedUrl || savedUrl !== currentUrl) return "page-changed";
  if (item.documentId && documentId && item.documentId !== documentId) return "page-changed";
  return "ok";
}

/** Does the item belong to the same session + artifact file/resource (ignoring in-page view)? */
export function artifactFileMatches(item: AnnotationItem, sessionId: string | null, resourceAddress?: string, filePath?: string): boolean {
  if (!sessionId || !isArtifactItem(item) || !item.artifact) return false;
  if (!item.surfaceKey.startsWith(sessionId + ":artifact:")) return false;
  const itemRes = item.artifact.resourceAddress;
  const itemPath = item.artifact.filePath;
  if (itemRes && resourceAddress && itemRes === resourceAddress) return true;
  if (itemPath && filePath && itemPath === filePath) return true;
  return false;
}

/** Does this item belong to the current artifact preview (same session + file + page view)? */
export function artifactAnchorState(item: AnnotationItem, sessionId: string | null, resourceAddress?: string, filePath?: string, viewKey?: string): "ok" | "page-changed" {
  if (!artifactFileMatches(item, sessionId, resourceAddress, filePath)) return "page-changed";
  if (item.artifact?.kind === "html") {
    // HTML artifacts are bound to a concrete in-page view. Legacy items without a view key are
    // intentionally not projected onto any page.
    if (!item.artifact.viewKey || !viewKey || item.artifact.viewKey !== viewKey) return "page-changed";
  }
  return "ok";
}

export function itemsOnSurface(items: AnnotationItem[], sessionId: string | null, surface: Surface | null): AnnotationItem[] {
  if (!sessionId || !surface) return [];
  if (surface.kind === "browser") {
    if (!surface.page) return [];
    const page = surface.page;
    // Same session + same URL: documentId may differ after a reload; the probe re-resolves selectors
    // and marks truly missing anchors as detached/page-changed.
    return items.filter((item) => {
      if (!isBrowserItem(item) || !item.surfaceKey.startsWith(sessionId + ":browser:")) return false;
      return urlWithoutHash(item.pageUrl) === urlWithoutHash(page.url);
    });
  }
  return items.filter((item) => {
    if (item.surfaceKind.startsWith("browser-")) return false;
    const info = surface.info;
    if (info.kind === "html") {
      if (item.artifact?.kind !== "html") return false;
    } else if (info.kind === "pdf" || info.kind === "office") {
      if (item.artifact?.kind !== info.kind && item.artifact?.kind !== "pdf" && item.artifact?.kind !== "office") return false;
    } else if (info.kind === "excel") {
      if (item.artifact?.kind !== "excel") return false;
    } else if (info.kind === "image") {
      if (item.artifact?.kind !== "image") return false;
    }
    if (artifactAnchorState(item, sessionId, info.resourceAddress, info.filePath, info.viewKey) === "page-changed") return false;
    if (info.kind === "excel") {
      if (!info.sheetName || !item.artifact?.sheetName) return false;
      return item.artifact.sheetName === info.sheetName;
    }
    return true;
  });
}

export function itemTargetSummary(item: AnnotationItem, t: (key: string, params?: Record<string, unknown>) => string): string {
  if (item.kind === "reply-text" && item.replyText) return item.replyText.selectedText.slice(0, 80);
  if (item.artifact?.kind === "excel" && item.artifact.range) {
    return (item.artifact.sheetName ? item.artifact.sheetName + "!" : "") + item.artifact.range;
  }
  if (item.artifact?.kind === "image" && item.artifact.imageRect) {
    const r: Rect = item.artifact.imageRect;
    return t("editor.regionSize", { w: Math.round(r.width), h: Math.round(r.height) });
  }
  if (item.artifact?.kind === "pdf" || item.artifact?.kind === "office") {
    const page = item.artifact.pageNumber ? t("artifacts.page", { n: item.artifact.pageNumber }) : "";
    const title = item.artifact.filePath ? (item.artifact.filePath.split(/[\\/]/).pop() || "") : (item.artifact.resourceAddress || "");
    return [title, page].filter(Boolean).join(" · ");
  }
  if (item.kind === "region" && item.areaRect) {
    return t("editor.regionSize", { w: Math.round(item.areaRect.width), h: Math.round(item.areaRect.height) });
  }
  if (item.selectedText) return item.selectedText.slice(0, 80);
  if (item.target) {
    const name = item.target.ariaName || item.target.text || "";
    return name ? name.slice(0, 80) : item.target.selector || item.target.tag;
  }
  return item.pageTitle || item.pageUrl || "";
}

export function itemKindLabel(item: AnnotationItem, t: (key: string, params?: Record<string, unknown>) => string): string {
  switch (item.kind) {
    case "element": return t("chat.kindElement");
    case "region": return t("chat.kindRegion");
    case "text": return t("chat.kindText");
    case "cell-range": return t("chat.kindCellRange");
    case "reply-text": return t("chat.kindReplyText");
    default: return "";
  }
}

export function itemGroupKey(item: AnnotationItem, sessionId: string | null): string {
  if (isReplyItem(item)) return "reply:" + (item.replyText?.messageId ?? "");
  if (item.artifact) {
    const id = item.artifact.resourceAddress || item.artifact.filePath || item.artifact.kind;
    const scope = item.artifact.kind === "html"
      ? (item.artifact.viewKey || "legacy")
      : item.artifact.kind === "excel"
        ? (item.artifact.sheetName || "")
        : item.artifact.kind === "pdf" || item.artifact.kind === "office"
          ? String(item.artifact.pageNumber || "")
          : "";
    return "artifact:" + id + (scope ? ":" + scope : "");
  }
  return "browser:" + urlWithoutHash(item.pageUrl || "") + ":" + (item.documentId || "");
}

export interface ItemGroup {
  key: string;
  kind: "browser" | "artifact" | "reply";
  label: string;
  items: AnnotationItem[];
}

export function groupItems(items: AnnotationItem[], sessionId: string | null, t: (key: string, params?: Record<string, unknown>) => string): ItemGroup[] {
  const groups = new Map<string, ItemGroup>();
  for (const item of items) {
    const key = itemGroupKey(item, sessionId);
    let group = groups.get(key);
    if (!group) {
      let kind: ItemGroup["kind"] = "browser";
      let label = "";
      if (isReplyItem(item)) {
        kind = "reply";
        label = t("attachment.groupReply");
      } else if (item.artifact) {
        kind = "artifact";
        const name = item.artifact.filePath ? (item.artifact.filePath.split(/[\\/]/).pop() || "") : (item.artifact.resourceAddress || t("attachment.groupArtifact"));
        let scope = "";
        if (item.artifact.kind === "html") scope = item.artifact.viewLabel || "";
        else if (item.artifact.kind === "excel") scope = item.artifact.sheetName || "";
        else if ((item.artifact.kind === "pdf" || item.artifact.kind === "office") && item.artifact.pageNumber) scope = t("artifacts.page", { n: item.artifact.pageNumber });
        label = scope ? name + " · " + scope : name;
      } else {
        label = item.pageTitle || item.pageUrl || t("attachment.groupBrowser");
      }
      group = { key, kind, label, items: [] };
      groups.set(key, group);
    }
    group.items.push(item);
  }
  return Array.from(groups.values());
}

/** Short, Codex-style type chip (DOM tag for elements, semantic code for other targets). */
export function itemTypeChip(item: { kind: string; target?: { tag?: string }; artifact?: { kind?: string; filePath?: string }; surfaceKind?: string }): string {
  if (item.kind === "element") return (item.target?.tag || "element").toLowerCase();
  if (item.kind === "region") return item.surfaceKind === "image-region" || item.artifact?.kind === "image" ? "image" : "region";
  if (item.kind === "text") {
    const artifactKind = item.artifact?.kind;
    if (artifactKind === "pdf" || artifactKind === "office") {
      const clean = (item.artifact?.filePath || "").split(/[\\/]/).pop() || "";
      const ext = clean.includes(".") ? clean.split(".").pop()!.toLowerCase() : "";
      return ext || artifactKind;
    }
    return "text";
  }
  if (item.kind === "cell-range") return "range";
  if (item.kind === "reply-text") return "reply";
  return item.kind;
}

export function draftTypeChip(draft: { targetKind: string; target?: { tag?: string }; artifact?: { kind?: string; filePath?: string }; surfaceKind?: string }): string {
  return itemTypeChip({ kind: draft.targetKind, target: draft.target, artifact: draft.artifact, surfaceKind: draft.surfaceKind });
}
