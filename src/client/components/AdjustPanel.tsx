import React from "react";
import type { PinpointController } from "../controller";
import type { EditorState } from "../state";
import type { Translate } from "../types";
import { ADJUST_PROPERTIES, changedAdjustProperties, hasAdjustChanges } from "../adjust";
import { TrashIcon } from "./icons";

const GROUPS = ["content", "typography", "color", "box", "layout"] as const;

export function AdjustPanel({ controller, editor, t }: { controller: PinpointController; editor: EditorState; t: Translate }) {
  const adjust = editor.adjust;
  const [lockAspect, setLockAspect] = React.useState(false);
  const baseId = React.useId();
  if (!adjust) return null;
  const changes = changedAdjustProperties(adjust);
  const changedSet = new Set(changes);

  const handleChange = (property: string, value: string) => {
    controller.adjustSet(property, value);
    if (lockAspect && (property === "width" || property === "height")) {
      const beforeW = parseFloat(adjust.before.width || "");
      const beforeH = parseFloat(adjust.before.height || "");
      const num = parseFloat(value);
      if (beforeW > 0 && beforeH > 0 && Number.isFinite(num)) {
        const other = property === "width" ? "height" : "width";
        const ratio = property === "width" ? beforeH / beforeW : beforeW / beforeH;
        controller.adjustSet(other, String(Math.round(num * ratio * 100) / 100) + "px");
      }
    }
  };

  return (
    <div className="pin-adjust" role="region" aria-label={t("adjust.title")}>
      <div className="pin-adjust-head">
        <span className="pin-adjust-count">{t("adjust.changedCount", { n: changes.length })}</span>
        <div className="pin-adjust-actions">
          <button type="button" className="pin-btn pin-btn-quiet" disabled={adjust.index <= 0} onClick={() => controller.adjustUndo()}>{t("adjust.undo")}</button>
          <button type="button" className="pin-btn pin-btn-quiet" disabled={adjust.index >= adjust.historyHistory.length - 1} onClick={() => controller.adjustRedo()}>{t("adjust.redo")}</button>
          <button type="button" className="pin-btn pin-btn-quiet" disabled={!hasAdjustChanges(adjust)} onClick={() => controller.adjustResetAll()}>{t("adjust.resetAll")}</button>
        </div>
      </div>
      <p className="pin-hint">{t("editor.adjustHint")}</p>
      <div className="pin-adjust-body">
        {GROUPS.map((group) => {
          const props = ADJUST_PROPERTIES.filter((p) => p.group === group);
          if (props.length === 0) return null;
          return (
            <fieldset key={group} className="pin-adjust-group">
              <legend>{t("adjust.group." + group)}</legend>
              {props.map((def) => {
                const id = baseId + "-" + def.id;
                const value = adjust.current[def.id] ?? "";
                const before = adjust.before[def.id] ?? "";
                const changed = changedSet.has(def.id);
                return (
                  <div key={def.id} className={"pin-adjust-row" + (changed ? " is-changed" : "")}>
                    <label htmlFor={id} className="pin-adjust-label" title={t("adjust.original", { value: before || "—" })}>
                      {t(def.labelKey)}
                      {changed ? <span className="pin-adjust-dot" aria-label={t("adjust.changed")} /> : null}
                    </label>
                    {def.kind === "select" ? (
                      <select id={id} className="pin-input pin-adjust-input" value={value} onChange={(e) => handleChange(def.id, e.currentTarget.value)}>
                        {(def.options ?? []).map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.labelKey ? t(opt.labelKey) : opt.value}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={id}
                        className="pin-input pin-adjust-input"
                        type="text"
                        value={value}
                        spellCheck={false}
                        placeholder={def.placeholder || before}
                        onChange={(e) => handleChange(def.id, e.currentTarget.value)}
                      />
                    )}
                    <button
                      type="button"
                      className="pin-icon-btn pin-adjust-reset"
                      disabled={!changed}
                      aria-label={t("adjust.resetProperty") + " · " + t(def.labelKey)}
                      title={t("adjust.resetProperty")}
                      onClick={() => controller.adjustResetProperty(def.id)}
                    >
                      <TrashIcon size={11} />
                    </button>
                  </div>
                );
              })}
              {group === "box" ? (
                <label className="pin-adjust-lock">
                  <input type="checkbox" checked={lockAspect} onChange={(e) => setLockAspect(e.currentTarget.checked)} />
                  <span>{t("adjust.lockAspect")}</span>
                </label>
              ) : null}
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}
