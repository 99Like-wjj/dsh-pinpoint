import {
  API_PREFIX,
  type PinpointPendingResponse,
  type PinpointSaveResponse,
  type PinpointSettingsResponse,
  type PinpointSitesResponse,
  type PinpointShotResponse,
  type PendingSaveRequest,
  type PinpointSettings,
  type PendingBatch,
  type ScreenshotRef,
  type SiteAuthorization,
  type SiteExtensionDeclaration,
} from "../shared/protocol";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly stale: boolean;
  readonly batch?: PendingBatch | null;
  constructor(message: string, status: number, code = "request-failed", stale = false, batch?: PendingBatch | null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.stale = stale;
    if (batch !== undefined) this.batch = batch;
  }
}

export class ConflictError extends ApiError {
  readonly latest: PendingBatch | null;
  constructor(message: string, latest: PendingBatch | null) {
    super(message, 409, "conflict", true, latest);
    this.name = "ConflictError";
    this.latest = latest;
  }
}

export interface HealthResponse {
  ok: true;
  version?: string;
  storage?: "durable" | "memory" | string;
}
export interface SiteSaveResponse { ok: true; site: SiteAuthorization }

export interface PinpointApi {
  getPending(sessionId: string): Promise<PendingBatch | null>;
  savePending(req: PendingSaveRequest): Promise<PinpointSaveResponse>;
  deletePending(input: { sessionId: string; expectedRevision: number; id?: string }): Promise<PinpointSaveResponse>;
  uploadShot(body: { dataUrl: string; width?: number; height?: number; suggestedName?: string }): Promise<ScreenshotRef>;
  getSettings(): Promise<PinpointSettings>;
  putSettings(patch: Partial<PinpointSettings>): Promise<PinpointSettings>;
  getSites(sessionId?: string): Promise<SiteAuthorization[]>;
  putSite(body: { origin: string; enabled: boolean }): Promise<SiteAuthorization>;
  putSiteDeclaration(body: { origin: string; declaration: SiteExtensionDeclaration }): Promise<SiteAuthorization>;
  getHealth(): Promise<HealthResponse>;
}

const DEFAULT_TIMEOUT_MS = 15000;

function errorMessageFrom(data: unknown, status: number): { message: string; code: string; stale: boolean; batch?: PendingBatch | null } {
  const obj = data && typeof data === "object" ? data as Record<string, unknown> : {};
  const message = typeof obj.error === "string" && obj.error ? obj.error : typeof obj.message === "string" ? obj.message : "HTTP " + status;
  const code = typeof obj.code === "string" ? obj.code : status === 409 ? "conflict" : "http-" + status;
  const stale = obj.stale === true || status === 409;
  let batch: PendingBatch | null | undefined;
  if (obj.batch === null) batch = null;
  else if (obj.batch && typeof obj.batch === "object") batch = obj.batch as PendingBatch;
  return { message, code, stale, batch };
}

async function requestJson<T>(path: string, init: RequestInit = {}, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<T> {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let timedOut = false;
  const timer = controller ? setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs) : null;
  const headers: Record<string, string> = { ...(init.headers as Record<string, string> | undefined) };
  if (init.body !== undefined && !headers["content-type"]) headers["content-type"] = "application/json";
  let res: Response;
  try {
    res = await fetch(API_PREFIX + path, {
      ...init,
      credentials: "same-origin",
      cache: "no-store",
      headers,
      ...(controller ? { signal: controller.signal } : {}),
    });
  } catch (error) {
    if (timedOut) throw new ApiError("request timed out", 0, "timeout");
    throw new ApiError(error instanceof Error ? error.message : "network error", 0, "network");
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
  let data: unknown = null;
  try { data = await res.json(); } catch { data = null; }
  const info = errorMessageFrom(data, res.status);
  if (!res.ok || (data && typeof data === "object" && (data as { ok?: unknown }).ok === false)) {
    if (res.status === 409 || info.stale) throw new ConflictError(info.message, info.batch ?? null);
    const err = new ApiError(info.message, res.status, info.code, info.stale, info.batch);
    throw err;
  }
  return data as T;
}

export function createApi(fetcher: typeof fetch = fetch): PinpointApi {
  // The optional fetcher is kept for tests that inject a stub; all calls use the same options.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void fetcher;
  return {
    async getPending(sessionId) {
      const data = await requestJson<PinpointPendingResponse>("/pending?sessionId=" + encodeURIComponent(sessionId), { method: "GET" });
      return data.batch ?? null;
    },
    savePending(req) {
      return requestJson<PinpointSaveResponse>("/pending", { method: "PUT", body: JSON.stringify(req) });
    },
    deletePending(input) {
      const qs = "sessionId=" + encodeURIComponent(input.sessionId) + "&expectedRevision=" + encodeURIComponent(String(input.expectedRevision))
        + (input.id ? "&id=" + encodeURIComponent(input.id) : "");
      return requestJson<PinpointSaveResponse>("/pending?" + qs, { method: "DELETE" });
    },
    async uploadShot(body) {
      const data = await requestJson<PinpointShotResponse>("/shots", { method: "POST", body: JSON.stringify(body) });
      return data.screenshot;
    },
    async getSettings() {
      const data = await requestJson<PinpointSettingsResponse>("/settings", { method: "GET" });
      return data.settings;
    },
    async putSettings(patch) {
      const data = await requestJson<PinpointSettingsResponse>("/settings", { method: "PUT", body: JSON.stringify(patch) });
      return data.settings;
    },
    async getSites(sessionId) {
      const qs = sessionId ? "?sessionId=" + encodeURIComponent(sessionId) : "";
      const data = await requestJson<PinpointSitesResponse>("/sites" + qs, { method: "GET" });
      return Array.isArray(data.sites) ? data.sites : [];
    },
    async putSite(body) {
      const data = await requestJson<SiteSaveResponse>("/sites", { method: "PUT", body: JSON.stringify(body) });
      return data.site;
    },
    async putSiteDeclaration(body) {
      const data = await requestJson<SiteSaveResponse>("/sites/declaration", { method: "PUT", body: JSON.stringify(body) });
      return data.site;
    },
    getHealth() {
      return requestJson<HealthResponse>("/health", { method: "GET" });
    },
  };
}
