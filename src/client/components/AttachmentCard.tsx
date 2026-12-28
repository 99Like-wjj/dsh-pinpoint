import React from "react";
import { createPortal } from "react-dom";
import type { PinpointController } from "../controller";
import type { PinpointState } from "../state";
import type { Translate } from "../types";
import type { AnnotationItem } from "../../shared/protocol";
import { usePinpoint } from "../hooks";
import { pendingItems } from "../store";
import { groupItems, itemKindLabel, itemTargetSummary, browserAnchorState } from "../surface";
import { ChevronIcon, TrashIcon } from "./icons";

function useComposerAnchor(anchorRef: React.RefObject<HTMLSpanElement | null>, active: boolean) {
  const [anchor, setAnchor] = React.useState<{ left: number; bottom: number; width: number } | null>(null);
  React.useLayoutEffect(() => {
    if (!active) return;
    const update = () => {
      const el = anchorRef.current;
      if (!el || typeof window === "undefined") return;
      const card = el.closest("[data-composer-session]") as HTMLElement | null;
      const r = (card ?? el).getBoundingClientRect();
      if (r.width < 30) return;
      const vw = window.innerWidth;
      const width = Math.min(Math.max(r.width, 320), Math.min(720, vw - 16));
      const left = Math.min(Math.max(8, r.left), Math.max(8, vw - width - 8));
      const bottom = Math.max(8, window.innerHeight - r.top + 8);
      setAnchor((prev) => (prev && Math.abs(prev.left - left) < 0.5 && Math.abs(prev.bottom - bottom) < 0.5 && Math.abs(prev.width - width) < 0.5 ? prev : { left, bottom, width }));
    };
    update();
    let ro: ResizeObserver | null = null;
    const el = anchorRef.current;
    const card = el?.closest("[data-composer-session]") as HTMLElement | null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      try { if (card) ro.observe(card); if (el) ro.observe(el); } catch { /* noop */ }
    }
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => { ro?.disconnect(); window.removeEventListener("resize", update); window.removeEventListener("scroll", update, true); };
  }, [anchorRef, active]);
  return anchor;
}

function anchorChip(item: AnnotationItem, state: PinpointState, t: Translate): string | null {
  const pin = state.pins[item.id];
  if (pin && pin.anchorState !== "ok") return t(pin.anchorState === "page-changed" ? "attachment.pageChanged" : "attachment.detached");
  if (item.surfaceKind.startsWith("browser-") && state.surface?.kind === "browser" && state.surface.page) {
    const st = browserAnchorState(item, state.activeSessionId, state.surface.page.url, state.surface.page.documentId);
    if (st !== "ok") return t(st === "page-changed" ? "attachment.pageChanged" : "attachment.detached");
  }
  return null;
}

function AttachmentCard({ controller, sessionId, state }: { controller: PinpointController; sessionId: string; state: PinpointState }) {
  const t = controller.t;
  const anchorRef = React.useRef<HTMLSpanElement>(null);
  const session = state.sessions[sessionId];
  const items = pendingItems(session);
  const active = state.activeSessionId === sessionId;
  const show = active && items.length > 0 && Boolean(session?.loaded);
  const anchor = useComposerAnchor(anchorRef, show);
  const [collapsed, setCollapsed] = React.useState(false);
  const [confirmClear, setConfirmClear] = React.useState(false);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  React.useEffect(() => { if (items.length === 0) { setConfirmClear(false); setBusyId(null); } }, [items.length]);

  const run = async (id: string, fn: () => Promise<unknown>) => {
    if (busyId) return;
    setBusyId(id);
    try { await fn(); } finally { setBusyId(null); }
  };

  const error = session?.error;
  const errorText = error ? (error.kind === "conflict" ? t("attachment.conflict")
    : error.kind === "load" ? t("attachment.loadFailed", { reason: error.message })
    : t("attachment.syncError", { reason: error.message })) : "";

  const card = show && anchor ? createPortal(
    React.createElement("div", {
      className: "pin-attachment",
      "data-pinpoint-ui": "",
      "data-pinpoint-attachment-card": "",
      role: "region",
      "aria-label": t("attachment.title", { count: items.length }),
      style: { left: anchor.left + "px", bottom: anchor.bottom + "px", width: anchor.width + "px" },
      onPointerDown: (e: React.PointerEvent) => e.stopPropagation(),
    },
      React.createElement("div", { className: "pin-att-head" },
        React.createElement("button", {
          type: "button",
          className: "pin-att-head-main",
          "aria-expanded": collapsed ? "false" : "true",
          onClick: () => setCollapsed((v) => !v),
        },
          React.createElement("span", { className: "pin-att-title" }, t("attachment.title", { count: items.length })),
          React.createElement("span", { className: "pin-att-sub" }, t("attachment.subtitle")),
        ),
        React.createElement("div", { className: "pin-att-head-actions" },
          session?.syncing ? React.createElement("span", { className: "pin-hint", role: "status" }, t("attachment.syncing")) : null,
          React.createElement("button", {
            type: "button", className: "pin-icon-btn", "aria-expanded": collapsed ? "false" : "true",
            "aria-label": t(collapsed ? "attachment.expand" : "attachment.collapse"),
            title: t(collapsed ? "attachment.expand" : "attachment.collapse"),
            onClick: () => setCollapsed((v) => !v),
          }, React.createElement(ChevronIcon, { size: 12, open: !collapsed })),
          React.createElement("button", {
            type: "button", className: "pin-btn pin-btn-quiet",
            "aria-label": t("attachment.clearLabel", { count: items.length }),
            disabled: Boolean(session?.syncing) || Boolean(session?.dirty),
            onClick: () => setConfirmClear(true),
          }, t("attachment.clear")),
        ),
      ),
      confirmClear ? React.createElement("div", { className: "pin-att-confirm", role: "alertdialog", "aria-label": t("attachment.clear") },
        React.createElement("span", null, t("mode.discardConfirm", { n: items.length })),
        React.createElement("button", { type: "button", className: "pin-btn pin-btn-danger", disabled: Boolean(session?.syncing), onClick: () => { setConfirmClear(false); void controller.clearPending(sessionId); } }, t("mode.discardConfirmYes")),
        React.createElement("button", { type: "button", className: "pin-btn", onClick: () => setConfirmClear(false) }, t("mode.confirmCancel")),
      ) : null,
      errorText ? React.createElement("div", { className: "pin-att-error", role: "alert" },
        React.createElement("span", null, errorText),
        error?.kind === "load" ? React.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.ensureSessionLoaded(sessionId) }, t("attachment.retry")) : null,
      ) : null,
      !collapsed ? React.createElement("div", { className: "pin-att-body" },
        groupItems(items, sessionId, t).map((group) => React.createElement("div", { key: group.key, className: "pin-att-group" },
          React.createElement("div", { className: "pin-att-group-head", title: group.label }, group.label),
          React.createElement("ul", { className: "pin-att-list" },
            group.items.map((item) => {
              const anchorState = anchorChip(item, state, t);
              const dot = item.screenshotError && item.surfaceKind.startsWith("browser-")
                ? t("attachment.screenshotFailed") : !item.screenshot && item.surfaceKind !== "reply-text" ? t("attachment.noScreenshot") : null;
              return React.createElement("li", { key: item.id, className: "pin-att-row" },
                React.createElement("span", { className: "pin-seq", "aria-hidden": "true" }, String(item.seq)),
                React.createElement("div", { className: "pin-att-row-main" },
                  React.createElement("div", { className: "pin-att-row-top" },
                    React.createElement("span", { className: "pin-kind" }, itemKindLabel(item, t)),
                    item.siteExtension ? React.createElement("span", { className: "pin-chip" }, t("attachment.siteTag")) : null,
                    anchorState ? React.createElement("span", { className: "pin-chip is-warn" }, anchorState) : null,
                    dot ? React.createElement("span", { className: "pin-chip is-muted" }, dot) : null,
                  ),
                  React.createElement("div", { className: "pin-att-comment", title: item.comment || t("editor.tweaksOnly", { n: item.tweaks?.length ?? 0 }) },
                    item.comment || t("editor.tweaksOnly", { n: item.tweaks?.length ?? 0 })),
                  React.createElement("div", { className: "pin-att-target", title: itemTargetSummary(item, t) }, itemTargetSummary(item, t)),
                ),
                React.createElement("div", { className: "pin-att-row-actions" },
                  React.createElement("button", {
                    type: "button", className: "pin-btn pin-btn-quiet", disabled: busyId !== null,
                    "aria-label": t("attachment.locateLabel", { n: item.seq }), title: t("attachment.locate"),
                    onClick: () => void run("locate:" + item.id, () => controller.locateItem(item)),
                  }, t("attachment.locate")),
                  React.createElement("button", {
                    type: "button", className: "pin-btn pin-btn-quiet", disabled: busyId !== null,
                    "aria-label": t("attachment.editLabel", { n: item.seq }), title: t("attachment.edit"),
                    onClick: () => void run("edit:" + item.id, () => controller.editItem(item.id)),
                  }, t("attachment.edit")),
                  React.createElement("button", {
                    type: "button", className: "pin-icon-btn pin-danger-icon", disabled: busyId !== null,
                    "aria-label": t("attachment.deleteLabel", { n: item.seq }), title: t("attachment.delete"),
                    onClick: () => void run("delete:" + item.id, () => controller.deleteItem(item.id)),
                  }, React.createElement(TrashIcon, { size: 11 })),
                ),
              );
            }),
          ),
        )),
      ) : null,
    ),
    document.body,
  ) : null;

  return React.createElement(React.Fragment, null,
    React.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" }),
    card,
  );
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
