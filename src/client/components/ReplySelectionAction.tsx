import React from "react";
import type { PinpointController } from "../controller";
import type { Translate } from "../types";
import { isReplySelectionInAssistant } from "../reply/reply-text";

export const REPLY_INTERACTION_ID = "pinpoint-reply";

/** Selection action pill rendered inside DSH's conversation.chat.text-interaction surface. */
function ReplySelectionAction({ controller, props }: { controller: PinpointController; props: Record<string, unknown> }) {
  const t = (typeof props.t === "function" ? props.t : controller.t) as Translate;
  const [inReply, setInReply] = React.useState<boolean>(() => isReplySelectionInAssistant());
  React.useEffect(() => {
    const sync = () => setInReply(isReplySelectionInAssistant());
    document.addEventListener("selectionchange", sync);
    window.addEventListener("mouseup", sync, true);
    window.addEventListener("keyup", sync, true);
    sync();
    return () => {
      document.removeEventListener("selectionchange", sync);
      window.removeEventListener("mouseup", sync, true);
      window.removeEventListener("keyup", sync, true);
    };
  }, []);
  const readText = props.readText as (() => string | null) | undefined;
  const clearSelection = props.clearSelection as (() => void) | undefined;
  const dismiss = props.dismiss as (() => void) | undefined;
  if (!inReply) return null;
  const onClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const text = readText ? readText() : null;
    if (text === null || text === undefined) { dismiss?.(); return; }
    const opened = controller.openReplySelectionFromCurrentSelection();
    clearSelection?.();
    dismiss?.();
    return opened;
  };
  return React.createElement("div", { className: "pin-reply-action-bar", "data-pinpoint-ui": "", "data-pinpoint-reply-action": "" },
    React.createElement("button", {
      type: "button",
      className: "pin-reply-action-btn",
      "aria-label": t("reply.actionLabel"),
      title: t("reply.actionLabel"),
      onPointerDown: (event: React.PointerEvent) => event.preventDefault(),
      onClick,
    }, t("reply.action")),
  );
}

export function createReplySelectionAction(controller: PinpointController) {
  return function ReplySelectionSlot(props: Record<string, unknown>): React.ReactElement {
    return React.createElement(ReplySelectionAction, { controller, props });
  };
}
