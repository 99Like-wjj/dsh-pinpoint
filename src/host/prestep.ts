import { randomUUID } from "node:crypto";
import type { ChatCardSource, PendingBatch, PinpointSettings, SiteAuthorization } from "../shared/protocol.ts";
import { buildAnnotationMessage, type AgentLike, type AttachmentsLike, type BuildMessageDeps, type LlmLike, type PinpointContentBlock } from "./message.ts";
import type { ShotStore } from "./shots.ts";
import type { LoggerLike } from "./types.ts";
import { createSafeLogger, errorCode, safeLogId } from "./types.ts";

export interface PreStepStoreLike {
  getPending(sessionId: string): Promise<PendingBatch | null>;
  getSettings(): Promise<PinpointSettings>;
  listSites(): Promise<SiteAuthorization[]>;
  consumePending(sessionId: string, snapshotId: string, revision: number): Promise<boolean>;
}

export interface PreStepPayloadLike {
  agent?: { id?: unknown; model?: AgentLike["model"] } | null;
  messages?: unknown[];
  turn?: number;
  step?: number;
  signal?: { throwIfAborted?: () => void } | null;
}

export interface PreStepDecisionLike {
  kind?: string;
  messages?: unknown[];
  [key: string]: unknown;
}

export type PreStepNext = () => Promise<PreStepDecisionLike>;
export type PreStepHandler = (payload: PreStepPayloadLike, next: PreStepNext) => Promise<PreStepDecisionLike>;

export interface PreStepDeps {
  store: PreStepStoreLike;
  shotStore: ShotStore;
  attachments?: AttachmentsLike | null;
  llm?: LlmLike | null;
  logger?: LoggerLike | null;
  now?: () => number;
  /** Resolve optional DSH services at send time (attachments / llm may mount after the plugin). */
  getService?: (name: string) => unknown;
  /** Test seam: override the message builder. */
  buildMessage?: typeof buildAnnotationMessage;
}

function resolveOptionalService<T>(deps: PreStepDeps, name: string, fallback: T | null | undefined): T | null {
  if (typeof deps.getService === "function") {
    try {
      const value = deps.getService(name);
      if (value) return value as T;
    } catch { /* fall through to the captured fallback */ }
  }
  return fallback ?? null;
}

export interface PinpointUserMessage {
  readonly id: string;
  readonly role: "user";
  readonly source: ChatCardSource;
  readonly content: PinpointContentBlock[];
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Reflect.ownKeys(value as object)) {
      const child = (value as unknown as Record<PropertyKey, unknown>)[key];
      if (child && typeof child === "object") deepFreeze(child);
    }
  }
  return value;
}

/** Create the immutable context user message appended in agent/pre-step. */
export function createPinpointUserMessage(source: ChatCardSource, content: PinpointContentBlock[]): PinpointUserMessage {
  const message: PinpointUserMessage = {
    id: randomUUID(),
    role: "user",
    source: structuredClone(source),
    content: structuredClone(content),
  };
  return deepFreeze(message);
}

function isOrdinaryUserMessage(message: unknown): boolean {
  if (!message || typeof message !== "object") return false;
  const source = (message as { source?: unknown }).source;
  return Boolean(source) && typeof source === "object" && (source as { kind?: unknown }).kind === "user";
}

/**
 * agent/pre-step hook: append the pending annotation snapshot once per ordinary user step.
 * The snapshot is consumed atomically (re-read + id/revision CAS + delete) before the message is returned.
 */
export function createPreStepHandler(deps: PreStepDeps): PreStepHandler {
  const log = createSafeLogger(deps.logger);
  const now = deps.now ?? Date.now;
  const buildMessage = deps.buildMessage ?? buildAnnotationMessage;

  return async function onPreStep(payload, next) {
    const decision = await next();
    if (!decision || decision.kind !== "enter" || !Array.isArray(decision.messages)) return decision;
    const messages = Array.isArray(payload?.messages) ? payload.messages : [];
    if (!messages.some(isOrdinaryUserMessage)) return decision;
    const sessionId = String(payload?.agent?.id ?? "").trim();
    if (!sessionId) return decision;

    let pending: PendingBatch | null = null;
    try {
      pending = await deps.store.getPending(sessionId);
    } catch (error) {
      log.warn(`[dsh-pinpoint] annotation read failed before step (session=${safeLogId(sessionId)}, error=${errorCode(error)})`);
      return decision;
    }
    if (!pending || pending.items.length === 0) return decision;

    try {
      payload?.signal?.throwIfAborted?.();
      const settings = await deps.store.getSettings();
      const sites = await deps.store.listSites();
      const attachments = resolveOptionalService<AttachmentsLike>(deps, "attachments", deps.attachments);
      const llm = resolveOptionalService<LlmLike>(deps, "llm", deps.llm);
      const buildDeps: BuildMessageDeps = {
        shotStore: deps.shotStore,
        attachments,
        llm,
        sites,
        now,
      };
      const built = await buildMessage(buildDeps, pending, settings, {
        agent: (payload?.agent ?? null) as AgentLike | null,
        shotStore: deps.shotStore,
        attachments,
        llm,
        sites,
        now,
      });
      payload?.signal?.throwIfAborted?.();
      const userMessage = createPinpointUserMessage(built.source, built.content);
      const consumed = await deps.store.consumePending(sessionId, pending.id, pending.revision);
      if (!consumed) {
        log.warn(`[dsh-pinpoint] annotation snapshot changed before send; skipped attaching (session=${safeLogId(sessionId)}, snapshot=${safeLogId(pending.id)}, count=${pending.items.length})`);
        return decision;
      }
      const shotIds: string[] = [];
      for (const item of pending.items) {
        if (item.screenshot?.id) shotIds.push(item.screenshot.id);
      }
      try {
        await deps.shotStore.removeShots(shotIds);
      } catch (error) {
        log.warn(`[dsh-pinpoint] screenshot cleanup after send failed (snapshot=${safeLogId(pending.id)}, count=${shotIds.length}, error=${errorCode(error)})`);
      }
      return { ...decision, messages: [...decision.messages, userMessage] };
    } catch (error) {
      log.warn(`[dsh-pinpoint] annotation attach failed; keeping pending annotations (session=${safeLogId(sessionId)}, snapshot=${safeLogId(pending.id)}, count=${pending.items.length}, error=${errorCode(error)})`);
      return decision;
    }
  };
}
