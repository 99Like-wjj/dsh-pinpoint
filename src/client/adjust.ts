import type { TweakChange } from "../shared/protocol";

export interface AdjustPropertyDef {
  id: string;
  labelKey: string;
  kind: "text" | "input" | "select";
  placeholder?: string;
  options?: { value: string; labelKey?: string }[];
  group: "content" | "typography" | "color" | "box" | "layout";
}

export const ADJUST_LIMIT = 500;

/** Adjustable properties (allowed by shared/sanitize cleanTweaks). */
export const ADJUST_PROPERTIES: readonly AdjustPropertyDef[] = [
  { id: "text", labelKey: "adjust.text", kind: "text", group: "content", placeholder: "…" },
  { id: "color", labelKey: "adjust.color", kind: "input", group: "color", placeholder: "#111827" },
  { id: "background-color", labelKey: "adjust.background", kind: "input", group: "color", placeholder: "transparent" },
  { id: "opacity", labelKey: "adjust.opacity", kind: "input", group: "color", placeholder: "1" },
  { id: "font-family", labelKey: "adjust.fontFamily", kind: "input", group: "typography", placeholder: "Inter, sans-serif" },
  { id: "font-size", labelKey: "adjust.fontSize", kind: "input", group: "typography", placeholder: "14px" },
  { id: "font-weight", labelKey: "adjust.fontWeight", kind: "select", group: "typography", options: [
    { value: "", labelKey: "adjust.unchanged" }, { value: "400" }, { value: "500" }, { value: "600" }, { value: "700" }, { value: "800" },
  ] },
  { id: "border-color", labelKey: "adjust.borderColor", kind: "input", group: "box", placeholder: "#d1d5db" },
  { id: "border-width", labelKey: "adjust.borderWidth", kind: "input", group: "box", placeholder: "1px" },
  { id: "border-radius", labelKey: "adjust.borderRadius", kind: "input", group: "box", placeholder: "8px" },
  { id: "padding", labelKey: "adjust.padding", kind: "input", group: "box", placeholder: "8px 12px" },
  { id: "margin", labelKey: "adjust.margin", kind: "input", group: "box", placeholder: "0 8px" },
  { id: "width", labelKey: "adjust.width", kind: "input", group: "box", placeholder: "auto" },
  { id: "height", labelKey: "adjust.height", kind: "input", group: "box", placeholder: "auto" },
  { id: "flex-direction", labelKey: "adjust.flexDirection", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" }, { value: "row" }, { value: "row-reverse" }, { value: "column" }, { value: "column-reverse" },
  ] },
  { id: "justify-content", labelKey: "adjust.justifyContent", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" }, { value: "flex-start" }, { value: "center" }, { value: "flex-end" }, { value: "space-between" }, { value: "space-around" }, { value: "space-evenly" },
  ] },
  { id: "align-items", labelKey: "adjust.alignItems", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" }, { value: "stretch" }, { value: "flex-start" }, { value: "center" }, { value: "flex-end" }, { value: "baseline" },
  ] },
  { id: "gap", labelKey: "adjust.gap", kind: "input", group: "layout", placeholder: "8px" },
  { id: "row-gap", labelKey: "adjust.rowGap", kind: "input", group: "layout", placeholder: "8px" },
  { id: "column-gap", labelKey: "adjust.columnGap", kind: "input", group: "layout", placeholder: "8px" },
];

export const ADJUST_PROPERTY_IDS: readonly string[] = ADJUST_PROPERTIES.map((p) => p.id);

export interface AdjustProvenance {
  selectorText?: string;
  sourceUrl?: string;
  sourceLine?: number;
}

export interface AdjustState {
  selector: string;
  before: Readonly<Record<string, string>>;
  current: Readonly<Record<string, string>>;
  historyHistory: readonly Readonly<Record<string, string>>[];
  index: number;
  provenance: Readonly<Record<string, AdjustProvenance>>;
  maxHistory: number;
}

export interface PreviewChange { property: string; value: string }

export function createAdjustState(
  selector: string,
  before: Record<string, string>,
  provenance: Record<string, AdjustProvenance> = {},
  maxHistory = 100,
): AdjustState {
  const clean: Record<string, string> = {};
  for (const id of ADJUST_PROPERTY_IDS) clean[id] = typeof before[id] === "string" ? before[id] : "";
  const snapshot = { ...clean };
  return { selector, before: clean, current: snapshot, historyHistory: [snapshot], index: 0, provenance, maxHistory };
}

function pushHistory(state: AdjustState, next: Record<string, string>): AdjustState {
  const trimmed = state.historyHistory.slice(0, state.index + 1);
  trimmed.push(next);
  while (trimmed.length > state.maxHistory) trimmed.shift();
  const index = trimmed.length - 1;
  return { ...state, current: next, historyHistory: trimmed, index };
}

export function setAdjustProperty(state: AdjustState, property: string, value: string): AdjustState {
  if (!ADJUST_PROPERTY_IDS.includes(property)) return state;
  const bounded = value.length > 4000 ? value.slice(0, 4000) : value;
  if ((state.current[property] ?? "") === bounded) return state;
  return pushHistory(state, { ...state.current, [property]: bounded });
}

export function undoAdjust(state: AdjustState): AdjustState {
  if (state.index <= 0) return state;
  const index = state.index - 1;
  return { ...state, index, current: state.historyHistory[index] as Record<string, string> };
}

export function redoAdjust(state: AdjustState): AdjustState {
  if (state.index >= state.historyHistory.length - 1) return state;
  const index = state.index + 1;
  return { ...state, index, current: state.historyHistory[index] as Record<string, string> };
}

export function resetAdjustProperty(state: AdjustState, property: string): AdjustState {
  if (!ADJUST_PROPERTY_IDS.includes(property)) return state;
  const before = state.before[property] ?? "";
  if ((state.current[property] ?? "") === before) return state;
  return pushHistory(state, { ...state.current, [property]: before });
}

export function resetAllAdjust(state: AdjustState): AdjustState {
  if (!hasAdjustChanges(state)) return state;
  return pushHistory(state, { ...state.before });
}

/** Clear the local history and return to the original values (cancel editor). */
export function cancelAdjust(state: AdjustState): AdjustState {
  const snapshot = { ...state.before };
  return { ...state, current: snapshot, historyHistory: [snapshot], index: 0 };
}

export function hasAdjustChanges(state: AdjustState): boolean {
  for (const id of ADJUST_PROPERTY_IDS) if ((state.current[id] ?? "") !== (state.before[id] ?? "")) return true;
  return false;
}

export function changedAdjustProperties(state: AdjustState): string[] {
  return ADJUST_PROPERTY_IDS.filter((id) => (state.current[id] ?? "") !== (state.before[id] ?? ""));
}

export function canUndoAdjust(state: AdjustState): boolean { return state.index > 0; }
export function canRedoAdjust(state: AdjustState): boolean { return state.index < state.historyHistory.length - 1; }

/** Full preview override set; the probe restores any property absent from this list. */
export function previewChanges(state: AdjustState): PreviewChange[] {
  const changes: PreviewChange[] = [];
  for (const id of changedAdjustProperties(state)) {
    changes.push({ property: id, value: state.current[id] ?? "" });
  }
  return changes;
}

function clampText(value: string): string {
  return value.length > ADJUST_LIMIT ? value.slice(0, ADJUST_LIMIT) : value;
}

/** Saved tweaks: only before -> after values, with provenance when the page could supply it. */
export function buildTweaks(state: AdjustState): TweakChange[] {
  const out: TweakChange[] = [];
  for (const id of changedAdjustProperties(state)) {
    const prov = state.provenance[id] ?? {};
    const tweak: TweakChange = {
      property: id,
      before: clampText(state.before[id] ?? ""),
      after: clampText(state.current[id] ?? ""),
    };
    if (prov.selectorText) tweak.selectorText = prov.selectorText;
    if (prov.sourceUrl) tweak.sourceUrl = prov.sourceUrl;
    if (typeof prov.sourceLine === "number" && prov.sourceLine > 0) tweak.sourceLine = prov.sourceLine;
    out.push(tweak);
  }
  return out;
}

/** Does thisAdjust state still contain unsaved changes to ask the user about? */
export function adjustDirty(state: AdjustState | null | undefined): boolean {
  return Boolean(state && hasAdjustChanges(state));
}
