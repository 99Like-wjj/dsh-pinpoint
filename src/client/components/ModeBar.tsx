import React from "react";
import type { PinpointController } from "../controller";
import type { PinpointState } from "../state";
import type { Translate } from "../types";
import { pendingItems } from "../store";
import { findSiteObject, siteModes, siteObjects } from "../site/site-helpers";
import { GripIcon } from "./icons";

function hostOf(origin: string): string {
  try { return new URL(origin).host; } catch { return origin; }
}

export function ModeBar({ controller, state, t }: { controller: PinpointController; state: PinpointState; t: Translate }) {
  const barRef = React.useRef<HTMLDivElement>(null);
  const [confirmDiscard, setConfirmDiscard] = React.useState(false);
  const session = state.activeSessionId ? state.sessions[state.activeSessionId] : undefined;
  const items = pendingItems(session);
  const count = items.length;
  const surface = state.surface;
  const site = state.site;
  const declaration = site?.declaration ?? null;

  React.useEffect(() => { if (count === 0 && confirmDiscard) setConfirmDiscard(false); }, [count, confirmDiscard]);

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
  const style: React.CSSProperties = state.modeBarPos
    ? { left: state.modeBarPos.x + "px", top: state.modeBarPos.y + "px", bottom: "auto", transform: "none" }
    : {};

  const subButtons = (() => {
    if (kind === "image") {
      return (
        <>
          <button type="button" className="pin-seg-btn" aria-pressed={state.imageTool === "region" ? "true" : "false"} onClick={() => controller.setImageTool("region")}>{t("mode.imageRegion")}</button>
          <button type="button" className="pin-seg-btn" aria-pressed={state.imageTool === "pen" ? "true" : "false"} onClick={() => controller.setImageTool("pen")}>{t("mode.imagePen")}</button>
        </>
      );
    }
    if (kind === "pdf" || kind === "office" || kind === "excel") {
      return <span className="pin-mode-tag" aria-label={t("mode.submodeLabel")}>{t(kind === "excel" ? "mode.cellRange" : "mode.text")}</span>;
    }
    return (
      <>
        <button type="button" className="pin-seg-btn" aria-pressed={state.subMode === "element" ? "true" : "false"} onClick={() => controller.setSubMode("element")}>{t("mode.element")}</button>
        <button type="button" className="pin-seg-btn" aria-pressed={state.subMode === "region" ? "true" : "false"} onClick={() => controller.setSubMode("region")}>{t("mode.region")}</button>
        <button type="button" className="pin-seg-btn" aria-pressed={state.subMode === "text" ? "true" : "false"} onClick={() => controller.setSubMode("text")}>{t("mode.text")}</button>
      </>
    );
  })();

  return (
    <div
      ref={barRef}
      className="pin-modebar"
      role="toolbar"
      aria-label={t("mode.barLabel")}
      data-pinpoint-modebar=""
      style={style}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button type="button" className="pin-icon-btn pin-modebar-grip" aria-label={t("mode.gripLabel")} title={t("mode.gripLabel")} onPointerDown={beginDrag}>
        <GripIcon size={14} />
      </button>
      <span className={"pin-modebar-status" + (state.paused ? " is-paused" : "")} role="status" aria-live="polite">
        {state.paused ? t("mode.paused") : t("mode.active", { count })}
      </span>
      <div className="pin-seg" role="group" aria-label={t("mode.submodeLabel")}>{subButtons}</div>
      <button type="button" className="pin-btn pin-btn-quiet" aria-pressed={state.pinsHidden ? "true" : "false"} onClick={() => controller.togglePinsHidden()}>
        {state.pinsHidden ? t("mode.showPins") : t("mode.hidePins")}
      </button>
      {kind === "browser" && site ? (
        <div className="pin-modebar-site" role="group" aria-label={t("mode.siteModes")}>
          <span className="pin-modebar-origin" title={site.origin}>{hostOf(site.origin)}</span>
          {!site.authorized ? (
            <>
              <span className="pin-modebar-muted">{t("mode.siteUnauthorized")}</span>
              <button type="button" className="pin-btn pin-btn-quiet" disabled={site.busy} onClick={() => void controller.setSiteEnabled(site.origin, true)}>
                {site.busy ? t("mode.siteAuthorizing") : t("mode.enableSite")}
              </button>
            </>
          ) : (
            <>
              <span className="pin-modebar-muted">{t("mode.siteEnabled", { label: declaration?.label || declaration?.id || hostOf(site.origin) })}</span>
              <div className="pin-seg" role="group" aria-label={t("mode.siteModes")}>
                <button type="button" className="pin-seg-btn" aria-pressed={site.activeModeId === null ? "true" : "false"} onClick={() => controller.selectSiteMode(null)}>{t("mode.siteStandard")}</button>
                {siteModes(declaration).map((mode) => (
                  <button key={mode.id} type="button" className="pin-seg-btn" aria-pressed={site.activeModeId === mode.id ? "true" : "false"}
                    onClick={() => controller.selectSiteMode(site.activeModeId === mode.id ? null : mode.id)}>
                    {mode.label || mode.id}
                  </button>
                ))}
              </div>
              {siteObjects(declaration).length > 0 ? (
                <div className="pin-seg" role="group" aria-label={t("mode.siteObjects")}>
                  {siteObjects(declaration).map((object) => (
                    <button key={object.id} type="button" className="pin-seg-btn" title={object.selector} onClick={() => void controller.selectSiteObject(object.id)}>
                      {object.label || object.id}
                    </button>
                  ))}
                </div>
              ) : null}
              <button type="button" className="pin-btn pin-btn-quiet" disabled={site.busy} onClick={() => void controller.setSiteEnabled(site.origin, false)}>
                {site.busy ? t("mode.siteAuthorizing") : t("mode.disableSite")}
              </button>
            </>
          )}
        </div>
      ) : null}
      <span className="pin-hint pin-modebar-hint">{t(kind === "image" ? "pins.imageHint" : kind === "excel" ? "pins.excelHint" : kind === "pdf" || kind === "office" ? "pins.textHint" : kind === "browser" ? "pins.browserHint" : "artifacts.htmlHint")}</span>
      <span className="pin-modebar-spacer" />
      {confirmDiscard ? (
        <span className="pin-modebar-confirm" role="alertdialog" aria-label={t("mode.discard")}>
          <span>{t("mode.discardConfirm", { n: count })}</span>
          <button type="button" className="pin-btn pin-btn-danger" onClick={() => { setConfirmDiscard(false); void controller.discardAll(); }}>{t("mode.discardConfirmYes")}</button>
          <button type="button" className="pin-btn" onClick={() => setConfirmDiscard(false)}>{t("mode.confirmCancel")}</button>
        </span>
      ) : (
        <button type="button" className="pin-btn pin-btn-quiet" disabled={count === 0} onClick={() => setConfirmDiscard(true)}>{t("mode.discard")}</button>
      )}
      <button type="button" className="pin-btn" onClick={() => void controller.exitMode()}>{t("mode.exit")}</button>
      <span className="pin-hint pin-modebar-hint">{t("mode.spaceHint")} · {t("mode.escHint")}</span>
    </div>
  );
}
