import React from "react";
import type { PinpointController } from "../controller";
import type { Translate } from "../types";

export const REPLY_INTERACTION_ID = "pinpoint-reply";

/** Selection action pill rendered inside DSH's conversation.chat.text-interaction surface. */
function ReplySelectionAction({ controller, props }: { controller: PinpointController; props: Record<string, unknown> }) {
  const t = (typeof props.t === "function" ? props.t : controller.t) as Translate;
  const readText = props.readText as (() => string | null) | undefined;
  const clearSelection = props.clearSelection as (() => void) | undefined;
  const dismiss = props.dismiss as (() => void) | undefined;
  const onClick = (event: React.MouseEvent) => {
    event.preventDefault();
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
