import { parseReplyAnnotations } from "../../shared/reply";

export type ChipSegment =
  | { type: "text"; text: string }
  | { type: "chip"; seq: number; raw: string };

/**
 * Split plain text into text and clickable chip segments. Only literal prose is parsed;
 * HTML/script is never interpreted. Chips are produced only for valid seqs when supplied.
 */
export function segmentReplyChips(text: string, validSeqs?: ReadonlySet<number> | readonly number[]): ChipSegment[] {
  if (typeof text !== "string" || text.length === 0) return [];
  const valid = validSeqs === undefined ? undefined : validSeqs instanceof Set ? validSeqs : new Set(validSeqs as readonly number[]);
  const refs = parseReplyAnnotations(text, valid);
  if (refs.length === 0) return [{ type: "text", text }];
  const segments: ChipSegment[] = [];
  let cursor = 0;
  for (const ref of refs) {
    if (ref.start < cursor || ref.end > text.length) continue;
    if (ref.start > cursor) segments.push({ type: "text", text: text.slice(cursor, ref.start) });
    segments.push({ type: "chip", seq: ref.number, raw: text.slice(ref.start, ref.end) });
    cursor = ref.end;
  }
  if (cursor < text.length) segments.push({ type: "text", text: text.slice(cursor) });
  return segments;
}

/** True when a plain text node should be enhanced at all (cheap pre-check). */
export function mayContainReplyChip(text: string): boolean {
  return /(?:批注|Annotation)[ \t]*[0-9]{1,4}[ \t]*[:：]/.test(text);
}

export function chipAriaLabel(seq: number, label: string): string {
  return label + " " + seq;
}
