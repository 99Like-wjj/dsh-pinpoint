export interface ReplyReference {
  number: number;
  start: number;
  end: number;
  line: number;
  raw: string;
}

/**
 * Parse plain-text reply references at the start of a line.
 * Only the literal prose is inspected; HTML/script content is never executed.
 */
export function parseReplyAnnotations(text: string, validNumbers?: ReadonlySet<number>): ReplyReference[] {
  if (typeof text !== "string" || !text) return [];
  const refs: ReplyReference[] = [];
  const lineRe = /(^|\r?\n)([ \t]*(?:>[ \t]?)?(?:[-*+][ \t]+)?)((?:批注|Annotation)[ \t]*([0-9]{1,4})[ \t]*[:：])/gi;
  let match: RegExpExecArray | null;
  let line = 1;
  let cursor = 0;
  const countLines = (from: number, to: number) => { for (let i = from; i < to; i++) if (text.charCodeAt(i) === 10) line++; };
  while ((match = lineRe.exec(text)) !== null) {
    const fullStart = match.index + (match[1] ?? "").length;
    const raw = match[3] ?? "";
    const prefix = match[2] ?? "";
    const number = Number(match[4] ?? "0");
    countLines(cursor, fullStart);
    cursor = fullStart;
    if (!Number.isSafeInteger(number) || number < 1) continue;
    if (validNumbers && !validNumbers.has(number)) continue;
    refs.push({ number, start: fullStart + prefix.length, end: fullStart + prefix.length + raw.length, line, raw });
  }
  return refs;
}

export function hasValidReplyReference(text: string, validNumbers: ReadonlySet<number>): boolean {
  return parseReplyAnnotations(text, validNumbers).length > 0;
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"\']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] as string));
}
