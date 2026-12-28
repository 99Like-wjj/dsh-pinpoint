import type { WebviewElementLike } from "../types";
import { elementVisible, webviewRect, BROWSER_SELECTORS } from "./webview-adapter";

/**
 * Toolbar button adapter. DSH 0.4.0-rc.1 BrowserBody renders a hardcoded <form>
 * toolbar (back, forward, reload, address box, external, sandbox). There is no
 * public slot, so we insert one button before the address box and validate it.
 * All selectors used here are centralized; if the structure changes we fall
 * back to a floating button at the bottom-right of the viewport.
 */
export const TOOLBAR_SELECTORS = {
  form: "form",
  input: "input",
  button: "button",
  addressBox: "[class*='addressBox']",
} as const;

export interface ToolbarLabels {
  label: string;
  title: string;
  disabled?: boolean;
}

export type ToolbarPlacement = "toolbar" | "floating" | "none" | "disabled-toolbar";

export class ToolbarAdapter {
  private button: HTMLButtonElement | null = null;
  private placement: ToolbarPlacement = "none";
  private form: HTMLElement | null = null;
  private anchorEl: Element | null = null;
  private disabled = false;

  get current(): ToolbarPlacement { return this.placement; }

  private makeButton(labels: ToolbarLabels): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pin-toolbar-btn";
    btn.setAttribute("data-pinpoint-annotate", "");
    btn.setAttribute("data-pinpoint-ui", "");
    btn.setAttribute("aria-pressed", "false");
    const icon = document.createElement("span");
    icon.className = "pin-toolbar-icon";
    icon.setAttribute("aria-hidden", "true");
    try {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("width", "17");
      svg.setAttribute("height", "17");
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("fill", "none");
      svg.setAttribute("focusable", "false");
      const bubble = document.createElementNS(ns, "path");
      bubble.setAttribute("d", "M3 3.4h10a1 1 0 0 1 1 1v6.2a1 1 0 0 1-1 1H7.6L4.8 13.7v-2.1H3a1 1 0 0 1-1-1V4.4a1 1 0 0 1 1-1Z");
      bubble.setAttribute("stroke", "currentColor");
      bubble.setAttribute("stroke-width", "1.35");
      bubble.setAttribute("stroke-linejoin", "round");
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", "8"); dot.setAttribute("cy", "7.5"); dot.setAttribute("r", "1.6"); dot.setAttribute("fill", "currentColor");
      svg.append(bubble, dot);
      icon.appendChild(svg);
    } catch { /* icon is decorative; label/ARIA still describe the action */ }
    const label = document.createElement("span");
    label.className = "pin-toolbar-label";
    btn.append(icon, label);
    this.applyLabels(btn, labels);
    return btn;
  }

  private applyLabels(btn: HTMLButtonElement, labels: ToolbarLabels): void {
    const text = btn.querySelector<HTMLElement>(".pin-toolbar-label");
    if (text) text.textContent = labels.label;
    else btn.textContent = labels.label;
    btn.title = labels.title;
    btn.setAttribute("aria-label", labels.title);
    if (labels.disabled) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    } else {
      btn.disabled = false;
      btn.removeAttribute("aria-disabled");
    }
  }

  private findToolbarForm(webview: Element): HTMLFormElement | null {
    const wr = webview.getBoundingClientRect();
    let cur: Element | null = webview.parentElement;
    for (let depth = 0; cur && depth < 8; depth++, cur = cur.parentElement) {
      if (cur.matches && cur.matches(BROWSER_SELECTORS.rightSession)) break;
      const forms = Array.from(cur.querySelectorAll<HTMLFormElement>(TOOLBAR_SELECTORS.form));
      const candidates = forms.filter((form) => {
        if (!form.querySelector(TOOLBAR_SELECTORS.input)) return false;
        const r = form.getBoundingClientRect();
        if (r.width < 120 || r.height < 18) return false;
        // the browser toolbar sits immediately above the page content
        if (r.bottom > wr.top + 90 || r.top < wr.top - 160) return false;
        return r.left < wr.right && r.right > wr.left;
      });
      if (candidates.length > 0) {
        candidates.sort((a, b) => Math.abs(a.getBoundingClientRect().bottom - wr.top) - Math.abs(b.getBoundingClientRect().bottom - wr.top));
        return candidates[0] ?? null;
      }
      if (cur === document.body) break;
    }
    return null;
  }

  private insertButton(form: HTMLFormElement, btn: HTMLButtonElement): boolean {
    const input = form.querySelector<HTMLInputElement>(TOOLBAR_SELECTORS.input);
    const addressBox = input?.closest(TOOLBAR_SELECTORS.addressBox) ?? (input && input.parentElement && input.parentElement !== form ? input.parentElement : null);
    try {
      if (addressBox && addressBox.parentElement === form) form.insertBefore(btn, addressBox);
      else {
        const buttons = Array.from(form.querySelectorAll<HTMLButtonElement>(TOOLBAR_SELECTORS.button));
        const reloadLike = buttons.find((b) => (b.getAttribute("aria-label") || "").length > 0 && b !== buttons[0] && b !== buttons[1]) ?? null;
        if (reloadLike && reloadLike.parentElement === form) form.insertBefore(btn, reloadLike);
        else form.appendChild(btn);
      }
    } catch { return false; }
    const r = btn.getBoundingClientRect();
    return btn.isConnected && form.contains(btn) && r.width > 0 && r.height > 0;
  }

  /** Insert into the official toolbar; if that fails, attach a floating button to <body>. */
  attach(webview: WebviewElementLike, labels: ToolbarLabels, onToggle: () => void): ToolbarPlacement {
    this.detachButton();
    this.disabled = labels.disabled === true;
    const btn = this.makeButton(labels);
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (this.disabled) return;
      onToggle();
    });
    const form = this.disabled ? this.findToolbarForm(webview) : (this.findToolbarForm(webview) ?? null);
    if (form && this.insertButton(form, btn)) {
      this.button = btn;
      this.form = form;
      this.placement = this.disabled ? "disabled-toolbar" : "toolbar";
      return this.placement;
    }
    if (this.disabled) { this.placement = "none"; return this.placement; }
    document.body.appendChild(btn);
    btn.classList.add("pin-floating-annotate");
    this.button = btn;
    this.placement = "floating";
    this.positionFloating(webview);
    return this.placement;
  }

  positionFloating(webview: Element): void {
    if (this.placement !== "floating" || !this.button || !this.button.isConnected) return;
    const r = webviewRect(webview);
    const bw = this.button.offsetWidth || 84;
    const bh = this.button.offsetHeight || 30;
    const left = Math.max(8, Math.min(window.innerWidth - bw - 8, r.x + r.width - bw - 14));
    const top = Math.max(8, Math.min(window.innerHeight - bh - 8, r.y + r.height - bh - 14));
    this.button.style.left = Math.round(left) + "px";
    this.button.style.top = Math.round(top) + "px";
  }

  update(labels: ToolbarLabels, pressed: boolean, webview?: Element | null): void {
    const btn = this.button;
    if (!btn) return;
    this.applyLabels(btn, labels);
    this.disabled = labels.disabled === true;
    btn.setAttribute("aria-pressed", pressed ? "true" : "false");
    if (this.placement === "floating" && webview && webview.isConnected) this.positionFloating(webview);
    // If a toolbar button got detached by a DSH re-render, report fallback on next refresh.
    if (this.placement === "toolbar" && (!btn.isConnected || !this.form || !this.form.contains(btn))) {
      this.placement = "none";
    }
  }

  detachButton(): void {
    try { this.button?.remove(); } catch { /* noop */ }
    this.button = null;
    this.form = null;
    this.anchorEl = null;
  }

  detach(): void {
    this.detachButton();
    this.placement = "none";
  }
}

export function toolbarExists(webview: Element): boolean {
  const tt = new ToolbarAdapter();
  return Boolean(tt["findToolbarForm"](webview));
}
