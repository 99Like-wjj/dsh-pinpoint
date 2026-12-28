/** Locate the DSH composer card and its in-flow attachment area for pending annotation pills. */
export interface ComposerAnchor {
  card: HTMLElement;
  /** Host container whose children join the composer card flex flow (display: contents). */
  attachments: HTMLElement | null;
}

export function findComposerAnchor(el: Element | null): ComposerAnchor | null {
  const card = el ? (el.closest("[data-composer-session]") as HTMLElement | null) : null;
  if (!card) return null;
  let attachments: HTMLElement | null = null;
  for (const child of Array.from(card.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const cls = typeof child.className === "string" ? child.className : "";
    if (!/(^|_)attachments$/.test(cls)) continue;
    if (!child.querySelector("[data-slot=\"conversation.input.attachments\"]")) continue;
    attachments = child;
    break;
  }
  return { card, attachments };
}
