import { API_PREFIX, LIMITS } from "../shared/protocol.ts";
import { resolveDataPaths } from "../platform/host.ts";
import { GUIDANCE_TEXT } from "./guidance.ts";
import type { AttachmentsLike, LlmLike } from "./message.ts";
import { createPreStepHandler, type PreStepDecisionLike, type PreStepHandler, type PreStepPayloadLike } from "./prestep.ts";
import { createRouteHandler, type ConnectionProvider, type PinpointRouteHandler } from "./route.ts";
import { ShotStore, type CleanupResult } from "./shots.ts";
import { createPendingStore, type PendingStore } from "./store.ts";
import type { ConnectionLike, LoggerLike, StorageDomainLike } from "./types.ts";
import { createSafeLogger, errorCode } from "./types.ts";

export { createPendingStore, PINPOINT_DOMAIN_SPEC, PINPOINT_DOMAIN_NAME, PINPOINT_DOMAIN_VERSION } from "./store.ts";
export type { PendingStore, PendingSaveResult, PendingDeleteResult, StorageMode, CreatePendingStoreOptions, SavePendingInput } from "./store.ts";
export { ShotStore, decodeShotUpload, detectShotMediaType, parseImageDimensions, ShotUploadError, SHOT_ID_RE, SHOT_FILE_RE } from "./shots.ts";
export type { ShotMediaType, DecodedShotUpload, CleanupResult } from "./shots.ts";
export { buildAnnotationMessage, escapeEvidence } from "./message.ts";
export type { AttachmentsLike, LlmLike, AgentLike, BuiltAnnotationMessage, BuildMessageDeps, BuildMessageOptions, PinpointContentBlock } from "./message.ts";
export { createPreStepHandler, createPinpointUserMessage } from "./prestep.ts";
export type { PreStepHandler, PreStepPayloadLike, PreStepDecisionLike, PinpointUserMessage } from "./prestep.ts";
export { createRouteHandler, RouteError } from "./route.ts";
export type { PinpointRouteHandler, RequestLike, ResponseLike, RouteDeps, ConnectionProvider } from "./route.ts";
export { GUIDANCE_TEXT, buildGuidanceText } from "./guidance.ts";
export { resolveAuthorizedExtension, getSiteAuthorization, stripUnauthorizedSiteExtensions } from "./site-auth.ts";
export type { SiteListLike } from "./site-auth.ts";
export type { LoggerLike, StorageDomainLike, ConnectionLike, KvTableLike, DomainLike } from "./types.ts";

export interface SystemPromptSection { name: string; order: number; text: string; }
export interface SystemPromptLike { section(section: SystemPromptSection): (() => void) | void; }
export interface WebServerLike { register(route: unknown): (() => void) | void; }

export interface ContextLike {
  get?(name: string): unknown;
  on?(event: string, listener: (...args: unknown[]) => unknown): (() => void) | void;
  effect?(callback: () => (() => unknown) | void): unknown;
  /** Cordis optional dependency injection: callback runs when all named services are available. */
  inject?(deps: string[], callback: (scope: unknown) => unknown): unknown;
  logger?: LoggerLike;
}

export interface PinpointHostRoute {
  kind: "prefix";
  path: string;
  auth: "required";
  handler: PinpointRouteHandler;
}

export interface CreatePinpointHostOptions {
  storageDomain?: StorageDomainLike | null;
  connection?: ConnectionProvider;
  attachments?: AttachmentsLike | null;
  llm?: LlmLike | null;
  logger?: LoggerLike | null;
  now?: () => number;
  /** Override the screenshot cache root (tests); defaults to DSH_HOME/pinpoint/shots. */
  shotsDir?: string;
  /** Resolve optional services at send time (attachments / llm may mount after the plugin). */
  getService?: (name: string) => unknown;
}

export interface PinpointHost {
  readonly store: PendingStore;
  readonly shotStore: ShotStore;
  readonly route: PinpointHostRoute;
  readonly handler: PinpointRouteHandler;
  readonly onPreStep: PreStepHandler;
  readonly cleanupStartup: () => Promise<CleanupResult>;
  readonly close: () => Promise<void>;
}

/** Build the host without a Cordis context. All services are optional. */
export async function createPinpointHost(options: CreatePinpointHostOptions = {}): Promise<PinpointHost> {
  const now = options.now ?? Date.now;
  const log = createSafeLogger(options.logger);
  const shotsDir = options.shotsDir ?? resolveDataPaths().shotsDir;
  const shotStore = new ShotStore({ shotsDir, now, logger: options.logger });
  await shotStore.init();
  const store = await createPendingStore({ storageDomain: options.storageDomain, logger: options.logger, now });
  const handler = createRouteHandler({ store, shotStore, connection: options.connection, logger: options.logger, now });
  const onPreStep = createPreStepHandler({ store, shotStore, attachments: options.attachments, llm: options.llm, logger: options.logger, now, getService: options.getService });
  const route: PinpointHostRoute = { kind: "prefix", path: API_PREFIX, auth: "required", handler };
  return {
    store,
    shotStore,
    route,
    handler,
    onPreStep,
    async cleanupStartup() {
      try {
        const valid = await store.pendingShotIds();
        return await shotStore.cleanupOrphans(valid, { now: now(), retentionMs: LIMITS.retainedShotMs, orphanGraceMs: 60 * 60 * 1000 });
      } catch (error) {
        log.warn(`[dsh-pinpoint] startup screenshot cleanup failed (error=${errorCode(error)})`);
        return { removed: 0, kept: 0, ignored: 0 };
      }
    },
    async close() { await store.close(); },
  };
}

function readService(ctx: ContextLike | null | undefined, name: string): unknown {
  try {
    if (ctx && typeof ctx.get === "function") return ctx.get(name) ?? null;
  } catch { /* service lookup must not break plugin startup */ }
  return null;
}

export const inject: string[] = [];

/** Read a service from an injected child scope (Cordis ctx.get or direct service property). */
function serviceFromScope(scope: unknown, name: string): unknown {
  if (!scope || typeof scope !== "object") return null;
  const maybeGet = (scope as { get?: unknown }).get;
  if (typeof maybeGet === "function") {
    try {
      const value = (maybeGet as (key: string) => unknown).call(scope, name);
      if (value !== undefined && value !== null) return value;
    } catch { /* fall through to direct property access */ }
  }
  try { return (scope as Record<string, unknown>)[name] ?? null; } catch { return null; }
}

/** DSH Host plugin entry. All DSH services are optional and resolved through ctx.get or optional ctx.inject. */
export async function apply(ctx: ContextLike): Promise<void> {
  const log = createSafeLogger(ctx?.logger);
  const host = await createPinpointHost({
    storageDomain: readService(ctx, "storageDomain") as StorageDomainLike | null,
    connection: () => readService(ctx, "connection") as ConnectionLike | null,
    attachments: readService(ctx, "attachments") as AttachmentsLike | null,
    llm: readService(ctx, "llm") as LlmLike | null,
    logger: ctx?.logger,
    now: Date.now,
    getService: (name: string) => readService(ctx, name),
  });
  const webServer = readService(ctx, "webServer") as WebServerLike | null;
  const systemPrompt = readService(ctx, "systemPrompt") as SystemPromptLike | null;

  const setup = (): (() => Promise<void>) => {
    const disposers: Array<() => unknown> = [];
    let closed = false;
    const addDisposer = (dispose: unknown): void => {
      if (typeof dispose === "function") disposers.push(dispose as () => unknown);
    };
    const close = async (): Promise<void> => {
      if (closed) return;
      closed = true;
      for (const dispose of disposers.reverse()) {
        try {
          const result = dispose();
          if (result && typeof (result as PromiseLike<unknown>).then === "function") await result;
        } catch { /* already disposed */ }
      }
      try { await host.close(); } catch (error) { log.warn(`[dsh-pinpoint] store close failed (error=${errorCode(error)})`); }
    };

    const registerRoute = (ws: WebServerLike | null): (() => unknown) | undefined => {
      if (!ws || typeof ws.register !== "function") return undefined;
      const dispose = ws.register(host.route);
      return typeof dispose === "function" ? dispose : undefined;
    };
    const registerPrompt = (sp: SystemPromptLike | null): (() => unknown) | undefined => {
      if (!sp || typeof sp.section !== "function") return undefined;
      const dispose = sp.section({ name: "plugin:dsh-pinpoint", order: -96, text: GUIDANCE_TEXT });
      return typeof dispose === "function" ? dispose : undefined;
    };
    /** Optional late registration through Cordis ctx.inject; the child fiber owns the returned disposer. */
    const registerLate = (serviceName: string, ready: (scope: unknown) => unknown): void => {
      if (typeof ctx?.inject !== "function") return;
      try {
        const fiber = ctx.inject([serviceName], (scope: unknown) => {
          if (closed) return undefined;
          try {
            return ready(scope);
          } catch (error) {
            log.warn(`[dsh-pinpoint] late ${serviceName} registration failed (error=${errorCode(error)})`);
            return undefined;
          }
        });
        if (fiber && typeof fiber === "object") {
          const dispose = (fiber as { dispose?: unknown }).dispose;
          if (typeof dispose === "function") disposers.push(() => (dispose as () => unknown).call(fiber));
        } else if (typeof fiber === "function") {
          disposers.push(fiber as () => unknown);
        }
      } catch (error) {
        log.warn(`[dsh-pinpoint] ${serviceName} late registration failed (error=${errorCode(error)})`);
      }
    };

    if (!webServer || typeof webServer.register !== "function") {
      log.warn("[dsh-pinpoint] webServer unavailable; authenticated API routes are disabled for this session");
      registerLate("webServer", (scope) => {
        const ws = serviceFromScope(scope, "webServer") as WebServerLike | null;
        if (!ws || typeof ws.register !== "function") return undefined;
        const dispose = registerRoute(ws);
        if (typeof dispose === "function") log.info("[dsh-pinpoint] authenticated API routes registered after webServer became available");
        return dispose;
      });
    } else {
      try { addDisposer(registerRoute(webServer)); }
      catch (error) { log.warn(`[dsh-pinpoint] route registration failed (error=${errorCode(error)})`); }
    }

    if (!systemPrompt || typeof systemPrompt.section !== "function") {
      log.warn("[dsh-pinpoint] systemPrompt unavailable; guidance section was not registered");
      registerLate("systemPrompt", (scope) => {
        const sp = serviceFromScope(scope, "systemPrompt") as SystemPromptLike | null;
        if (!sp || typeof sp.section !== "function") return undefined;
        const dispose = registerPrompt(sp);
        if (typeof dispose === "function") log.info("[dsh-pinpoint] guidance section registered after systemPrompt became available");
        return dispose;
      });
    } else {
      try { addDisposer(registerPrompt(systemPrompt)); }
      catch (error) { log.warn(`[dsh-pinpoint] systemPrompt registration failed (error=${errorCode(error)})`); }
    }

    if (host.store.storageMode !== "durable") {
      registerLate("storageDomain", (scope) => {
        const facility = serviceFromScope(scope, "storageDomain") as StorageDomainLike | null;
        if (!facility || typeof facility.open !== "function") return undefined;
        return host.store.promoteStorage(facility).then(
          async (upgraded) => {
            if (!upgraded) return;
            log.info("[dsh-pinpoint] durable storage ready");
            // Orphan cleanup must see the durable pending references, so it runs only after promotion.
            await host.cleanupStartup();
          },
          (error) => { log.warn(`[dsh-pinpoint] storage promotion failed (error=${errorCode(error)})`); },
        );
      });
    }

    if (typeof ctx?.on !== "function") {
      log.warn("[dsh-pinpoint] context event API unavailable; agent/pre-step hook was not registered");
    } else {
      try {
        const listener = (payload: unknown, next: unknown): Promise<PreStepDecisionLike> =>
          host.onPreStep(payload as PreStepPayloadLike, next as () => Promise<PreStepDecisionLike>);
        const dispose = ctx.on("agent/pre-step", listener as (...args: unknown[]) => unknown);
        if (typeof dispose === "function") disposers.push(dispose);
      } catch (error) {
        log.warn(`[dsh-pinpoint] pre-step registration failed (error=${errorCode(error)})`);
      }
    }
    return close;
  };

  if (typeof ctx?.effect === "function") {
    try {
      ctx.effect(() => setup());
    } catch (error) {
      log.warn(`[dsh-pinpoint] lifecycle effect registration failed (error=${errorCode(error)})`);
      try { await host.close(); } catch { /* ignore */ }
      return;
    }
  } else {
    log.warn("[dsh-pinpoint] context effect API unavailable; host cleanup relies on context teardown");
    setup();
  }
  // With memory fallback (storageDomain not ready yet), defer orphan cleanup until a promotion succeeds:
  // otherwise startup cleanup would not know the durable pending shot references and could delete them.
  if (host.store.storageMode === "durable") await host.cleanupStartup();
}