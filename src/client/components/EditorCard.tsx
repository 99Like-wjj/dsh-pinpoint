import React from "react";
import type { PinpointController } from "../controller";
import type { EditorState, DraftTarget } from "../state";
import type { Translate } from "../types";
import { hasAdjustChanges } from "../adjust";
import { placeAnchoredCard } from "../geometry";
import { isImeComposing, modifierKeyLabel } from "../../platform/shortcuts";
import { AdjustPanel } from "./AdjustPanel";
import { CloseIcon, TrashIcon } from "./icons";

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

export function EditorCard({ controller, editor, t }: { controller: PinpointController; editor: EditorState; t: Translate }) {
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
      const anchor = editor.anchorRect ?? { x: 200, y: 140, width: 0, height: 0 };
      const rect = el.getBoundingClientRect();
      const size = { width: Math.max(rect.width, 340), height: Math.max(rect.height, 200) };
      const p = placeAnchoredCard(anchor, size, { width: window.innerWidth, height: window.innerHeight }, 10, 10);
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
  }, [editor.anchorRect, editor.adjustOpen, editor.error, editor.saving, editor.comment.length]);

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
          <span className="pin-editor-title">{editorTitle(draft, t)}</span>
          <span className="pin-chip">{kindLabel(draft, t)}</span>
        </div>
        <button type="button" className="pin-icon-btn" aria-label={t("editor.cancel")} title={t("editor.cancel")} onClick={() => void controller.closeEditor()}>
          <CloseIcon size={12} />
        </button>
      </div>
      <div className="pin-editor-target">
        <span className="pin-editor-target-label">{t("editor.target")}</span>
        <span className="pin-editor-target-text" title={targetSummary}>{targetSummary}</span>
      </div>
      {draft.selectedText ? (
        <div className="pin-editor-selected" title={draft.selectedText}>
          <span className="pin-editor-target-label">{t("editor.selectedText")}</span>
          <span className="pin-editor-quote">{draft.selectedText}</span>
        </div>
      ) : null}
      {draft.siteExtension ? (
        <div className="pin-editor-target">
          <span className="pin-editor-target-label">{t("editor.targetSiteObject")}</span>
          <span className="pin-editor-target-text">{draft.siteExtension.label || draft.siteExtension.objectId || draft.siteExtension.modeId || draft.siteExtension.extensionId}</span>
        </div>
      ) : null}
      {editor.error ? <div className="pin-editor-error" role="alert">{editor.error}</div> : null}
      <textarea
        ref={taRef}
        className="pin-editor-textarea"
        value={editor.comment}
        maxLength={4000}
        rows={4}
        placeholder={t("editor.placeholder")}
        aria-label={t("editor.placeholder")}
        disabled={editor.saving}
        onChange={(e) => controller.setEditorComment(e.currentTarget.value)}
        onKeyDown={onKeyDown}
      />
      <div className="pin-editor-meta">
        <span className="pin-hint" title={t("keyboard.modifier")}>{t("editor.saveHint")} · {modifierKeyLabel()}+Enter</span>
        {editor.comment.length > 3600 ? <span className="pin-hint">{editor.comment.length}/4000</span> : null}
      </div>
      {editor.adjustOpen && adjust ? <AdjustPanel controller={controller} editor={editor} t={t} /> : null}
      <div className="pin-editor-foot">
        {editor.itemId ? (
          <button type="button" className="pin-btn pin-btn-danger" disabled={editor.saving} onClick={() => void controller.deleteEditorItem()}>
            <TrashIcon size={11} /> {t("editor.delete")}
          </button>
        ) : null}
        <span className="pin-editor-spacer" />
        <button
          type="button"
          className="pin-btn pin-btn-quiet"
          aria-expanded={editor.adjustOpen ? "true" : "false"}
          disabled={!adjust}
          title={adjust ? t("editor.adjust") : t("editor.adjustUnsupported")}
          onClick={() => controller.toggleEditorAdjust()}
        >
          {editor.adjustOpen ? t("editor.adjustClose") : t("editor.adjust")}
          {dirty && adjust ? <span className="pin-badge-dot" aria-hidden="true" /> : null}
        </button>
        <button type="button" className="pin-btn" disabled={editor.saving} onClick={() => void controller.closeEditor()}>{t("editor.cancel")}</button>
        <button type="button" className="pin-btn pin-btn-primary" disabled={!canSave} aria-busy={editor.saving ? "true" : undefined} onClick={() => void controller.saveEditor()}>
          {editor.saving ? t("editor.saving") : t("editor.save")}
        </button>
      </div>
    </div>
  );
}
