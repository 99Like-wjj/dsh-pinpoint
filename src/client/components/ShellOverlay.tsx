import React from "react";
import { createPortal } from "react-dom";
import type { PinpointController } from "../controller";
import type { PinpointState, Surface } from "../state";
import type { Translate } from "../types";
import { usePinpoint } from "../hooks";
import { pendingItems } from "../store";
import { itemTargetSummary } from "../surface";
import { ModeBar } from "./ModeBar";
import { EditorCard } from "./EditorCard";
import { PinIcon } from "./icons";
import { placeArtifactEntry, rectsEqual } from "../geometry";
import { visibleRectOf } from "../artifacts/dom";
import type { Rect } from "../../shared/protocol";

function unionRects(rects: Array<{ x: number; y: number; width: number; height: number }>): { x: number; y: number; width: number; height: number } | null {
  if (rects.length === 0) return null;
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const r of rects) { x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y); x2 = Math.max(x2, r.x + r.width); y2 = Math.max(y2, r.y + r.height); }
  return { x: x1, y: y1, width: Math.max(0, x2 - x1), height: Math.max(0, y2 - y1) };
}

function supportsCapture(surface: Surface | null): boolean {
  if (!surface || !surface.available) return false;
  if (surface.kind === "browser") return true;
  return surface.info.kind === "html" || surface.info.kind === "image";
}

function Stage({ controller, state, t }: { controller: PinpointController; state: PinpointState; t: Translate }) {
  const surface = state.surface;
  const stageRef = React.useRef<HTMLDivElement>(null);
  const capture = Boolean(surface && supportsCapture(surface) && state.mode === "annotate" && !state.paused && !state.editor);
  const paused = state.paused;
  const editorOpen = Boolean(state.editor);
  const surfaceKind = surface?.kind;
  const artifactKind = surface?.kind === "artifact" ? surface.info.kind : null;

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el || !capture) return;
    const onWheel = (event: WheelEvent) => {
      if (paused || editorOpen) return;
      if (artifactKind === "image") return;
      event.preventDefault();
      void controller.wheel(event.deltaX, event.deltaY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [capture, paused, editorOpen, artifactKind, controller]);

  if (!surface) return null;
  const sr = surface.visibleRect ?? surface.rect;
  const session = state.activeSessionId ? state.sessions[state.activeSessionId] : undefined;
  const items = pendingItems(session);
  const markers = state.pinsHidden ? [] : items.filter((item) => {
    const pin = state.pins[item.id];
    return Boolean(pin && pin.visible && pin.rect);
  });

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const target = event.target as Element | null;
    if (target && typeof target.closest === "function" && target.closest("[data-pin-marker]")) return;
    if (!capture) return;
    event.preventDefault();
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* noop */ }
    controller.pointerDown(event.clientX, event.clientY);
  };

  const drag = state.drag;
  const dragBox = drag && drag.dragging ? (() => {
    const x = Math.min(drag.start.x, drag.current.x) - sr.x;
    const y = Math.min(drag.start.y, drag.current.y) - sr.y;
    const width = Math.abs(drag.current.x - drag.start.x);
    const height = Math.abs(drag.current.y - drag.start.y);
    return { x, y, width, height };
  })() : null;

  const hoverBox = state.hover && !state.editor && !drag ? {
    x: state.hover.rect.x - sr.x, y: state.hover.rect.y - sr.y,
    width: state.hover.rect.width, height: state.hover.rect.height,
  } : null;
  const hoverLabelLeft = hoverBox ? Math.max(2, Math.min(sr.width - 140, hoverBox.x)) : 0;
  const hoverLabelTop = hoverBox ? Math.max(0, hoverBox.y - 24) : 0;
  const activeEditor = state.editor;
  const textRects = activeEditor?.draft.textAnchor?.rects;
  const docTextAnchor = surface.kind === "artifact" && (surface.info.kind === "pdf" || surface.info.kind === "office") && textRects && textRects.length > 0
    ? unionRects(textRects) : null;
  const fallbackAnchor = activeEditor?.anchorRect && (activeEditor.anchorRect.width >= 4 || activeEditor.anchorRect.height >= 4)
    ? activeEditor.anchorRect : null;
  const activeAnchor = docTextAnchor ?? fallbackAnchor;
  const selectedBox = activeAnchor ? {
    x: activeAnchor.x - sr.x, y: activeAnchor.y - sr.y,
    width: Math.max(2, activeAnchor.width), height: Math.max(2, activeAnchor.height),
  } : null;
  const sentFlash = state.highlightRect ? {
    x: state.highlightRect.x - sr.x, y: state.highlightRect.y - sr.y,
    width: Math.max(2, state.highlightRect.width), height: Math.max(2, state.highlightRect.height),
  } : null;

  const cursor = capture ? (surface.kind === "artifact" && surface.info.kind === "image" ? "crosshair" : state.subMode === "text" ? "text" : "crosshair") : "default";

  return React.createElement("div", {
    ref: stageRef,
    className: "pin-stage" + (capture ? " is-capture" : ""),
    "data-pinpoint-stage": "",
    "data-pinpoint-ui": "",
    style: { left: sr.x + "px", top: sr.y + "px", width: sr.width + "px", height: sr.height + "px", pointerEvents: capture ? "auto" : "none", cursor },
    onPointerDown,
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => { controller.pointerMove(event.clientX, event.clientY); },
    onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => {
      try { event.currentTarget.releasePointerCapture(event.pointerId); } catch { /* noop */ }
      void controller.pointerUp(event.clientX, event.clientY);
    },
    onPointerCancel: () => { controller.cancelDrag(); },
    onPointerLeave: () => { if (!controller.store.getSnapshot().drag) controller.clearHover(); },
  },
    selectedBox ? React.createElement("div", {
      className: "pin-selected-box",
      style: { left: selectedBox.x + "px", top: selectedBox.y + "px", width: Math.max(1, selectedBox.width) + "px", height: Math.max(1, selectedBox.height) + "px" },
      "aria-hidden": "true",
    }) : null,
    sentFlash ? React.createElement("div", {
      className: "pin-selected-box pin-sent-flash",
      style: { left: sentFlash.x + "px", top: sentFlash.y + "px", width: Math.max(1, sentFlash.width) + "px", height: Math.max(1, sentFlash.height) + "px" },
      "aria-hidden": "true",
    }) : null,
    hoverBox ? React.createElement("div", {
      className: "pin-hover-box" + (state.hover?.crossOrigin ? " is-cross-origin" : ""),
      style: { left: hoverBox.x + "px", top: hoverBox.y + "px", width: Math.max(1, hoverBox.width) + "px", height: Math.max(1, hoverBox.height) + "px" },
      "aria-hidden": "true",
    }) : null,
    hoverBox ? React.createElement("div", {
      className: "pin-hover-tag",
      style: { left: hoverLabelLeft + "px", top: hoverLabelTop + "px" },
      role: "status",
    }, state.hover?.label || "") : null,
    dragBox && drag?.mode === "pen" && drag.stroke ? React.createElement("svg", {
      className: "pin-pen-layer", width: sr.width, height: sr.height, "aria-hidden": "true",
    }, React.createElement("polyline", {
      points: drag.stroke.map((p) => (p.x - sr.x) + "," + (p.y - sr.y)).join(" "),
      fill: "none", stroke: "#ef4444", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round",
    })) : null,
    dragBox ? React.createElement("div", {
      className: "pin-drag-box" + (drag?.mode === "text" ? " is-text" : ""),
      style: { left: dragBox.x + "px", top: dragBox.y + "px", width: Math.max(1, dragBox.width) + "px", height: Math.max(1, dragBox.height) + "px" },
      "aria-hidden": "true",
    }, React.createElement("span", { className: "pin-drag-size" }, Math.round(dragBox.width) + " × " + Math.round(dragBox.height))) : null,
    markers.map((item) => {
      const pin = state.pins[item.id];
      if (!pin || !pin.rect) return null;
      const localX = pin.rect.x - sr.x;
      const localY = pin.rect.y - sr.y;
      const regionLike = item.kind === "region" || item.surfaceKind === "image-region";
      const summary = itemTargetSummary(item, t);
      const label = t("pins.markerLabel", { n: item.seq, summary });
      const highlight = state.highlightPinId === item.id || state.editor?.itemId === item.id;
      const strikeRects = pin.rects ?? [];
      return React.createElement(React.Fragment, { key: item.id },
        ...strikeRects.map((rect, index) => React.createElement("div", {
          key: "strike-" + index,
          className: "pin-strike-mark" + (highlight ? " is-highlight" : ""),
          style: {
            left: Math.round(rect.x - sr.x) + "px",
            top: Math.round(rect.y - sr.y + Math.max(1, rect.height * 0.55)) + "px",
            width: Math.max(2, Math.round(rect.width)) + "px",
          },
          "aria-hidden": "true",
        })),
        regionLike && (pin.rect.width > 2 || pin.rect.height > 2 || item.kind === "region")
          ? React.createElement("div", {
            className: "pin-region-mark" + (highlight ? " is-highlight" : ""),
            style: { left: localX + "px", top: localY + "px", width: Math.max(1, pin.rect.width) + "px", height: Math.max(1, pin.rect.height) + "px" },
            "aria-hidden": "true",
          }) : null,
        React.createElement("button", {
          type: "button",
          className: "pin-marker" + (highlight ? " is-highlight" : "") + (regionLike ? " is-region" : ""),
          style: {
            left: Math.max(0, regionLike ? localX - 10 : localX - 10) + "px",
            top: Math.max(0, regionLike ? localY - 10 : localY - 10) + "px",
          },
          "data-pin-marker": "",
          "data-pinpoint-ui": "",
          "aria-label": label,
          title: label,
          onClick: (event: React.MouseEvent) => { event.stopPropagation(); void controller.editItem(item.id); },
          onPointerDown: (event: React.PointerEvent) => { event.stopPropagation(); },
        }, String(item.seq)));
    }),
  );
}

function useVisiblePreviewRect(previewEl: Element | null, layoutRect: Rect | null): Rect | null {
  const [frame, setFrame] = React.useState<Rect | null>(null);
  const lx = layoutRect?.x;
  const ly = layoutRect?.y;
  const lw = layoutRect?.width;
  const lh = layoutRect?.height;
  React.useEffect(() => {
    if (!previewEl) {
      setFrame(null);
      return;
    }
    let raf = 0;
    const measure = (): void => {
      const next = visibleRectOf(previewEl, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });
      setFrame((prev) => (rectsEqual(prev, next) ? prev : next));
    };
    const schedule = (): void => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };
    measure();
    window.addEventListener("resize", schedule);
    document.addEventListener("scroll", schedule, true);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(schedule);
      try { observer.observe(previewEl); } catch { /* noop */ }
    }
    return () => {
      window.removeEventListener("resize", schedule);
      document.removeEventListener("scroll", schedule, true);
      try { observer?.disconnect(); } catch { /* noop */ }
      if (raf) cancelAnimationFrame(raf);
    };
  }, [previewEl, lx, ly, lw, lh]);
  return frame;
}

function ArtifactEntry({ controller, state, t }: { controller: PinpointController; state: PinpointState; t: Translate }) {
  const artifactSurface = state.surface?.kind === "artifact" ? state.surface : null;
  const measuredFrame = useVisiblePreviewRect(artifactSurface?.info.previewEl ?? null, artifactSurface?.rect ?? null);
  const visibleFrame = artifactSurface?.visibleRect ?? measuredFrame;
  if (state.mode !== "off") return null;
  const unsupported = state.unsupportedPreview;
  if (unsupported && !state.surface) {
    return React.createElement("div", {
      className: "pin-unsupported-inline",
      role: "status",
      style: {
        left: Math.max(8, unsupported.rect.x + 8) + "px",
        top: Math.max(8, unsupported.rect.y + Math.min(unsupported.rect.height - 34, 240)) + "px",
      },
    }, t(unsupported.reasonKey));
  }
  const surface = state.surface;
  if (!surface || surface.kind !== "artifact") return null;
  if (!visibleFrame) return null;
  const position = placeArtifactEntry(visibleFrame, { width: window.innerWidth, height: window.innerHeight });
  const reason = surface.unavailableReason;
  return React.createElement(React.Fragment, null,
    !surface.available && reason ? React.createElement("div", {
      className: "pin-unsupported-inline",
      role: "status",
      style: { right: position.right + "px", bottom: (position.bottom + 40) + "px" },
    }, t(reason)) : null,
    React.createElement("button", {
      type: "button",
      className: "pin-artifact-annotate",
      style: { right: position.right + "px", bottom: position.bottom + "px" },
      "data-pinpoint-ui": "",
      "aria-pressed": "false",
      disabled: !surface.available,
      title: surface.available ? t("tool.enter") : t(reason || "artifacts.unsupported"),
      onClick: () => { void controller.toggleMode(); },
    }, React.createElement(PinIcon, { size: 12 }), React.createElement("span", null, t("tool.annotate"))),
  );
}

function OverlayBody({ controller, state }: { controller: PinpointController; state: PinpointState }) {
  const t = controller.t;
  return React.createElement("div", { className: "pin-portal-root", "data-pinpoint-ui": "" },
    React.createElement(Stage, { controller, state, t }),
    React.createElement(ArtifactEntry, { controller, state, t }),
    state.mode === "annotate" && state.surface ? React.createElement(ModeBar, { controller, state, t }) : null,
    state.editor && (state.editor.draft.surfaceKind === "reply-text" || state.surface)
      ? React.createElement(EditorCard, { key: state.editor.itemId || "new-editor", controller, editor: state.editor, surface: state.surface, t })
      : null,
    state.surfaceNotice ? React.createElement("div", { className: "pin-surface-notice", role: "status" }, state.surfaceNotice) : null,
    state.toast ? React.createElement("div", {
      className: "pin-toast is-" + state.toast.kind,
      role: state.toast.kind === "error" ? "alert" : "status",
      "aria-live": state.toast.kind === "error" ? "assertive" : "polite",
    }, state.toast.text) : null,
  );
}

export function createShellOverlay(controller: PinpointController) {
  return function ShellOverlaySlot(): React.ReactElement | null {
    const state = usePinpoint(controller);
    if (typeof document === "undefined" || !document.body) return null;
    return createPortal(React.createElement(OverlayBody, { controller, state }), document.body) as unknown as React.ReactElement;
  };
}
