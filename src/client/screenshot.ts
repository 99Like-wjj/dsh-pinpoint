import type { ScreenshotRef } from "../shared/protocol";
import type { Rect } from "../shared/protocol";
import type { BrowserWebview } from "./browser/webview-adapter";

export const SCREENSHOT_MAX_EDGE = 1600;
export const SCREENSHOT_MAX_BYTES = 2 * 1024 * 1024;

export interface CompressedScreenshot {
  dataUrl: string;
  mediaType: "image/jpeg" | "image/png";
  width: number;
  height: number;
  bytes: number;
}

export function dataUrlBytes(dataUrl: string): number {
  const idx = dataUrl.indexOf(",");
  if (idx < 0) return 0;
  const b64 = dataUrl.slice(idx + 1);
  const padding = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  return Math.max(0, Math.floor(b64.length * 3 / 4) - padding);
}

export function fitWithin(width: number, height: number, maxEdge: number): { width: number; height: number } {
  if (!(width > 0) || !(height > 0)) return { width: 1, height: 1 };
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image-decode-failed"));
    img.src = dataUrl;
  });
}

/**
 * Compress a captured NativeImage data URL: scale so the longest edge is at most 1600 px,
 * try JPEG 0.8 then lower qualities/scales until the byte budget (2 MB) is met.
 */
export async function compressScreenshot(dataUrl: string | null | undefined, maxEdge = SCREENSHOT_MAX_EDGE, maxBytes = SCREENSHOT_MAX_BYTES): Promise<CompressedScreenshot | null> {
  if (!dataUrl || !dataUrl.startsWith("data:image/")) return null;
  let img: HTMLImageElement;
  try { img = await loadImage(dataUrl); } catch { return null; }
  const base = fitWithin(img.naturalWidth || img.width, img.naturalHeight || img.height, maxEdge);
  const attempts: Array<{ scale: number; quality: number; type: "image/jpeg" | "image/png" }> = [
    { scale: 1, quality: 0.8, type: "image/jpeg" },
    { scale: 1, quality: 0.65, type: "image/jpeg" },
    { scale: 0.75, quality: 0.7, type: "image/jpeg" },
    { scale: 0.5, quality: 0.65, type: "image/jpeg" },
    { scale: 0.35, quality: 0.6, type: "image/jpeg" },
  ];
  for (const attempt of attempts) {
    const width = Math.max(1, Math.round(base.width * attempt.scale));
    const height = Math.max(1, Math.round(base.height * attempt.scale));
    let out: string;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      ctx.drawImage(img, 0, 0, width, height);
      out = canvas.toDataURL(attempt.type, attempt.quality);
    } catch { continue; }
    if (!out.startsWith("data:image/")) continue;
    const bytes = dataUrlBytes(out);
    if (bytes > 0 && bytes <= maxBytes) {
      return { dataUrl: out, mediaType: attempt.type, width, height, bytes };
    }
  }
  return null;
}

/** Capture + compress + upload. Returns {screenshot} or {error} without throwing. */
export async function captureAndUploadScreenshot(
  browser: BrowserWebview | null,
  cropRect: Rect | null,
  upload: (body: { dataUrl: string; width?: number; height?: number; suggestedName?: string }) => Promise<ScreenshotRef>,
): Promise<{ screenshot?: ScreenshotRef; error?: string }> {
  if (!browser || !browser.connected || !cropRect) return { error: "no-capture-api" };
  const raw = await browser.capture(cropRect);
  if (!raw) return { error: "capture-failed" };
  const compressed = await compressScreenshot(raw);
  if (!compressed) return { error: "compress-failed" };
  try {
    const screenshot = await upload({
      dataUrl: compressed.dataUrl,
      width: compressed.width,
      height: compressed.height,
      suggestedName: "pinpoint-shot." + (compressed.mediaType === "image/png" ? "png" : "jpg"),
    });
    return { screenshot };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "upload-failed" };
  }
}
