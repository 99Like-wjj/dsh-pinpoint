import React from "react";
import type { PinpointController } from "../controller";
import type { PinpointState } from "../state";
import type { Translate } from "../types";
import { pendingItems } from "../store";
import { siteModes, siteObjects } from "../site/site-helpers";
import { CloseIcon, EyeIcon, EyeOffIcon, GlobeIcon, GripIcon, PenIcon, RegionIcon, SelectIcon, TextModeIcon, TrashIcon } from "./icons";

function hostOf(origin: string): string {
  try { return new URL(origin).host; } catch { return origin; }
}

export function ModeBar({ controller, state, t }: { controller: PinpointController; state: PinpointState; t: Translate }) {
  const barRef = React.useRef<HTMLDivElement>(null);
  const [confirmDiscard, setConfirmDiscard] = React.useState(false);
  const [siteOpen, setSiteOpen] = React.useState(false);
  const session = state.activeSessionId ? state.sessions[state.activeSessionId] : undefined;
  const items = pendingItems(session);
  const count = items.length;
  const surface = state.surface;
  const site = state.site;
  const declaration = site?.declaration ?? null;

  React.useEffect(() => { if (count === 0 && confirmDiscard) setConfirmDiscard(false); }, [count, confirmDiscard]);
  React.useEffect(() => { if (!site?.origin) setSiteOpen(false); }, [site?.origin]);

  const beginDrag = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const origLeft = rect.left;
    const origTop = rect.top;
    const size = { width: rect.width, height: rect.height };
    let moved = false;
    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      moved = true;
      controller.setModeBarPos({ x: origLeft + dx, y: origTop + dy }, size);
    };
    const onUp = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (!moved) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      controller.setModeBarPos({ x: origLeft + dx, y: origTop + dy }, size);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const kind = surface?.kind === "artifact" ? surface.info.kind : "browser";
  const surfaceRect = surface?.visibleRect ?? surface?.rect;
  let defaultStyle: React.CSSProperties = {};
  if (surfaceRect && typeof window !== "undefined") {
    const half = Math.min(190, Math.max(100, surfaceRect.width / 2));
    const center = Math.max(surfaceRect.x + half, Math.min(surfaceRect.x + surfaceRect.width - half, surfaceRect.x + surfaceRect.width / 2));
    defaultStyle = { left: center + "px", bottom: "12px", transform: "translateX(-50%)" };
  }
  const style: React.CSSProperties = state.modeBarPos
    ? { left: state.modeBarPos.x + "px", top: state.modeBarPos.y + "px", bottom: "auto", transform: "none" }
    : defaultStyle;

  const modeButton = (active: boolean, labelKey: string, titleKey: string, onClick: () => void, icon: React.ReactNode, key?: string) => React.createElement("button", {
    key,
    type: "button",
    className: "pin-modebar-btn",
    "aria-pressed": active ? "true" : "false",
    "aria-label": t(titleKey),
    title: t(titleKey),
    onClick,
  }, icon);

  const subButtons = (() => {
    if (kind === "image") {
      return [
        modeButton(state.imageTool === "region", "mode.imageRegion", "mode.imageRegionTitle", () => controller.setImageTool("region"), React.createElement(RegionIcon, { size: 15 }), "img-region"),
        modeButton(state.imageTool === "pen", "mode.imagePen", "mode.imagePenTitle", () => controller.setImageTool("pen"), React.createElement(PenIcon, { size: 15 }), "img-pen"),
      ];
    }
    if (kind === "pdf" || kind === "office" || kind === "excel") {
      return [kind === "excel"
        ? modeButton(true, "mode.cellRange", "mode.cellRange", () => undefined, React.createElement(RegionIcon, { size: 15 }), "fixed-mode")
        : modeButton(true, "mode.text", "mode.textTitle", () => undefined, React.createElement(TextModeIcon, { size: 15 }), "fixed-mode")];
    }
    return [
      modeButton(state.subMode === "element", "mode.element", "mode.elementTitle", () => controller.setSubMode("element"), React.createElement(SelectIcon, { size: 15 }), "sub-element"),
      modeButton(state.subMode === "region", "mode.region", "mode.regionTitle", () => controller.setSubMode("region"), React.createElement(RegionIcon, { size: 15 }), "sub-region"),
      modeButton(state.subMode === "text", "mode.text", "mode.textTitle", () => controller.setSubMode("text"), React.createElement(TextModeIcon, { size: 15 }), "sub-text"),
    ];
  })();

  const siteButton = kind === "browser" && site ? React.createElement("button", {
    type: "button",
    className: "pin-modebar-btn pin-modebar-site-button" + (siteOpen ? " is-open" : ""),
    "aria-label": t("mode.siteMenuLabel"),
    "aria-expanded": siteOpen ? "true" : "false",
    title: t("mode.siteMenuLabel"),
    onClick: () => { setConfirmDiscard(false); setSiteOpen((v) => !v); },
  }, React.createElement(GlobeIcon, { size: 15 }), site.authorized ? React.createElement("span", { className: "pin-online-dot", "aria-hidden": "true" }) : null) : null;

  return React.createElement("div", {
    ref: barRef,
    className: "pin-modebar",
    role: "toolbar",
    "aria-label": t("mode.barLabel"),
    "data-pinpoint-modebar": "",
    style,
    onPointerDown: (e) => e.stopPropagation(),
  },
    React.createElement("button", { type: "button", className: "pin-icon-btn pin-modebar-grip", "aria-label": t("mode.gripLabel"), title: t("mode.gripLabel"), onPointerDown: beginDrag }, React.createElement(GripIcon, { size: 15 })),
    React.createElement("span", { className: "pin-modebar-status" + (state.paused ? " is-paused" : ""), role: "status", "aria-live": "polite" },
      state.paused ? t("mode.pausedShort") : t("mode.active", { count })),
    React.createElement("span", { className: "pin-modebar-divider", "aria-hidden": "true" }),
    React.createElement("div", { className: "pin-modebar-modes", role: "group", "aria-label": t("mode.submodeLabel") }, ...subButtons),
    React.createElement("button", {
      type: "button",
      className: "pin-modebar-btn",
      "aria-pressed": state.pinsHidden ? "true" : "false",
      "aria-label": t(state.pinsHidden ? "mode.showPins" : "mode.hidePins"),
      title: t(state.pinsHidden ? "mode.showPins" : "mode.hidePins"),
      onClick: () => controller.togglePinsHidden(),
    }, state.pinsHidden ? React.createElement(EyeIcon, { size: 15 }) : React.createElement(EyeOffIcon, { size: 15 })),
    siteButton,
    React.createElement("span", { className: "pin-modebar-spacer" }),
    React.createElement("button", {
      type: "button",
      className: "pin-modebar-btn pin-modebar-trash",
      "aria-label": t("mode.discard"),
      title: t("mode.discard"),
      disabled: count === 0,
      onClick: () => { setSiteOpen(false); setConfirmDiscard(true); },
    }, React.createElement(TrashIcon, { size: 16 })),
    React.createElement("button", {
      type: "button",
      className: "pin-modebar-btn pin-modebar-close",
      "aria-label": t("mode.exit"),
      title: t("mode.exit") + (state.mode === "annotate" ? " · " + t("mode.escHint") : ""),
      onClick: () => { setSiteOpen(false); setConfirmDiscard(false); void controller.exitMode(); },
    }, React.createElement(CloseIcon, { size: 15 })),
    React.createElement("span", { className: "pin-sr-only" }, t("pins.browserHint") + " · " + t("mode.spaceHint") + " · " + t("mode.escHint")),
    confirmDiscard ? React.createElement("div", { className: "pin-modebar-popover pin-modebar-confirm", role: "alertdialog", "aria-label": t("mode.discard") },
      React.createElement("p", { className: "pin-modebar-popover-text" }, t("mode.discardConfirm", { n: count })),
      React.createElement("div", { className: "pin-modebar-popover-actions" },
        React.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", onClick: () => setConfirmDiscard(false) }, t("mode.confirmCancel")),
        React.createElement("button", { type: "button", className: "pin-btn pin-btn-danger", onClick: () => { setConfirmDiscard(false); void controller.discardAll(); } }, t("mode.discardConfirmYes")),
      ),
    ) : null,
    siteOpen && site ? React.createElement("div", { className: "pin-modebar-popover pin-site-popover", role: "group", "aria-label": t("mode.siteMenuLabel") },
      React.createElement("div", { className: "pin-site-popover-head" },
        React.createElement("span", { className: "pin-modebar-origin", title: site.origin }, hostOf(site.origin)),
        !site.authorized ? React.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteUnauthorized")) : null,
      ),
      !site.authorized ? React.createElement("button", {
        type: "button", className: "pin-btn pin-btn-primary pin-site-action", disabled: site.busy,
        onClick: () => void controller.setSiteEnabled(site.origin, true),
      }, site.busy ? t("mode.siteAuthorizing") : t("mode.enableSite")) : React.createElement(React.Fragment, null,
        React.createElement("div", { className: "pin-site-popover-label" }, t("mode.siteEnabled", { label: declaration?.label || declaration?.id || hostOf(site.origin) })),
        siteModes(declaration).length > 0 ? React.createElement("div", { className: "pin-site-popover-section" },
          React.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteModes")),
          React.createElement("div", { className: "pin-site-options" },
            React.createElement("button", { type: "button", className: "pin-option-chip", "aria-pressed": site.activeModeId === null ? "true" : "false", onClick: () => { controller.selectSiteMode(null); setSiteOpen(false); } }, t("mode.siteStandard")),
            siteModes(declaration).map((mode) => React.createElement("button", {
              key: mode.id, type: "button", className: "pin-option-chip",
              "aria-pressed": site.activeModeId === mode.id ? "true" : "false",
              onClick: () => { controller.selectSiteMode(site.activeModeId === mode.id ? null : mode.id); setSiteOpen(false); },
            }, mode.label || mode.id)),
          ),
        ) : null,
        siteObjects(declaration).length > 0 ? React.createElement("div", { className: "pin-site-popover-section" },
          React.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteObjects")),
          React.createElement("div", { className: "pin-site-options" },
            siteObjects(declaration).map((object) => React.createElement("button", {
              key: object.id, type: "button", className: "pin-option-chip", title: object.selector,
              onClick: () => { setSiteOpen(false); void controller.selectSiteObject(object.id); },
            }, object.label || object.id)),
          ),
        ) : null,
        React.createElement("div", { className: "pin-site-popover-foot" },
          React.createElement("button", {
            type: "button", className: "pin-btn pin-btn-quiet pin-btn-danger", disabled: site.busy,
            onClick: () => { setSiteOpen(false); void controller.setSiteEnabled(site.origin, false); },
          }, site.busy ? t("mode.siteAuthorizing") : t("mode.disableSite")),
        ),
      ),
    ) : null,
  );
}
