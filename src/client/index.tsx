import React from "react";
import cssText from "./styles.css";
import { NS, dictionaries } from "./i18n";
import { PinpointController } from "./controller";
import { createShellOverlay } from "./components/ShellOverlay";
import { createAttachmentSlot } from "./components/AttachmentCard";
import { createChatCard, createChatNodeDefinition } from "./components/ChatCard";
import { createSettingsSection, PinpointSettingsIcon } from "./components/SettingsSection";
import { createOfficeFallback } from "./components/OfficeFallback";
import { createReplySelectionAction, REPLY_INTERACTION_ID } from "./components/ReplySelectionAction";
import { isReplySelectionInAssistant } from "./reply/reply-text";
import { CHAT_NODE_KIND, SOURCE_KIND } from "../shared/protocol";
import type { PinpointContext, SidebarRightLike } from "./types";

export const inject = ["slots", "locale"];

const STYLE_ID = "dsh-pinpoint-styles";

function mountStyles(): () => void {
  if (typeof document === "undefined") return () => undefined;
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    el.setAttribute("data-pinpoint-ui", "");
    document.head.appendChild(el);
  }
  el.textContent = cssText;
  return () => {
    try { el?.remove(); } catch { /* noop */ }
  };
}

function readService<T>(ctx: PinpointContext, name: string): T | undefined {
  try {
    const value = typeof ctx.get === "function" ? ctx.get(name) : (ctx as Record<string, unknown>)[name];
    return value ? value as T : undefined;
  } catch { return undefined; }
}

export function apply(ctx: PinpointContext): void {
  ctx.effect(() => mountStyles(), "dsh-pinpoint: styles");
  ctx.effect(() => ctx.locale.register(NS, dictionaries), "dsh-pinpoint: dictionaries");
  const t = ctx.locale.bind(NS);

  const sidebarRight = readService<SidebarRightLike>(ctx, "sidebarRight");
  const controller = new PinpointController({
    ctx, t,
    ...(sidebarRight ? { sidebarRight } : {}),
  });
  ctx.effect(() => {
    controller.installDom();
    return () => controller.dispose();
  }, "dsh-pinpoint: controller");

  // Optional service attachment: sidebarRight may appear after this plugin loads.
  if (typeof ctx.inject === "function") {
    ctx.inject(["sidebarRight"], (scope) => {
      const sr = readService<SidebarRightLike>(scope, "sidebarRight");
      if (sr) controller.attachSidebarRight(sr);
    });
  }

  // Root overlay: highlight box, selection box, markers, mode bar, anchored editor, toasts.
  ctx.slots.inject("shell.overlay", () => ctx.slots.register(
    { name: "shell.overlay", id: "dsh-pinpoint.overlay", order: 40, locale: NS },
    createShellOverlay(controller),
  ));

  // Pending-annotations card rendered at the top edge of the composer card.
  ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register(
    { name: "conversation.input.overlay", id: "dsh-pinpoint.attachments", order: 10, locale: NS },
    createAttachmentSlot(controller),
  ));

  // Settings section + navigation icon.
  ctx.slots.inject("settings.section", () => ctx.slots.register(
    { name: "settings.section", id: "dsh-pinpoint", label: () => t("settings.title"), order: 80, locale: NS },
    createSettingsSection(controller),
  ));
  ctx.slots.inject("settings.section.icon", () => ctx.slots.register(
    { name: "settings.section.icon", id: "dsh-pinpoint" },
    PinpointSettingsIcon as unknown as (props: Record<string, unknown>) => React.ReactElement,
  ));

  // Office native FrameForwarding hides host annotations and DOM text layers. Shadow it while Pinpoint
  // is enabled so DSH uses its official PDF/spreadsheet fallbacks that Pinpoint can annotate.
  ctx.slots.inject("sidebar.right.tab.document.office.native", () => ctx.slots.register(
    { name: "sidebar.right.tab.document.office.native", id: "dsh-pinpoint.office-fallback", priority: -1, locale: NS },
    createOfficeFallback(),
  ));

  // Conversation integrations: sent annotation cards + reply-text selection action.
  // Uses the real DSH 0.4.0-rc.1 faces: uiConversation.events.register / interactions.register,
  // conversation.chat.node (keyed) and conversation.chat.text-interaction (keyed).
  const registerConversation = (scope: PinpointContext) => {
    const ui = readService<{
      events?: { register(definition: unknown): () => void };
      interactions?: { register(definition: unknown): () => void };
    }>(scope, "uiConversation");
    if (!ui) return;
    const disposers: Array<() => void> = [];
    try {
      if (ui.events && typeof ui.events.register === "function") {
        disposers.push(ui.events.register(createChatNodeDefinition()));
      }
    } catch (error) {
      // An older/newer host without this contract must not break the plugin.
      console.error("[dsh-pinpoint] chat node definition registration failed", error instanceof Error ? error.message : "error");
    }
    try {
      disposers.push(scope.slots.inject("conversation.chat.node", () => scope.slots.register(
        { name: "conversation.chat.node", key: CHAT_NODE_KIND, locale: NS },
        createChatCard(controller),
      )));
    } catch (error) {
      console.error("[dsh-pinpoint] chat node slot registration failed", error instanceof Error ? error.message : "error");
    }
    try {
      if (ui.interactions && typeof ui.interactions.register === "function") {
        disposers.push(ui.interactions.register({
          id: REPLY_INTERACTION_ID,
          onInteraction(request: { trigger?: string; readText?: () => string | null; open?: () => void }) {
            if (request.trigger !== "selection") return;
            if (typeof request.readText === "function" && request.readText() === null) return;
            if (!isReplySelectionInAssistant()) return;
            if (typeof request.open === "function") request.open();
          },
        }));
      }
      disposers.push(scope.slots.inject("conversation.chat.text-interaction", () => scope.slots.register(
        { name: "conversation.chat.text-interaction", key: REPLY_INTERACTION_ID, locale: NS },
        createReplySelectionAction(controller),
      )));
      // The built-in quote surface owns text selections and exposes a public child list
      // for extra selection actions; render Pinpoint there for assistant reply selections.
      disposers.push(scope.slots.inject("conversation.chat.selection-actions", () => scope.slots.register(
        { name: "conversation.chat.selection-actions", id: "dsh-pinpoint.reply-action", order: 20, locale: NS },
        createReplySelectionAction(controller),
      )));
    } catch (error) {
      console.error("[dsh-pinpoint] reply text interaction registration failed", error instanceof Error ? error.message : "error");
    }
    if (typeof scope.effect === "function") {
      scope.effect(() => () => {
        for (const dispose of disposers.splice(0)) { try { dispose(); } catch { /* noop */ } }
      }, "dsh-pinpoint: conversation registrations");
    }
  };
  if (typeof ctx.inject === "function") {
    ctx.inject(["uiConversation"], (scope) => { registerConversation(scope); });
  } else {
    registerConversation(ctx);
  }
  void SOURCE_KIND;
}

export default { inject, apply };
