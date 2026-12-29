import React from "react";
import { createPortal } from "react-dom";
import type { PinpointController } from "../controller";
import type { PinpointState } from "../state";
import type { Translate } from "../types";
import type { AnnotationItem } from "../../shared/protocol";
import { usePinpoint } from "../hooks";
import { pendingItems } from "../store";
import { groupItems, itemTypeChip, itemTargetSummary, browserAnchorState } from "../surface";
import { shotUrl } from "../shot-url";
import { findComposerAnchor } from "../composer-anchor";
import { CommentIcon, EditIcon, MoreIcon, TrashIcon } from "./icons";

function useComposerAnchor(anchorRef: React.RefObject<HTMLSpanElement | null>, active: boolean) {
  const [anchor, setAnchor] = React.useState<{ target: HTMLElement; left: number; bottom: number; width: number } | null>(null);
  React.useLayoutEffect(() => {
    if (!active) { setAnchor(null); return; }
    let ro: ResizeObserver | null = null;
    let observed: HTMLElement | null = null;
    const update = () => {
      const el = anchorRef.current;
      if (!el || typeof window === "undefined") return;
      const found = findComposerAnchor(el);
      if (!found) return;
      const target = found.attachments ?? found.card;
      const r = found.card.getBoundingClientRect();
      if (r.width < 30) return;
      const vw = window.innerWidth;
      const width = Math.min(Math.max(r.width, 320), Math.min(720, vw - 16));
      const left = Math.min(Math.max(8, r.left), Math.max(8, vw - width - 8));
      const bottom = Math.max(8, window.innerHeight - r.top + 8);
      if (observed !== found.card) {
        ro?.disconnect();
        observed = found.card;
        if (typeof ResizeObserver !== "undefined") {
          ro = new ResizeObserver(update);
          try { ro.observe(found.card); ro.observe(el); } catch { /* noop */ }
        }
      }
      setAnchor((prev) => (prev && prev.target === target && Math.abs(prev.left - left) < 0.5 && Math.abs(prev.bottom - bottom) < 0.5 && Math.abs(prev.width - width) < 0.5 ? prev : { target, left, bottom, width }));
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => { ro?.disconnect(); window.removeEventListener("resize", update); window.removeEventListener("scroll", update, true); };
  }, [anchorRef, active]);
  return anchor;
}

function anchorChip(item: AnnotationItem, state: PinpointState, t: Translate): string | null {
  const pin = state.pins[item.id];
  if (pin && pin.anchorState !== "ok") {
    const key = pin.anchorState === "page-changed" ? "attachment.pageChanged"
      : pin.anchorState === "other-view" ? "attachment.otherPage"
      : pin.anchorState === "other-sheet" ? "attachment.otherSheet"
      : "attachment.detached";
    return t(key);
  }
  if (item.surfaceKind.startsWith("browser-") && state.surface?.kind === "browser" && state.surface.page) {
    const st = browserAnchorState(item, state.activeSessionId, state.surface.page.url, state.surface.page.documentId);
    if (st !== "ok") return t(st === "page-changed" ? "attachment.pageChanged" : "attachment.detached");
  }
  return null;
}

function commentText(item: AnnotationItem, t: Translate): string {
  return item.comment || t("editor.tweaksOnly", { n: item.tweaks?.length ?? 0 });
}

function Thumb({ item }: { item: AnnotationItem }) {
  const url = shotUrl(item.screenshot?.id);
  if (url) return React.createElement("span", { className: "pin-att-thumb", "aria-hidden": "true" }, React.createElement("img", { src: url, alt: "", loading: "lazy", draggable: false }));
  return React.createElement("span", { className: "pin-att-thumb is-placeholder", "aria-hidden": "true" }, React.createElement(CommentIcon, { size: 18 }));
}

function AttachmentCard({ controller, sessionId, state }: { controller: PinpointController; sessionId: string; state: PinpointState }) {
  const t = controller.t;
  const anchorRef = React.useRef<HTMLSpanElement>(null);
  const session = state.sessions[sessionId];
  const items = pendingItems(session);
  const active = state.activeSessionId === sessionId;
  const show = active && items.length > 0 && Boolean(session?.loaded);
  const anchor = useComposerAnchor(anchorRef, show);
  const [panelOpen, setPanelOpen] = React.useState(false);
  const [confirmClear, setConfirmClear] = React.useState(false);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const editorActive = Boolean(state.editor);
  React.useEffect(() => { if (items.length === 0) { setConfirmClear(false); setPanelOpen(false); setBusyId(null); } }, [items.length]);
  React.useEffect(() => { if (editorActive) { setPanelOpen(false); setConfirmClear(false); } }, [editorActive]);
  React.useEffect(() => { if (state.mode !== "off") { setPanelOpen(false); setConfirmClear(false); } }, [state.mode]);
  React.useEffect(() => {
    if (!panelOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (confirmClear) setConfirmClear(false); else setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [panelOpen, confirmClear]);

  const run = async (id: string, fn: () => Promise<unknown>) => {
    if (busyId) return;
    setBusyId(id);
    try { await fn(); } finally { setBusyId(null); }
  };

  const error = session?.error;
  const errorText = error ? (error.kind === "conflict" ? t("attachment.conflict")
    : error.kind === "load" ? t("attachment.loadFailed", { reason: error.message })
    : t("attachment.syncError", { reason: error.message })) : "";

  if (!show || !anchor) {
    return React.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" });
  }

  const visible = items.slice(-2);
  const strip = createPortal(
    React.createElement("div", {
      className: "pin-attachment",
      "data-pinpoint-ui": "",
      "data-pinpoint-attachment-strip": "",
      onPointerDown: (e: React.PointerEvent) => e.stopPropagation(),
    },
      React.createElement("div", { className: "pin-att-pills", role: "group", "aria-label": t("attachment.title", { count: items.length }) },
        visible.map((item) => {
          const comment = commentText(item, t);
          return React.createElement("button", {
            key: item.id,
            type: "button",
            className: "pin-att-pill",
            title: comment + " · " + itemTargetSummary(item, t),
            "aria-label": t("chat.itemLabel", { n: item.seq }) + " · " + comment,
            "aria-expanded": panelOpen ? "true" : "false",
            onClick: () => setPanelOpen((v) => !v),
          },
            React.createElement(CommentIcon, { size: 15, className: "pin-att-pill-icon" }),
            React.createElement("span", { className: "pin-att-pill-text" }, comment),
          );
        }),
        React.createElement("button", {
          type: "button",
          className: "pin-att-more" + (panelOpen ? " is-open" : ""),
          "aria-expanded": panelOpen ? "true" : "false",
          "aria-label": panelOpen ? t("attachment.collapse") : t("attachment.more", { count: items.length }),
          title: panelOpen ? t("attachment.collapse") : t("attachment.more", { count: items.length }),
          onClick: () => setPanelOpen((v) => !v),
        }, React.createElement(MoreIcon, { size: 17 })),
      ),
    ),
    anchor.target,
  );

  if (!panelOpen) return React.createElement(React.Fragment, null,
    React.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" }), strip);

  const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1024;
  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 768;
  const panelWidth = Math.min(380, Math.max(280, Math.min(anchor.width, viewportWidth - 16)));
  const panelLeft = Math.min(anchor.left, Math.max(8, viewportWidth - panelWidth - 8));
  const panelMaxHeight = Math.max(160, Math.min(500, Math.floor(viewportHeight * 0.58), Math.floor(viewportHeight - anchor.bottom - 8)));
  const panel = createPortal(
    React.createElement("div", {
      className: "pin-att-panel",
      "data-pinpoint-ui": "",
      "data-pinpoint-attachment-card": "",
      role: "region",
      "aria-label": t("attachment.title", { count: items.length }),
      style: { left: panelLeft + "px", bottom: anchor.bottom + "px", width: panelWidth + "px", maxHeight: panelMaxHeight + "px" },
      onPointerDown: (e: React.PointerEvent) => e.stopPropagation(),
    },
      React.createElement("span", { className: "pin-sr-only" }, t("attachment.title", { count: items.length }) + " · " + t("attachment.subtitle")),
      errorText ? React.createElement("div", { className: "pin-att-error", role: "alert" },
        React.createElement("span", null, errorText),
        error?.kind === "load" ? React.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.ensureSessionLoaded(sessionId) }, t("attachment.retry")) : null,
      ) : null,
      React.createElement("div", { className: "pin-att-body" },
        groupItems(items, sessionId, t).map((group) => React.createElement("div", { key: group.key, className: "pin-att-group" },
          React.createElement("div", { className: "pin-att-group-head", title: group.label }, group.label),
          React.createElement("ul", { className: "pin-att-list" },
            group.items.map((item) => {
              const anchorState = anchorChip(item, state, t);
              const dot = item.screenshotError && item.surfaceKind.startsWith("browser-")
                ? t("attachment.screenshotFailed") : !item.screenshot && item.surfaceKind !== "reply-text" ? t("attachment.noScreenshot") : null;
              const comment = commentText(item, t);
              return React.createElement("li", { key: item.id, className: "pin-att-row" },
                React.createElement(Thumb, { item }),
                React.createElement("button", {
                  type: "button",
                  className: "pin-att-row-main",
                  title: t("attachment.locate"),
                  "aria-label": t("attachment.locateLabel", { n: item.seq }) + " · " + comment,
                  disabled: busyId !== null,
                  onClick: () => void run("locate:" + item.id, () => controller.locateItem(item)),
                },
                  React.createElement("span", { className: "pin-att-row-top" },
                    React.createElement("span", { className: "pin-kind-chip", title: t(itemKindKey(item)) }, itemTypeChip(item)),
                    anchorState ? React.createElement("span", { className: "pin-chip is-warn" }, anchorState) : null,
                    dot ? React.createElement("span", { className: "pin-chip is-muted" }, dot) : null,
                    item.siteExtension ? React.createElement("span", { className: "pin-chip is-muted" }, t("attachment.siteTag")) : null,
                  ),
                  React.createElement("span", { className: "pin-att-comment" }, comment),
                  React.createElement("span", { className: "pin-att-target", title: itemTargetSummary(item, t) }, itemTargetSummary(item, t)),
                ),
                React.createElement("div", { className: "pin-att-row-actions" },
                  React.createElement("button", {
                    type: "button", className: "pin-icon-btn", disabled: busyId !== null,
                    "aria-label": t("attachment.editLabel", { n: item.seq }), title: t("attachment.edit"),
                    onClick: () => void run("edit:" + item.id, () => controller.editItem(item.id)),
                  }, React.createElement(EditIcon, { size: 15 })),
                  React.createElement("button", {
                    type: "button", className: "pin-icon-btn pin-danger-icon", disabled: busyId !== null,
                    "aria-label": t("attachment.deleteLabel", { n: item.seq }), title: t("attachment.delete"),
                    onClick: () => void run("delete:" + item.id, () => controller.deleteItem(item.id)),
                  }, React.createElement(TrashIcon, { size: 15 })),
                ),
              );
            }),
          ),
        )),
      ),
      confirmClear ? React.createElement("div", { className: "pin-att-confirm", role: "alertdialog", "aria-label": t("attachment.clear") },
        React.createElement("span", null, t("mode.discardConfirm", { n: items.length })),
        React.createElement("div", { className: "pin-att-confirm-actions" },
          React.createElement("button", { type: "button", className: "pin-btn", onClick: () => setConfirmClear(false) }, t("mode.confirmCancel")),
          React.createElement("button", { type: "button", className: "pin-btn pin-btn-danger", disabled: Boolean(session?.syncing), onClick: () => { setConfirmClear(false); void controller.clearPending(sessionId); } }, t("mode.discardConfirmYes")),
        ),
      ) : null,
      React.createElement("div", { className: "pin-att-foot" },
        React.createElement("span", { className: "pin-att-sub" }, session?.syncing ? t("attachment.syncing") : t("attachment.subtitle")),
        React.createElement("button", {
          type: "button", className: "pin-att-remove",
          "aria-label": t("attachment.clearLabel", { count: items.length }),
          disabled: Boolean(session?.syncing) || Boolean(session?.dirty),
          onClick: () => setConfirmClear(true),
        }, t("attachment.removeAll")),
      ),
    ),
    document.body,
  );

  return React.createElement(React.Fragment, null,
    React.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" }),
    strip, panel);
}

function itemKindKey(item: AnnotationItem): string {
  if (item.kind === "element") return "chat.kindElement";
  if (item.kind === "region") return "chat.kindRegion";
  if (item.kind === "text") return "chat.kindText";
  if (item.kind === "cell-range") return "chat.kindCellRange";
  if (item.kind === "reply-text") return "chat.kindReplyText";
  return "chat.kindElement";
}

export function createAttachmentSlot(controller: PinpointController) {
  return function ComposerAttachmentSlot(props: Record<string, unknown>): React.ReactElement | null {
    const sessionId = typeof props.sessionId === "string" ? props.sessionId : undefined;
    const state = usePinpoint(controller);
    React.useEffect(() => { if (sessionId) controller.setActiveSession(sessionId); }, [sessionId]);
    const useInput = props.useInput as undefined | ((selector: (s: { phase?: string } | undefined) => string | undefined) => string | undefined);
    const phase = typeof useInput === "function" ? useInput((input) => input && input.phase) : undefined;
    const prevPhase = React.useRef(phase);
    React.useEffect(() => {
      const prev = prevPhase.current;
      prevPhase.current = phase;
      if (prev === "sending" && phase && phase !== "sending" && sessionId) void controller.refreshSession(sessionId);
    }, [phase, sessionId]);
    if (!sessionId) return null;
    return React.createElement(AttachmentCard, { controller, sessionId, state });
  };
}
