import { segmentReplyChips, mayContainReplyChip, chipAriaLabel } from "./chip-pure";
import type { Translate } from "../types";

/** All chat DOM selectors used by the reply-chip enhancer live here. */
export const CHIP_SELECTORS = {
  flow: "[data-chat-flow]",
  assistantNode: '[data-chat-flow-kind="assistant"], [data-chat-flow-kind="assistant-step"]',
  streaming: "[data-streaming]",
  skipAncestors: "pre, code, a, button, textarea, input, script, style, [data-pinpoint-ui], [data-pinpoint-chat-card]",
  chip: ".pin-reply-chip",
};

/**
 * Centralized, isolated pure-text DOM enhancer. Wraps only finalized assistant reply
 * text nodes whose lines start with 批注 N： / Annotation N: into real buttons.
 * Never uses innerHTML, never executes page/model HTML, and cleans up all nodes/listeners.
 */
export class ReplyChipEnhancer {
  private root: HTMLElement | null = null;
  private observer: MutationObserver | null = null;
  private scheduled = false;
  private raf = 0;
  private getValidSeqs: () => readonly number[];
  private t: Translate;
  private onClick: (event: MouseEvent) => void;
  private onRefreshRequested: () => void;
  private disposed = false;

  constructor(options: {
    getValidSeqs: () => readonly number[];
    t: Translate;
    onLocate: (seq: number) => void;
  }) {
    this.getValidSeqs = options.getValidSeqs;
    this.t = options.t;
    this.onLocate = options.onLocate;
    this.onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const chip = target?.closest?.(".pin-reply-chip") as HTMLElement | null;
      if (!chip || !chip.hasAttribute("data-pinpoint-chip-seq")) return;
      const seq = Number(chip.getAttribute("data-pinpoint-chip-seq"));
      if (!Number.isFinite(seq) || seq < 1) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        window.dispatchEvent(new CustomEvent("pinpoint:locate", { detail: { seq } }));
      } catch {
        this.onLocate(seq);
      }
    };
    this.onRefreshRequested = () => this.scanSoon();
  }

  private onLocate: (seq: number) => void;

  start(): void {
    if (typeof document === "undefined" || this.disposed) return;
    document.addEventListener("click", this.onClick, true);
    if (typeof MutationObserver !== "undefined") {
      this.observer = new MutationObserver((mutations) => {
        // Ignore token-by-token streaming updates until the message settles.
        for (const mutation of mutations) {
          const target = mutation.target;
          const el = target.nodeType === 1 ? target as Element : target.parentElement;
          if (mutation.type === "attributes") { this.scanSoon(); break; }
          if (el && !el.closest(CHIP_SELECTORS.streaming)) { this.scanSoon(); break; }
        }
      });
      // Observe the document body so a chat flow that mounts later is picked up.
      const target = document.body ?? document.documentElement;
      if (target) this.observer.observe(target, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-streaming"] });
    }
    this.scan();
  }

  stop(): void {
    this.disposed = true;
    if (typeof document !== "undefined") document.removeEventListener("click", this.onClick, true);
    this.observer?.disconnect();
    this.observer = null;
    if (this.raf) { try { cancelAnimationFrame(this.raf); } catch { /* noop */ } this.raf = 0; }
    this.unwrapAll();
  }

  /** Called when locale or valid seqs change; rebuilds chips from plain text. */
  refresh(): void {
    if (this.disposed) return;
    this.unwrapAll();
    this.scan();
  }

  private scanSoon(): void {
    if (this.scheduled || this.disposed) return;
    this.scheduled = true;
    try {
      this.raf = requestAnimationFrame(() => {
        this.scheduled = false;
        this.raf = 0;
        this.scan();
      });
    } catch {
      this.scheduled = false;
      this.scan();
    }
  }

  private unwrapAll(): void {
    if (typeof document === "undefined") return;
    const chips = Array.from(document.querySelectorAll<HTMLElement>(CHIP_SELECTORS.chip));
    for (const chip of chips) {
      const parent = chip.parentNode;
      if (!parent) continue;
      const text = document.createTextNode(chip.textContent || "");
      parent.replaceChild(text, chip);
      try { parent.normalize(); } catch { /* noop */ }
    }
  }

  private scan(): void {
    if (this.disposed || typeof document === "undefined") return;
    const flows = Array.from(document.querySelectorAll<HTMLElement>(CHIP_SELECTORS.flow));
    if (flows.length === 0) return;
    const valid = new Set(this.getValidSeqs());
    const labelText = this.t("chat.locate");
    for (const flow of flows) {
      const assistants = Array.from(flow.querySelectorAll<HTMLElement>(CHIP_SELECTORS.assistantNode));
      for (const node of assistants) {
        if (node.closest(CHIP_SELECTORS.streaming)) continue;
        this.wrapNode(node, valid, labelText);
      }
    }
  }

  private wrapNode(node: HTMLElement, valid: ReadonlySet<number>, labelText: string): void {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    let current = walker.nextNode();
    while (current) {
      const textNode = current as Text;
      const value = textNode.nodeValue || "";
      if (value && mayContainReplyChip(value)) {
        const parent = textNode.parentElement;
        if (parent && !parent.closest(CHIP_SELECTORS.skipAncestors) && !parent.closest(CHIP_SELECTORS.streaming)) textNodes.push(textNode);
      }
      current = walker.nextNode();
    }
    for (const textNode of textNodes) {
      if (!textNode.isConnected) continue;
      const value = textNode.nodeValue || "";
      const segments = segmentReplyChips(value, valid);
      if (!segments.some((s) => s.type === "chip")) continue;
      const frag = document.createDocumentFragment();
      for (const segment of segments) {
        if (segment.type === "text") {
          frag.appendChild(document.createTextNode(segment.text));
        } else {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "pin-reply-chip";
          button.setAttribute("data-pinpoint-ui", "");
          button.setAttribute("data-pinpoint-chip-seq", String(segment.seq));
          button.setAttribute("aria-label", chipAriaLabel(segment.seq, labelText));
          button.title = labelText;
          button.textContent = segment.raw;
          frag.appendChild(button);
        }
      }
      const parent = textNode.parentNode;
      if (!parent) continue;
      parent.replaceChild(frag, textNode);
    }
  }
}
