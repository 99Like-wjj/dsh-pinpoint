import { API_PREFIX, LIMITS, PINPOINT_VERSION, type AnnotationItem, type PendingBatch } from "../shared/protocol.ts";
import { isRecord, PinpointValidationError, sanitizeItems } from "../shared/sanitize.ts";
import { resolveAuthorizedExtension } from "./site-auth.ts";
import { decodeShotUpload, SHOT_ID_RE, ShotUploadError, type ShotStore } from "./shots.ts";
import { validateBatchId, validateSessionId, type PendingStore } from "./store.ts";
import type { ConnectionLike, LoggerLike } from "./types.ts";
import { createSafeLogger, errorCode } from "./types.ts";

export type ConnectionProvider = ConnectionLike | (() => ConnectionLike | null) | null | undefined;

export interface RequestLike extends AsyncIterable<unknown> {
  method?: string;
  url?: string;
  headers?: Record<string, string | string[] | undefined>;
}

export interface ResponseLike {
  writableEnded?: boolean;
  headersSent?: boolean;
  writeHead(status: number, headers: Record<string, string>): unknown;
  end(body?: string | Uint8Array): unknown;
}

export type PinpointRouteHandler = (req: RequestLike, res: ResponseLike, peer?: unknown) => Promise<void>;

export class RouteError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string) {
    super(code);
    this.name = "RouteError";
    this.status = status;
    this.code = code;
  }
}

export interface RouteDeps {
  store: PendingStore;
  shotStore: ShotStore;
  connection?: ConnectionProvider;
  logger?: LoggerLike | null;
  now?: () => number;
}

function admit(connection: ConnectionProvider, req: RequestLike, peer: unknown): boolean {
  if (peer) return true;
  let resolved: ConnectionLike | null = null;
  try {
    resolved = typeof connection === "function" ? connection() : connection ?? null;
  } catch {
    return false;
  }
  if (!resolved || typeof resolved.admit !== "function") return false;
  try {
    const admission = resolved.admit(req);
    return Boolean(admission && typeof admission === "object" && admission.peer);
  } catch {
    return false;
  }
}

function sendJson(res: ResponseLike, status: number, body: unknown): void {
  if (res.writableEnded || res.headersSent) return;
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "content-length": String(Buffer.byteLength(payload)),
  });
  res.end(payload);
}

function sendImage(res: ResponseLike, data: Uint8Array, mediaType: string): void {
  if (res.writableEnded || res.headersSent) return;
  res.writeHead(200, {
    "content-type": mediaType,
    "content-length": String(data.byteLength),
    "cache-control": "private, max-age=3600",
    "x-content-type-options": "nosniff",
  });
  res.end(data);
}

async function readRequestBody(req: RequestLike): Promise<Buffer> {
  const headers = req.headers ?? {};
  const lengthHeader = headers["content-length"];
  const rawLength = Array.isArray(lengthHeader) ? lengthHeader[0] : lengthHeader;
  if (rawLength !== undefined) {
    const declared = Number(rawLength);
    if (Number.isFinite(declared) && declared > LIMITS.requestBodyBytes) throw new RouteError(413, "payload-too-large");
  }
  const chunks: Buffer[] = [];
  let total = 0;
  try {
    for await (const chunk of req) {
      const buffer = Buffer.isBuffer(chunk)
        ? chunk
        : typeof chunk === "string"
          ? Buffer.from(chunk)
          : chunk instanceof Uint8Array
            ? Buffer.from(chunk)
            : Buffer.from(String(chunk));
      total += buffer.length;
      if (total > LIMITS.requestBodyBytes) throw new RouteError(413, "payload-too-large");
      chunks.push(buffer);
    }
  } catch (error) {
    if (error instanceof RouteError) throw error;
    throw new RouteError(400, "invalid-body");
  }
  return Buffer.concat(chunks);
}

async function readJsonBody(req: RequestLike): Promise<Record<string, unknown>> {
  const raw = await readRequestBody(req);
  if (raw.length === 0) throw new RouteError(400, "invalid-json");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new RouteError(400, "invalid-json");
  }
  if (!isRecord(parsed)) throw new RouteError(400, "invalid-json");
  return parsed;
}

function requireQuerySession(url: URL): string {
  const raw = url.searchParams.get("sessionId");
  const sessionId = typeof raw === "string" ? raw.trim() : "";
  if (!sessionId) throw new RouteError(400, "missing-session");
  if (sessionId.length > 200) throw new RouteError(400, "invalid-session");
  return sessionId;
}

function parseRevisionValue(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) throw new RouteError(400, "invalid-revision");
  return value;
}

function parseQueryRevision(url: URL): number {
  const raw = url.searchParams.get("expectedRevision");
  if (raw === null || raw.trim() === "") throw new RouteError(400, "invalid-revision");
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) throw new RouteError(400, "invalid-revision");
  return value;
}

function collectShotIds(items: readonly AnnotationItem[] | undefined | null): Set<string> {
  const ids = new Set<string>();
  if (!Array.isArray(items)) return ids;
  for (const item of items) {
    if (item?.screenshot?.id) ids.add(item.screenshot.id);
  }
  return ids;
}

async function prepareItemsForSave(items: AnnotationItem[], store: PendingStore, shotStore: ShotStore): Promise<AnnotationItem[]> {
  const sites = await store.listSites();
  const prepared: AnnotationItem[] = [];
  for (const original of items) {
    const item: AnnotationItem = { ...original };
    if (item.siteExtension && !resolveAuthorizedExtension(sites, item.siteExtension)) {
      delete item.siteExtension;
    }
    if (item.screenshot) {
      const info = await shotStore.inspect(item.screenshot.id);
      if (!info) {
        delete item.screenshot;
        item.screenshotError = "screenshot-missing";
      } else if (info.mediaType !== item.screenshot.mediaType || info.bytes !== item.screenshot.bytes) {
        delete item.screenshot;
        item.screenshotError = "screenshot-mismatch";
      }
    }
    prepared.push(item);
  }
  return prepared;
}

async function cleanupReleasedShots(
  store: PendingStore,
  shotStore: ShotStore,
  previous: PendingBatch | null,
  next: PendingBatch | null,
  log: ReturnType<typeof createSafeLogger>,
): Promise<void> {
  const before = collectShotIds(previous?.items);
  if (before.size === 0) return;
  const after = collectShotIds(next?.items);
  const candidates = [...before].filter((id) => !after.has(id));
  if (candidates.length === 0) return;
  try {
    const stillUsed = await store.pendingShotIds();
    const remove = candidates.filter((id) => !stillUsed.has(id));
    if (remove.length > 0) await shotStore.removeShots(remove);
  } catch (error) {
    log.warn(`[dsh-pinpoint] released screenshot cleanup failed (count=${candidates.length}, error=${errorCode(error)})`);
  }
}

function conflictBody(batch: PendingBatch | null): Record<string, unknown> {
  return { ok: false, error: "conflict", code: "conflict", stale: true, batch };
}

export function createRouteHandler(deps: RouteDeps): PinpointRouteHandler {
  const log = createSafeLogger(deps.logger);
  const now = deps.now ?? Date.now;

  return async function handle(req, res, peer) {
    try {
      if (!admit(deps.connection, req, peer)) {
        sendJson(res, 401, { ok: false, error: "unauthorized" });
        return;
      }
      const method = String(req.method || "GET").toUpperCase();
      const rawUrl = typeof req.url === "string" && req.url ? req.url : "/";
      let url: URL;
      try { url = new URL(rawUrl, "http://localhost"); } catch { throw new RouteError(400, "invalid-url"); }
      if (!url.pathname.startsWith(API_PREFIX)) {
        sendJson(res, 404, { ok: false, error: "not-found" });
        return;
      }
      let sub = url.pathname.slice(API_PREFIX.length);
      if (sub.length > 1 && sub.endsWith("/")) sub = sub.slice(0, -1);
      if (!sub || sub === "/") {
        sendJson(res, 404, { ok: false, error: "not-found" });
        return;
      }

      if (sub === "/health" && method === "GET") {
        sendJson(res, 200, { ok: true, version: PINPOINT_VERSION, storage: deps.store.storageMode });
        return;
      }

      if (sub === "/pending") {
        if (method === "GET") {
          const sessionId = requireQuerySession(url);
          const batch = await deps.store.getPending(sessionId);
          sendJson(res, 200, { ok: true, batch });
          return;
        }
        if (method === "PUT") {
          const body = await readJsonBody(req);
          const sessionId = validateSessionId(body.sessionId);
          const expectedRevision = parseRevisionValue(body.expectedRevision);
          const batchId = validateBatchId(body.id);
          const items = sanitizeItems(body.items, now());
          const prepared = await prepareItemsForSave(items, deps.store, deps.shotStore);
          const result = await deps.store.savePending({ sessionId, expectedRevision, id: batchId, items: prepared });
          if (result.kind === "conflict") {
            sendJson(res, 409, conflictBody(result.batch));
            return;
          }
          await cleanupReleasedShots(deps.store, deps.shotStore, result.previous, result.batch, log);
          sendJson(res, 200, { ok: true, batch: result.batch, revision: result.revision });
          return;
        }
        if (method === "DELETE") {
          const sessionId = requireQuerySession(url);
          const expectedRevision = parseQueryRevision(url);
          const idRaw = url.searchParams.get("id");
          let batchId: string | undefined;
          if (idRaw !== null) {
            const trimmed = idRaw.trim();
            if (!trimmed || trimmed.length > 80) throw new RouteError(400, "invalid-id");
            batchId = trimmed;
          }
          const result = await deps.store.deletePending({ sessionId, expectedRevision, id: batchId });
          if (result.kind === "conflict") {
            sendJson(res, 409, conflictBody(result.batch));
            return;
          }
          await cleanupReleasedShots(deps.store, deps.shotStore, result.previous, null, log);
          sendJson(res, 200, { ok: true, batch: null, revision: 0 });
          return;
        }
      }

      if (sub === "/shots" && method === "POST") {
        const body = await readJsonBody(req);
        const upload = decodeShotUpload({ dataUrl: body.dataUrl, width: body.width, height: body.height });
        const screenshot = await deps.shotStore.save(upload);
        sendJson(res, 200, { ok: true, screenshot });
        return;
      }

      if (sub.startsWith("/shots/")) {
        let id = "";
        try { id = decodeURIComponent(sub.slice("/shots/".length)); } catch { id = ""; }
        if (!SHOT_ID_RE.test(id)) {
          sendJson(res, 404, { ok: false, error: "not-found" });
          return;
        }
        if (method === "GET") {
          const file = await deps.shotStore.read(id);
          if (!file) {
            sendJson(res, 404, { ok: false, error: "not-found" });
            return;
          }
          sendImage(res, file.data, file.mediaType);
          return;
        }
        if (method === "DELETE") {
          await deps.shotStore.deleteShot(id);
          sendJson(res, 200, { ok: true });
          return;
        }
      }

      if (sub === "/settings") {
        if (method === "GET") {
          sendJson(res, 200, { ok: true, settings: await deps.store.getSettings() });
          return;
        }
        if (method === "PUT") {
          const body = await readJsonBody(req);
          const settings = await deps.store.updateSettings(body);
          sendJson(res, 200, { ok: true, settings });
          return;
        }
      }

      if (sub === "/sites") {
        if (method === "GET") {
          sendJson(res, 200, { ok: true, sites: await deps.store.listSites() });
          return;
        }
        if (method === "PUT") {
          const body = await readJsonBody(req);
          if (typeof body.origin !== "string") throw new RouteError(400, "invalid-origin");
          if (typeof body.enabled !== "boolean") throw new RouteError(400, "invalid-enabled");
          const site = await deps.store.setSiteEnabled(body.origin, body.enabled);
          sendJson(res, 200, { ok: true, site });
          return;
        }
      }

      if (sub === "/sites/declaration" && method === "PUT") {
        const body = await readJsonBody(req);
        if (typeof body.origin !== "string") throw new RouteError(400, "invalid-origin");
        if (body.declaration === undefined) throw new RouteError(400, "invalid-extension");
        const result = await deps.store.setSiteDeclaration(body.origin, body.declaration);
        if (result.kind === "unauthorized") {
          sendJson(res, 403, { ok: false, error: "unauthorized-origin" });
          return;
        }
        sendJson(res, 200, { ok: true, site: result.site });
        return;
      }

      sendJson(res, 404, { ok: false, error: "not-found" });
    } catch (error) {
      if (res.writableEnded || res.headersSent) return;
      if (error instanceof RouteError) {
        if (error.status === 413) sendJson(res, 413, { ok: false, error: "payload-too-large", code: error.code });
        else sendJson(res, 400, { ok: false, error: "invalid-request", code: error.code });
        return;
      }
      if (error instanceof ShotUploadError) {
        if (error.status === 413) sendJson(res, 413, { ok: false, error: "screenshot-too-large", code: error.code });
        else sendJson(res, 400, { ok: false, error: "invalid-screenshot", code: error.code });
        return;
      }
      if (error instanceof PinpointValidationError) {
        sendJson(res, 400, { ok: false, error: "invalid-request", code: error.code });
        return;
      }
      log.warn(`[dsh-pinpoint] request failed (error=${errorCode(error)})`);
      sendJson(res, 500, { ok: false, error: "internal-error" });
    }
  };
}
