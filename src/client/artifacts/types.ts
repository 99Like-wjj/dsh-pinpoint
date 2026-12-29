import type { Rect, SurfaceKind } from "../../shared/protocol";

export type ArtifactKind = "html" | "pdf" | "office" | "excel" | "image";

export interface HtmlPreviewInfo {
  iframe: HTMLIFrameElement;
  mode: "interactive" | "static" | "opaque";
}

export interface ArtifactInfo {
  kind: ArtifactKind;
  container: HTMLElement;
  previewEl: HTMLElement;
  filePath?: string;
  resourceAddress?: string;
  title: string;
  tabId?: string;
  mimeType?: string;
  htmlMode?: "interactive" | "static" | "opaque";
  html?: HtmlPreviewInfo;
  /** Stable HTML in-page view identity from the preview probe (not persisted here). */
  viewKey?: string;
  /** Human-readable page label from the preview (untrusted evidence). */
  viewLabel?: string;
  /** Stable route/URL displayed for the annotated page (blob base normalized). */
  pageUrl?: string;
  /** Probe document generation id for the current preview document. */
  documentId?: string;
  /** Current preview viewport/scroll snapshot for coordinate mapping. */
  viewport?: { width: number; height: number; scrollX: number; scrollY: number };
  /** Current active worksheet name for Excel previews. */
  sheetName?: string;
}

export interface UnsupportedPreview {
  reasonKey: string;
  rect: Rect;
  title: string;
}

export interface ArtifactDiscovery {
  info: ArtifactInfo | null;
  unsupported?: UnsupportedPreview;
}

export interface PdfSelectionData {
  selectedText: string;
  prefix?: string;
  suffix?: string;
  pageNumber: number;
  pageCount: number;
  rects: Rect[];
  containerSelector?: string;
  tooLong?: boolean;
}

export interface ExcelSelectionData {
  sheetName: string;
  range: string;
  address: string;
}

export type ArtifactReadResult<T> = { ok: true; data: T } | { ok: false; errorKey: string };

export function surfaceKindForArtifact(kind: ArtifactKind, target: "element" | "region" | "text" | "cell-range"): SurfaceKind {
  switch (kind) {
    case "html": return target === "element" ? "html-element" : target === "region" ? "html-region" : "html-text";
    case "pdf": return "pdf-text";
    case "office": return "office-text";
    case "excel": return "excel-range";
    case "image": return "image-region";
  }
}
