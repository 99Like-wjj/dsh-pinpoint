import { PinpointValidationError } from "./sanitize.ts";
import type { Rect } from "./protocol.ts";

export function columnToNumber(column: string): number {
  if (!/^[A-Za-z]{1,3}$/.test(column)) return 0;
  let n = 0;
  for (const ch of column.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n;
}

export function numberToColumn(value: number): string {
  if (!Number.isInteger(value) || value < 1) return "";
  let n = value; let out = "";
  while (n > 0) { const rem = (n - 1) % 26; out = String.fromCharCode(65 + rem) + out; n = Math.floor((n - 1) / 26); }
  return out;
}

export interface CellAddress { row: number; column: number }

export function parseCellAddress(address: string): CellAddress | null {
  const m = /^\$?([A-Za-z]{1,3})\$?([1-9][0-9]{0,6})$/.exec(address.trim());
  if (!m) return null;
  const column = columnToNumber(m[1]!); const row = Number(m[2]);
  if (column < 1 || row < 1) return null;
  return { row, column };
}

export function formatCellAddress(cell: CellAddress): string {
  return `${numberToColumn(cell.column)}${cell.row}`;
}

/** Normalize an A1 range, including whole-row/whole-column ranges, into canonical form. */
export function normalizeExcelRange(raw: string): string {
  const input = raw.trim();
  if (!input) throw new PinpointValidationError("invalid-range", "range is empty");
  const parts = input.split(":");
  if (parts.length > 2) throw new PinpointValidationError("invalid-range", "invalid range");
  let start = parts[0]!.trim(); let end = (parts[1] ?? parts[0]!).trim();
  const colRange = /^\$?([A-Za-z]{1,3}):\$?([A-Za-z]{1,3})$/.exec(input);
  if (colRange) {
    let a = columnToNumber(colRange[1]!); let b = columnToNumber(colRange[2]!);
    if (a < 1 || b < 1) throw new PinpointValidationError("invalid-range", "invalid column range");
    const lo = Math.min(a, b); const hi = Math.max(a, b);
    return `${numberToColumn(lo)}:${numberToColumn(hi)}`;
  }
  const rowRange = /^\$?([1-9][0-9]{0,6}):\$?([1-9][0-9]{0,6})$/.exec(input);
  if (rowRange) {
    let a = Number(rowRange[1]); let b = Number(rowRange[2]);
    const lo = Math.min(a, b); const hi = Math.max(a, b);
    if (lo < 1 || hi > 1048576) throw new PinpointValidationError("invalid-range", "row out of bounds");
    return `${lo}:${hi}`;
  }
  const a = parseCellAddress(start); const b = parseCellAddress(end);
  if (!a || !b) throw new PinpointValidationError("invalid-range", "invalid A1 range");
  const c1 = Math.min(a.column, b.column); const c2 = Math.max(a.column, b.column);
  const r1 = Math.min(a.row, b.row); const r2 = Math.max(a.row, b.row);
  const first = formatCellAddress({ row: r1, column: c1 });
  const last = formatCellAddress({ row: r2, column: c2 });
  return first === last ? first : `${first}:${last}`;
}

export function validateSheetName(raw: string): string {
  const name = raw.trim();
  if (!name || name.length > 200 || /[\[\]:*?/\\]/.test(name)) throw new PinpointValidationError("invalid-sheet", "invalid worksheet name");
  return name;
}

/** Build a normalized sheet-qualified Excel range. A range may already include a quoted or unquoted sheet. */
export function normalizeSheetRange(sheetName: string, range: string): string {
  const sheet = validateSheetName(sheetName.replace(/^\'|\'$/g, "").replace(/\'\'/g, "\'"));
  const normalized = normalizeExcelRange(range);
  const quote = (value: string) => `\'${value.replace(/\'/g, "\'\'") }\'`;
  const simple = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(sheet) && !/^[A-Za-z]{1,3}[0-9]+$/.test(sheet);
  return `${simple ? sheet : quote(sheet)}!${normalized}`;
}

export function splitSheetRange(address: string): { sheetName: string; range: string } | null {
  const idx = address.lastIndexOf("!");
  if (idx <= 0) return null;
  let sheet = address.slice(0, idx);
  if (sheet.startsWith("'") && sheet.endsWith("'")) sheet = sheet.slice(1, -1).replace(/\'\'/g, "\'");
  return { sheetName: sheet, range: address.slice(idx + 1) };
}

export function screenRectToImageRect(displayRect: Rect, imageBox: Rect, naturalWidth: number, naturalHeight: number): Rect {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) {
    throw new PinpointValidationError("invalid-image-rect", "image dimensions are invalid");
  }
  const left = Math.max(displayRect.x, imageBox.x);
  const top = Math.max(displayRect.y, imageBox.y);
  const right = Math.min(displayRect.x + displayRect.width, imageBox.x + imageBox.width);
  const bottom = Math.min(displayRect.y + displayRect.height, imageBox.y + imageBox.height);
  const sx = naturalWidth / imageBox.width; const sy = naturalHeight / imageBox.height;
  if (right <= left || bottom <= top) throw new PinpointValidationError("invalid-image-rect", "selection is outside the image");
  return {
    x: Math.round((left - imageBox.x) * sx),
    y: Math.round((top - imageBox.y) * sy),
    width: Math.max(1, Math.round((right - left) * sx)),
    height: Math.max(1, Math.round((bottom - top) * sy)),
  };
}

export function replaceImageRect(base: Rect, next: Rect, naturalWidth: number, naturalHeight: number): Rect {
  const x = Math.max(0, Math.min(naturalWidth - 1, Math.round(next.x)));
  const y = Math.max(0, Math.min(naturalHeight - 1, Math.round(next.y)));
  const width = Math.max(1, Math.min(naturalWidth - x, Math.round(next.width)));
  const height = Math.max(1, Math.min(naturalHeight - y, Math.round(next.height)));
  return { x, y, width, height };
}
