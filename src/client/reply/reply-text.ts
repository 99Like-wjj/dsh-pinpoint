import type { ReplyTextAnchor } from "../../shared/protocol";

/** All chat DOM selectors used for reply-text selection and relocation live here. */
export const REPLY_TEXT_SELECTORS = {
  flow: "[data-chat-flow]",
  assistantNode: '[data-chat-flow-kind="assistant"], [data-chat-flow-kind="assistant-step"]',
  nodeKeyAttrs: ["data-chat-node-key", "data-chat-anchor-key"] as const,
  blockSelector: "p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th, pre, div",
  highlightClass: "pin-reply-text-highlight",
};

export interface ReplySelectionInfo {
  anchor: ReplyTextAnchor;
  rect: { x: number; y: number; width: number; height: number } | null;
}

function blockOf(node: Node | null, root: HTMLElement): HTMLElement | null {
  let cur: Node | null = node;
  while (cur && cur !== root) {
    if (cur.nodeType === 1) {
      const el = cur as HTMLElement;
      const tag = el.tagName;
      if (/^(P|LI|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|TD|TH|PRE)$/.test(tag)) return el;
    }
    cur = cur.parentNode;
  }
  return null;
}

function assistantNodeOf(node: Node | null): HTMLElement | null {
  let cur: Node | null = node;
  while (cur) {
    if (cur.nodeType === 1) {
      const el = cur as HTMLElement;
      if (el.matches && el.matches(REPLY_TEXT_SELECTORS.assistantNode)) return el;
    }
    cur = cur.parentNode;
  }
  return null;
}

function messageKeyOf(node: HTMLElement): string {
  for (const attr of REPLY_TEXT_SELECTORS.nodeKeyAttrs) {
    const value = node.getAttribute(attr);
    if (value) return value.slice(0, 200);
  }
  return "";
}

/** Read a ReplyTextAnchor from the current browser selection, only when it sits in an assistant reply. */
export function readReplySelection(sessionId: string): ReplySelectionInfo | null {
  let sel: Selection | null = null;
  try { sel = window.getSelection(); } catch { return null; }
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const assistant = assistantNodeOf(range.commonAncestorContainer) ?? assistantNodeOf(sel.anchorNode);
  if (!assistant) return null;
  const messageId = messageKeyOf(assistant);
  if (!messageId) return null;
  const selectedText = sel.toString();
  if (!selectedText || !selectedText.trim()) return null;
  if (selectedText.length > 4000) return null;
  const blocks = Array.from(assistant.querySelectorAll<HTMLElement>(REPLY_TEXT_SELECTORS.blockSelector));
  const block = blockOf(range.commonAncestorContainer, assistant) ?? blockOf(range.startContainer, assistant);
  const blockIndex = block ? Math.max(0, blocks.indexOf(block)) : 0;
  const blockText = block?.textContent || assistant.textContent || "";
  const idx = blockText.indexOf(selectedText);
  let prefix: string | undefined;
  let suffix: string | undefined;
  if (idx >= 0) {
    prefix = blockText.slice(Math.max(0, idx - 120), idx);
    suffix = blockText.slice(idx + selectedText.length, idx + selectedText.length + 120);
  }
  let rect: ReplySelectionInfo["rect"] = null;
  try {
    const r = range.getBoundingClientRect();
    if (r.width > 0 || r.height > 0) rect = { x: r.left, y: r.top, width: r.width, height: r.height };
  } catch { /* noop */ }
  const anchor: ReplyTextAnchor = { sessionId, messageId, blockIndex, selectedText };
  if (prefix) anchor.prefix = prefix;
  if (suffix) anchor.suffix = suffix;
  return { anchor, rect };
}

export function isReplySelectionInAssistant(): boolean {
  try {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
    const range = sel.getRangeAt(0);
    const assistant = assistantNodeOf(range.commonAncestorContainer) ?? assistantNodeOf(sel.anchorNode);
    if (!assistant) return false;
    return !assistant.closest("[data-streaming]");
  } catch { return false; }
}

/** Find the assistant message node that best matches a saved ReplyTextAnchor. */
export function findReplyAnchorElement(anchor: ReplyTextAnchor): { node: HTMLElement | null; block: HTMLElement | null; matchedByText: boolean } {
  if (typeof document === "undefined") return { node: null, block: null, matchedByText: false };
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(REPLY_TEXT_SELECTORS.assistantNode));
  let node: HTMLElement | null = null;
  for (const candidate of nodes) {
    for (const attr of REPLY_TEXT_SELECTORS.nodeKeyAttrs) {
      if (candidate.getAttribute(attr) === anchor.messageId) { node = candidate; break; }
    }
    if (node) break;
  }
  if (!node) {
    // Fallback: first assistant node whose text contains the selected text.
    for (const candidate of nodes) {
      if ((candidate.textContent || "").includes(anchor.selectedText)) { node = candidate; break; }
    }
  }
  if (!node) return { node: null, block: null, matchedByText: false };
  const blocks = Array.from(node.querySelectorAll<HTMLElement>(REPLY_TEXT_SELECTORS.blockSelector));
  let block = blocks[anchor.blockIndex] ?? null;
  if (!block || !(block.textContent || "").includes(anchor.selectedText)) {
    block = blocks.find((b) => (b.textContent || "").includes(anchor.selectedText)) ?? block;
  }
  return { node, block, matchedByText: true };
}

/** Scroll to and briefly highlight the reply text; returns false when it cannot be located. */
export function locateReplyText(anchor: ReplyTextAnchor): boolean {
  const found = findReplyAnchorElement(anchor);
  if (!found.node || !found.block) return false;
  try {
    found.block.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
  } catch { /* older engines */ }
  const block = found.block;
  block.classList.add(REPLY_TEXT_SELECTORS.highlightClass);
  setTimeout(() => { try { block.classList.remove(REPLY_TEXT_SELECTORS.highlightClass); } catch { /* noop */ } }, 1800);
  return true;
}

/** Remove any lingering highlight classes on teardown. */
export function clearReplyHighlights(): void {
  if (typeof document === "undefined") return;
  for (const el of document.querySelectorAll("." + REPLY_TEXT_SELECTORS.highlightClass)) el.classList.remove(REPLY_TEXT_SELECTORS.highlightClass);
}
