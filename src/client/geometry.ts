import type { Rect } from "../shared/protocol";

export interface Point { x: number; y: number }
export interface Size { width: number; height: number }
export interface ScreenBounds { x: number; y: number; width: number; height: number }

export const DRAG_THRESHOLD_PX = 6;
export const SCREENSHOT_PADDING_PX = 16;

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function rectFromPoints(a: Point, b: Point): Rect {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  const width = Math.max(1, Math.abs(a.x - b.x));
  const height = Math.max(1, Math.abs(a.y - b.y));
  return { x, y, width, height };
}

export function isDragDistance(a: Point, b: Point, threshold = DRAG_THRESHOLD_PX): boolean {
  return Math.hypot(a.x - b.x, a.y - b.y) > threshold;
}

export function rectsEqual(a: Rect | null | undefined, b: Rect | null | undefined): boolean {
  if (!a || !b) return !a && !b;
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

export function rectsIntersect(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function intersectRect(a: Rect, b: Rect): Rect | null {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.width, b.x + b.width);
  const y2 = Math.min(a.y + a.height, b.y + b.height);
  if (x2 <= x1 || y2 <= y1) return null;
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

export function expandRect(rect: Rect, padding: number): Rect {
  return {
    x: rect.x - padding,
    y: rect.y - padding,
    width: rect.width + padding * 2,
    height: rect.height + padding * 2,
  };
}

export function offsetRect(rect: Rect, dx: number, dy: number): Rect {
  return { x: rect.x + dx, y: rect.y + dy, width: rect.width, height: rect.height };
}

export function rectCenter(rect: Rect): Point {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

/**
 * Screenshot crop in page CSS px (viewport coordinates, matching webview.capturePage's rect):
 * expand the target by 16 CSS px and clamp to the viewport.
 */
export function cropScreenshotRect(target: Rect, viewport: Size, padding = SCREENSHOT_PADDING_PX): Rect | null {
  if (!(viewport.width > 0) || !(viewport.height > 0)) return null;
  const viewportRect: Rect = { x: 0, y: 0, width: viewport.width, height: viewport.height };
  const clamped = intersectRect(expandRect(target, padding), viewportRect);
  if (!clamped || clamped.width < 1 || clamped.height < 1) return null;
  return {
    x: Math.max(0, Math.floor(clamped.x)),
    y: Math.max(0, Math.floor(clamped.y)),
    width: Math.max(1, Math.min(Math.round(viewport.width) - Math.floor(clamped.x), Math.ceil(clamped.width))),
    height: Math.max(1, Math.min(Math.round(viewport.height) - Math.floor(clamped.y), Math.ceil(clamped.height))),
  };
}

export function clampFloatingPosition(
  pos: Point,
  size: Size,
  viewport: Size,
  margin = 8,
): Point {
  const maxX = Math.max(margin, viewport.width - size.width - margin);
  const maxY = Math.max(margin, viewport.height - size.height - margin);
  return {
    x: clampNumber(pos.x, margin, maxX),
    y: clampNumber(pos.y, margin, maxY),
  };
}

/** Position the artifact annotation entry at the bottom-right of the visible preview area. */
export function placeArtifactEntry(
  visibleFrame: Rect,
  viewport: Size,
  margin = 12,
  edge = 8,
): { right: number; bottom: number } {
  const clamped = intersectRect(visibleFrame, { x: 0, y: 0, width: viewport.width, height: viewport.height }) ?? visibleFrame;
  const right = viewport.width - (clamped.x + clamped.width) + margin;
  const bottom = viewport.height - (clamped.y + clamped.height) + margin;
  return {
    right: Math.round(clampNumber(right, edge, Math.max(edge, viewport.width - edge))),
    bottom: Math.round(clampNumber(bottom, edge, Math.max(edge, viewport.height - edge))),
  };
}

/**
 * Anchored editor placement: prefer below/right of the target, flip above/left when it
 * would leave the viewport, and finally clamp inside the viewport margin.
 */
export function placeAnchoredCard(
  target: Rect,
  card: Size,
  viewport: Size,
  gap = 10,
  margin = 10,
): Point {
  let x: number;
  let y: number;
  const fitsRight = target.x + target.width + gap + card.width <= viewport.width - margin;
  if (fitsRight) {
    x = target.x + target.width + gap;
    y = target.y;
  } else {
    const fitsLeft = target.x - gap - card.width >= margin;
    if (fitsLeft) {
      x = target.x - gap - card.width;
      y = target.y;
    } else {
      x = target.x;
      const below = target.y + target.height + gap;
      const fitsBelow = below + card.height <= viewport.height - margin;
      const fitsAbove = target.y - gap - card.height >= margin;
      if (fitsBelow) y = below;
      else if (fitsAbove) y = target.y - gap - card.height;
      else y = viewport.height - margin - card.height;
    }
  }
  return clampFloatingPosition({ x, y }, card, viewport, margin);
}

/** Map an image-natural-pixel rect back to display CSS px inside imageBox (for markers/highlights). */
/** Rendered image content box inside the <img> element, honoring object-fit/object-position. */
export function imageContentRect(
  imageBox: Rect,
  naturalWidth: number,
  naturalHeight: number,
  fit = "fill",
  positionX = 0.5,
  positionY = 0.5,
): Rect {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) return { ...imageBox };
  const mode = fit === "contain" || fit === "cover" || fit === "none" || fit === "scale-down" ? fit : "fill";
  if (mode === "fill") return { ...imageBox };
  let sx = imageBox.width / naturalWidth;
  let sy = imageBox.height / naturalHeight;
  if (mode === "contain") { const s = Math.min(sx, sy); sx = s; sy = s; }
  else if (mode === "scale-down") { const s = Math.min(1, Math.min(sx, sy)); sx = s; sy = s; }
  else if (mode === "cover") { const s = Math.max(sx, sy); sx = s; sy = s; }
  else if (mode === "none") { sx = 1; sy = 1; }
  const width = naturalWidth * sx;
  const height = naturalHeight * sy;
  return {
    x: imageBox.x + (imageBox.width - width) * positionX,
    y: imageBox.y + (imageBox.height - height) * positionY,
    width,
    height,
  };
}

/** Parse computed object-position into 0..1 fractions along each axis. */
export function parseObjectPosition(raw: string, box: { width: number; height: number }): { x: number; y: number } {
  const tokens = String(raw || "50% 50%").trim().split(/\s+/);
  const factor = (token: string, size: number): number => {
    const t = token.toLowerCase();
    if (t === "left" || t === "top") return 0;
    if (t === "right" || t === "bottom") return 1;
    if (t === "center") return 0.5;
    const pct = /^(-?\d+(?:\.\d+)?)%$/.exec(t);
    if (pct) return Math.max(0, Math.min(1, Number(pct[1]) / 100));
    const px = /^(-?\d+(?:\.\d+)?)px$/.exec(t);
    if (px && size > 0) return Math.max(0, Math.min(1, Number(px[1]) / size));
    return 0.5;
  };
  const x = factor(tokens[0] || "50%", box.width);
  const y = factor(tokens[1] || tokens[0] || "50%", box.height);
  return { x, y };
}

export function imageDisplayRect(imageRect: Rect, imageBox: Rect, naturalWidth: number, naturalHeight: number): Rect | null {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) return null;
  const sx = imageBox.width / naturalWidth;
  const sy = imageBox.height / naturalHeight;
  return {
    x: imageBox.x + imageRect.x * sx,
    y: imageBox.y + imageRect.y * sy,
    width: Math.max(1, imageRect.width * sx),
    height: Math.max(1, imageRect.height * sy),
  };
}

/** Offset from page (webview viewport) coordinates to host viewport coordinates. */
export function pageToHost(rect: Rect, surface: ScreenBounds): Rect {
  return { x: rect.x + surface.x, y: rect.y + surface.y, width: rect.width, height: rect.height };
}

export function hostToPage(x: number, y: number, surface: ScreenBounds): Point {
  return { x: x - surface.x, y: y - surface.y };
}

export function rectIsVisibleInViewport(rect: Rect, viewport: Size): boolean {
  return rectsIntersect(rect, { x: 0, y: 0, width: viewport.width, height: viewport.height });
}

export function formatRectSize(rect: Rect): string {
  return Math.round(rect.width) + " × " + Math.round(rect.height);
}
