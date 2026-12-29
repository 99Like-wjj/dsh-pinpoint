import React from "react";
import type { PinpointController } from "../controller";
import type { EditorState, DraftTarget } from "../state";
import type { Translate } from "../types";
import { hasAdjustChanges } from "../adjust";
import { placeAnchoredCard } from "../geometry";
import { isImeComposing, modifierKeyLabel } from "../../platform/shortcuts";
import { draftTypeChip } from "../surface";
import { AdjustPanel } from "./AdjustPanel";
import { AdjustIcon, CloseIcon, TrashIcon } from "./icons";
import type { Surface } from "../state";

function placementAnchor(editor: EditorState, surface: Surface | null) {
  const rects = editor.draft.textAnchor?.rects;
  if (surface?.kind === "artifact" && (surface.info.kind === "pdf" || surface.info.kind === "office") && rects && rects.length > 0) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const r of rects) { x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y); x2 = Math.max(x2, r.x + r.width); y2 = Math.max(y2, r.y + r.height); }
    return { x: x1, y: y1, width: Math.max(1, x2 - x1), height: Math.max(1, y2 - y1) };
  }
  return editor.anchorRect ?? { x: 200, y: 140, width: 0, height: 0 };
}

function kindLabel(draft: DraftTarget, t: Translate): string {
  if (draft.surfaceKind === "reply-text") return t("chat.kindReplyText");
  switch (draft.targetKind) {
    case "element": return t("chat.kindElement");
    case "region": return t("chat.kindRegion");
    case "text": return t("chat.kindText");
    case "cell-range": return t("chat.kindCellRange");
    default: return "";
  }
}

function editorTitle(draft: DraftTarget, t: Translate): string {
  if (draft.surfaceKind === "reply-text") return t("editor.titleReply");
  switch (draft.targetKind) {
    case "region": return t(draft.artifact?.kind === "image" ? "editor.titleImage" : "editor.titleRegion");
    case "text": return t("editor.titleText");
    case "cell-range": return t("editor.titleCellRange");
    default: return t("editor.titleElement");
  }
}

export function EditorCard({ controller, editor, surface, t }: { controller: PinpointController; editor: EditorState; surface: Surface | null; t: Translate }) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const taRef = React.useRef<HTMLTextAreaElement>(null);
  const [pos, setPos] = React.useState<{ left: number; top: number } | null>(null);
  const draft = editor.draft;
  const adjust = editor.adjust;
  const dirty = Boolean(adjust && hasAdjustChanges(adjust));
  const canSave = !editor.saving && (editor.comment.trim().length > 0 || dirty);

  React.useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    try {
      ta.focus({ preventScroll: true });
      const len = ta.value.length;
      ta.setSelectionRange(len, len);
    } catch { /* noop */ }
  }, []);

  React.useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const update = () => {
      const anchor = placementAnchor(editor, surface);
      const rect = el.getBoundingClientRect();
      const size = { width: Math.max(rect.width, 340), height: Math.max(rect.height, 190) };
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      const sr = surface?.visibleRect ?? surface?.rect;
      const pane = sr ? {
        x: Math.max(0, sr.x), y: Math.max(0, sr.y),
        width: Math.max(0, Math.min(viewport.width, sr.x + sr.width) - Math.max(0, sr.x)),
        height: Math.max(0, Math.min(viewport.height, sr.y + sr.height) - Math.max(0, sr.y)),
      } : null;
      const inPane = pane && pane.width >= size.width + 28 && pane.height >= 160;
      const bounds = inPane ? pane : { x: 0, y: 0, ...viewport };
      const localAnchor = { ...anchor, x: anchor.x - bounds.x, y: anchor.y - bounds.y };
      const local = placeAnchoredCard(localAnchor, size, { width: bounds.width, height: bounds.height }, 14, 12);
      const p = { x: local.x + bounds.x, y: local.y + bounds.y };
      setPos((prev) => (prev && prev.left === p.x && prev.top === p.y ? prev : { left: p.x, top: p.y }));
    };
    update();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      try { ro.observe(el); } catch { /* noop */ }
    }
    window.addEventListener("resize", update);
    return () => { ro?.disconnect(); window.removeEventListener("resize", update); };
  }, [editor.anchorRect, editor.adjustOpen, editor.error, editor.saving, editor.comment.length, surface?.kind, surface?.rect.x, surface?.rect.y, surface?.rect.width, surface?.rect.height, surface?.visibleRect?.x, surface?.visibleRect?.y, surface?.visibleRect?.width, surface?.visibleRect?.height]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      void controller.closeEditor();
      return;
    }
    if (event.key === "Enter" && !event.shiftKey) {
      if (isImeComposing(event.nativeEvent)) return;
      event.preventDefault();
      void controller.saveEditor();
    }
  };

  const targetSummary = draft.summary || draft.label;
  const chip = draftTypeChip(draft);
  const kind = kindLabel(draft, t);

  return (
    <div
      ref={cardRef}
      className="pin-editor"
      role="dialog"
      aria-modal="false"
      aria-label={editorTitle(draft, t)}
      data-pinpoint-editor=""
      style={{ left: pos ? pos.left : -9999, top: pos ? pos.top : -9999 }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="pin-editor-head">
        <div className="pin-editor-heading">
          <span className="pin-kind-chip" title={kind}>{chip}</span>
          <span className="pin-editor-target-text" title={targetSummary}>{targetSummary}</span>
        </div>
        <button type="button" className="pin-icon-btn pin-editor-close" aria-label={t("editor.cancel")} title={t("editor.cancel")} onClick={() => void controller.closeEditor()}>
          <CloseIcon size={14} />
        </button>
      </div>
      {draft.siteExtension ? (
        <div className="pin-editor-meta-line" title={draft.siteExtension.label || draft.siteExtension.extensionId}>
          {t("editor.targetSiteObject")} · {draft.siteExtension.label || draft.siteExtension.objectId || draft.siteExtension.modeId || draft.siteExtension.extensionId}
        </div>
      ) : null}
      {draft.selectedText ? (
        <div className="pin-editor-selected" title={draft.selectedText}>
          <span className="pin-editor-quote">{draft.selectedText}</span>
        </div>
      ) : null}
      {editor.error ? <div className="pin-editor-error" role="alert">{editor.error}</div> : null}
      <textarea
        ref={taRef}
        className="pin-editor-textarea"
        value={editor.comment}
        maxLength={4000}
        rows={3}
        placeholder={t("editor.placeholder")}
        aria-label={t("editor.placeholder")}
        title={t("editor.saveHint") + " · " + modifierKeyLabel() + "+Enter"}
        disabled={editor.saving}
        onChange={(e) => controller.setEditorComment(e.currentTarget.value)}
        onKeyDown={onKeyDown}
      />
      {editor.comment.length > 3600 ? <div className="pin-editor-meta"><span className="pin-hint">{editor.comment.length}/4000</span></div> : null}
      {editor.adjustOpen && adjust ? <AdjustPanel controller={controller} editor={editor} t={t} /> : null}
      <div className="pin-editor-foot">
        {editor.itemId ? (
          <button type="button" className="pin-icon-btn pin-danger-icon pin-editor-delete" aria-label={t("editor.delete")} title={t("editor.delete")} disabled={editor.saving} onClick={() => void controller.deleteEditorItem()}>
            <TrashIcon size={16} />
          </button>
        ) : null}
        <button
          type="button"
          className="pin-btn pin-btn-quiet pin-editor-adjust-btn"
          aria-expanded={editor.adjustOpen ? "true" : "false"}
          disabled={!adjust}
          title={adjust ? t("editor.adjust") : t("editor.adjustUnsupported")}
          onClick={() => controller.toggleEditorAdjust()}
        >
          <AdjustIcon size={14} />
          {editor.adjustOpen ? t("editor.adjustClose") : t("editor.adjust")}
          {dirty && adjust ? <span className="pin-badge-dot" aria-hidden="true" /> : null}
        </button>
        <span className="pin-editor-spacer" />
        <button type="button" className="pin-btn pin-btn-quiet" disabled={editor.saving} onClick={() => void controller.closeEditor()}>{t("editor.cancel")}</button>
        <button type="button" className="pin-btn pin-btn-primary" disabled={!canSave} aria-busy={editor.saving ? "true" : undefined} onClick={() => void controller.saveEditor()}>
          {editor.saving ? t("editor.saving") : t("editor.save")}
        </button>
      </div>
      <span className="pin-sr-only">{editorTitle(draft, t)} · {kind} · {t("editor.saveHint")}</span>
    </div>
  );
}
