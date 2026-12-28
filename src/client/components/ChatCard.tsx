import React from "react";
import type { PinpointController } from "../controller";
import type { Translate } from "../types";
import type { AnnotationItem, ChatCardItemSummary } from "../../shared/protocol";
import { CHAT_NODE_KIND, SOURCE_KIND } from "../../shared/protocol";
import { itemTargetSummary, itemTypeChip } from "../surface";
import { ChevronIcon, CommentIcon } from "./icons";

export interface ChatCardNodeData {
  items: ChatCardItemSummary[];
  fallbackText?: string;
  attachedImages?: number;
  skippedImages?: number;
  skipReason?: string;
  sessionId?: string;
  createdAt?: string;
  form?: string;
}

/**
 * Conversation Definition for sent annotation context messages. This is the real
 * DSH 0.4.0-rc.1 contract: kind/target/match/start/update/buildViewNode, with an
 * exclusive claim on the appended user/message carrying source.kind=dsh-pinpoint.
 */
export function createChatNodeDefinition() {
  return {
    kind: CHAT_NODE_KIND,
    target: "chat",
    match(event: any): { id: string; role: "start"; exclusive: true } | null {
      if (!event || event.type !== "user/message") return null;
      if (event.surfaceOp !== "append") return null;
      const source = event.data && event.data.source;
      if (!source || source.kind !== SOURCE_KIND) return null;
      return { id: String(event.data.id || source.snapshotId || event.seq), role: "start", exclusive: true };
    },
    start(_context: unknown, match: any): ChatCardNodeData {
      const event = match && match.event ? match.event : {};
      const data = event.data || {};
      const source = data.source || {};
      const content = Array.isArray(data.content) ? data.content : [];
      const images = content.filter((block: any) => block && block.type === "image").length;
      const items = Array.isArray(source.items) ? source.items : [];
      const fallbackText = content
        .filter((block: any) => block && block.type === "text" && typeof block.text === "string")
        .map((block: any) => String(block.text))
        .join("\n").trim();
      return {
        items,
        ...(fallbackText && items.length === 0 ? { fallbackText: fallbackText.slice(0, 8000) } : {}),
        attachedImages: images,
        skippedImages: typeof source.skippedImages === "number" ? source.skippedImages : 0,
        ...(typeof source.skipReason === "string" ? { skipReason: source.skipReason } : {}),
        ...(typeof source.sessionId === "string" ? { sessionId: source.sessionId } : {}),
        ...(typeof source.createdAt === "string" ? { createdAt: source.createdAt } : {}),
        ...(typeof source.form === "string" ? { form: source.form } : {}),
      };
    },
    update(context: any): ChatCardNodeData {
      return context.state;
    },
    buildViewNode(context: any): Record<string, unknown> | null {
      if (!context.state) return null;
      const start = context.start ?? (context.matches && context.matches[0]);
      const seq = start && start.event && typeof start.event.seq === "number" ? start.event.seq : 0;
      const location = (context.start && context.start.location) ?? (context.matches && context.matches[0] && context.matches[0].location) ?? { kind: "unresolved" };
      return {
        key: context.key,
        kind: CHAT_NODE_KIND,
        id: context.id,
        target: "chat",
        anchorSeq: seq,
        location,
        visibility: "visible",
        data: context.state,
        groupTree: "input",
      };
    },
  };
}

function ChatCard({ controller, node, sessionId, t }: { controller: PinpointController; node: any; sessionId?: string; t: Translate }) {
  const data: ChatCardNodeData = (node && node.data) || { items: [] };
  const items = Array.isArray(data.items) ? data.items : [];
  const [expanded, setExpanded] = React.useState(true);
  const bodyId = React.useId();
  React.useEffect(() => {
    if (!sessionId || items.length === 0) return undefined;
    controller.noteSentFromCard(sessionId, items);
    // The host consumes the pending snapshot in pre-step; refresh after the sent card mounts.
    // Retry once to cover the race where the first read happens before pre-step commits.
    void controller.refreshSession(sessionId);
    const retry = setTimeout(() => { void controller.refreshSession(sessionId); }, 600);
    return () => clearTimeout(retry);
  }, [sessionId, items, controller]);
  if (items.length === 0 && data.fallbackText) {
    return React.createElement("div", {
      className: "pin-chat-card",
      "data-pinpoint-ui": "",
      "data-pinpoint-source": "",
    },
      React.createElement("div", { className: "pin-chat-head" },
        React.createElement("span", { className: "pin-chat-icon", "aria-hidden": "true" }, React.createElement(CommentIcon, { size: 15 })),
        React.createElement("span", { className: "pin-chat-title" }, t("chat.fallbackTitle")),
      ),
      React.createElement("pre", { className: "pin-chat-fallback" }, data.fallbackText),
    );
  }
  if (items.length === 0) return null;
  const imageSummary = data.attachedImages
    ? t("chat.images", { count: data.attachedImages }) + (data.skippedImages ? " · " + t("chat.imagesOmitted", { count: data.skippedImages }) : "")
    : data.skippedImages ? t("chat.imagesOmitted", { count: data.skippedImages }) : "";
  return React.createElement("div", {
    className: "pin-chat-card",
    "data-pinpoint-ui": "",
    "data-pinpoint-chat-card": "",
    "data-pinpoint-source": "",
  },
    React.createElement("div", { className: "pin-chat-head" },
      React.createElement("button", {
        type: "button", className: "pin-chat-head-main",
        "aria-expanded": expanded ? "true" : "false", "aria-controls": bodyId,
        onClick: () => setExpanded((v) => !v),
      },
        React.createElement("span", { className: "pin-chat-icon", "aria-hidden": "true" }, React.createElement(CommentIcon, { size: 15 })),
        React.createElement("span", { className: "pin-chat-title" }, t("chat.title", { count: items.length })),
        React.createElement("span", { className: "pin-att-sub" }, t("chat.subtitle")),
        imageSummary ? React.createElement("span", { className: "pin-hint" }, imageSummary) : null,
      ),
      React.createElement("button", {
        type: "button", className: "pin-icon-btn",
        "aria-expanded": expanded ? "true" : "false", "aria-controls": bodyId,
        "aria-label": t("chat.toggle"), title: t("chat.toggle"),
        onClick: () => setExpanded((v) => !v),
      }, React.createElement(ChevronIcon, { size: 12, open: expanded })),
    ),
    expanded ? React.createElement("ul", { id: bodyId, className: "pin-chat-list" },
      items.map((item, index) => {
        const seq = item.seq || index + 1;
        const summary = itemTargetSummary(item as AnnotationItem, t);
        const chip = itemTypeChip(item);
        const comment = item.comment || (item.tweaks && item.tweaks.length ? t("editor.tweaksOnly", { n: item.tweaks.length }) : "");
        return React.createElement("li", { key: item.id || String(index), className: "pin-chat-row-item" },
          React.createElement("button", {
            type: "button",
            className: "pin-chat-row",
            "aria-label": t("chat.locateLabel", { n: seq }) + " · " + comment,
            title: t("chat.locate"),
            onClick: () => { void controller.locateItem(item); },
          },
            // Sent screenshots are removed from the cache after sending; use a stable placeholder
            // instead of requesting a deleted shot URL.
            React.createElement("span", { className: "pin-att-thumb is-placeholder", "aria-hidden": "true" }, React.createElement(CommentIcon, { size: 18 })),
            React.createElement("span", { className: "pin-chat-row-main" },
              React.createElement("span", { className: "pin-chat-row-meta" },
                React.createElement("span", { className: "pin-chat-seq", "aria-hidden": "true" }, "#" + seq),
                React.createElement("span", { className: "pin-kind-chip" }, chip),
                item.siteExtension ? React.createElement("span", { className: "pin-chip is-muted" }, t("chat.siteTag")) : null,
                item.tweaks && item.tweaks.length ? React.createElement("span", { className: "pin-chip is-muted" }, t("chat.adjustCount", { n: item.tweaks.length })) : null,
                item.selectedText && item.kind !== "text" ? React.createElement("span", { className: "pin-chip is-muted" }, t("chat.selectedText")) : null,
              ),
              React.createElement("span", { className: "pin-att-comment" }, comment),
              React.createElement("span", { className: "pin-att-target" }, summary),
            ),
            React.createElement("span", { className: "pin-chat-locate", "aria-hidden": "true" }, t("chat.locate")),
          ),
        );
      }),
    ) : null,
  );
}

export function createChatCard(controller: PinpointController) {
  return function ChatAnnotationCardSlot(props: Record<string, unknown>): React.ReactElement | null {
    const sessionId = typeof props.sessionId === "string" ? props.sessionId : undefined;
    const node = props.node;
    const t = (typeof props.t === "function" ? props.t : controller.t) as Translate;
    return React.createElement(ChatCard, { controller, node, sessionId, t });
  };
}
