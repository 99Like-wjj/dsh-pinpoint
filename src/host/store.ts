import { z } from "zod";
import { LIMITS, normalizeSettings, type AnnotationItem, type PendingBatch, type PinpointSettings, type SiteAuthorization } from "../shared/protocol.ts";
import { createId, isRecord, PinpointValidationError, sanitizeItems } from "../shared/sanitize.ts";
import { normalizeOrigin, sanitizeSiteAuthorization, sanitizeSiteDeclaration } from "../shared/site-extension.ts";
import { createSafeLogger, errorCode, safeLogId, type DomainLike, type KvTableLike, type LoggerLike, type SafeLogger, type StorageDomainLike } from "./types.ts";

const finiteNumberSchema = z.number().refine((value) => Number.isFinite(value), "must be a finite number");

const itemEnvelopeSchema = z.looseObject({
  id: z.string().min(1).max(80),
  seq: z.number().int().min(1).max(LIMITS.items),
  surfaceKind: z.string().min(1).max(64),
  surfaceKey: z.string().min(1).max(1000),
  kind: z.string().min(1).max(64),
  comment: z.string(),
  createdAt: finiteNumberSchema,
  updatedAt: finiteNumberSchema,
});

export const pendingBatchSchema = z.looseObject({
  version: z.literal(1),
  id: z.string().min(1).max(80),
  sessionId: z.string().min(1).max(200),
  revision: z.number().int().min(0),
  createdAt: finiteNumberSchema,
  updatedAt: finiteNumberSchema,
  items: z.array(itemEnvelopeSchema).max(LIMITS.items),
});

export const settingsSchema = z.looseObject({
  version: z.literal(1),
  screenshotPolicy: z.enum(["always", "region-only"]),
  highlightPins: z.boolean(),
});

const siteDeclarationSchema = z.looseObject({
  version: z.literal(1),
  id: z.string().min(1).max(100),
});

export const siteAuthorizationSchema = z.looseObject({
  origin: z.string().min(1).max(500),
  enabled: z.boolean(),
  updatedAt: finiteNumberSchema,
  declaration: siteDeclarationSchema.optional(),
});

export const PINPOINT_DOMAIN_NAME = "dsh_pinpoint";
export const PINPOINT_DOMAIN_VERSION = 1;
export const SETTINGS_KEY = "default";

/** Domain declaration in the shape expected by ctx.storageDomain.open(spec). */
export const PINPOINT_DOMAIN_SPEC = {
  name: PINPOINT_DOMAIN_NAME,
  version: PINPOINT_DOMAIN_VERSION,
  tables: {
    pending: { valueSchema: pendingBatchSchema },
    settings: { valueSchema: settingsSchema },
    sites: { valueSchema: siteAuthorizationSchema },
  },
} as const;

export type StorageMode = "durable" | "memory";

export interface SavePendingInput {
  sessionId: string;
  expectedRevision: number;
  id?: string;
  items: AnnotationItem[];
}

export type PendingSaveResult =
  | { kind: "ok"; batch: PendingBatch | null; revision: number; previous: PendingBatch | null }
  | { kind: "conflict"; batch: PendingBatch | null };

export type PendingDeleteResult =
  | { kind: "ok"; batch: null; revision: 0; previous: PendingBatch | null }
  | { kind: "conflict"; batch: PendingBatch | null };

export type SiteDeclarationResult =
  | { kind: "ok"; site: SiteAuthorization }
  | { kind: "unauthorized" };

export interface PendingStore {
  readonly storageMode: StorageMode;
  readonly degraded: boolean;
  /** Upgrade an in-memory store to durable storage once storageDomain becomes available. */
  promoteStorage(facility: StorageDomainLike): Promise<boolean>;
  getPending(sessionId: string): Promise<PendingBatch | null>;
  savePending(input: SavePendingInput): Promise<PendingSaveResult>;
  deletePending(input: { sessionId: string; expectedRevision: number; id?: string }): Promise<PendingDeleteResult>;
  consumePending(sessionId: string, snapshotId: string, revision: number): Promise<boolean>;
  pendingShotIds(): Promise<Set<string>>;
  getSettings(): Promise<PinpointSettings>;
  updateSettings(patch: unknown): Promise<PinpointSettings>;
  listSites(): Promise<SiteAuthorization[]>;
  getSite(origin: string): Promise<SiteAuthorization | null>;
  setSiteEnabled(origin: string, enabled: boolean): Promise<SiteAuthorization>;
  setSiteDeclaration(origin: string, declaration: unknown): Promise<SiteDeclarationResult>;
  close(): Promise<void>;
}

export function validateSessionId(value: unknown): string {
  const sessionId = typeof value === "string" ? value.trim() : "";
  if (!sessionId) throw new PinpointValidationError("missing-session", "sessionId is required");
  if (sessionId.length > 200) throw new PinpointValidationError("invalid-session", "sessionId is too long");
  return sessionId;
}

export function validateRevision(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
    throw new PinpointValidationError("invalid-revision", "expectedRevision must be a non-negative integer");
  }
  return value;
}

export function validateBatchId(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") throw new PinpointValidationError("invalid-id", "id must be a string");
  const id = value.trim();
  if (!id || id.length > 80) throw new PinpointValidationError("invalid-id", "id is invalid");
  return id;
}

class StoreClosedError extends Error {
  readonly code = "store-closed";
  constructor() { super("store is closed"); this.name = "StoreClosedError"; }
}

/** In-memory KvTable fallback with the same async contract as the durable table. */
class MemoryTable implements KvTableLike {
  private readonly records = new Map<string, unknown>();
  get(key: string): unknown { return this.records.get(key); }
  entries(): IterableIterator<[string, unknown]> { return [...this.records.entries()][Symbol.iterator](); }
  keys(): IterableIterator<string> { return [...this.records.keys()][Symbol.iterator](); }
  get size(): number { return this.records.size; }
  async put(key: string, value: unknown): Promise<void> {
    this.records.set(key, structuredClone(value));
  }
  async delete(key: string): Promise<boolean> { return this.records.delete(key); }
}

interface Tables { pending: KvTableLike; settings: KvTableLike; sites: KvTableLike }

class PinpointStoreImpl implements PendingStore {
  private chain: Promise<void> = Promise.resolve();
  private closed = false;
  private closing?: Promise<void>;
  private promoting: Promise<boolean> | null = null;
  private readonly log: SafeLogger;
  private tables: Tables;
  private domain: DomainLike | null;
  private mode: StorageMode;

  constructor(
    tables: Tables,
    domain: DomainLike | null,
    mode: StorageMode,
    private readonly now: () => number,
    logger?: LoggerLike | null,
  ) {
    this.tables = tables;
    this.domain = domain;
    this.mode = mode;
    this.log = createSafeLogger(logger);
  }

  get storageMode(): StorageMode { return this.mode; }
  get degraded(): boolean { return this.mode === "memory"; }

  private enqueue<T>(job: () => Promise<T> | T): Promise<T> {
    if (this.closed) return Promise.reject(new StoreClosedError());
    const run = this.chain.then(job, job);
    this.chain = run.then(() => undefined, () => undefined);
    return run;
  }

  private parsePending(raw: unknown, sessionId: string): PendingBatch | null {
    if (raw === undefined || raw === null) return null;
    try {
      return pendingBatchSchema.parse(raw) as PendingBatch;
    } catch (error) {
      this.log.warn(`[dsh-pinpoint] invalid pending record skipped (session=${safeLogId(sessionId)}, error=${errorCode(error)})`);
      return null;
    }
  }

  private readPending(sessionId: string): PendingBatch | null {
    return this.parsePending(this.tables.pending.get(sessionId), sessionId);
  }

  async getPending(sessionId: string): Promise<PendingBatch | null> {
    if (typeof sessionId !== "string" || !sessionId.trim()) return null;
    return this.readPending(sessionId.trim());
  }

  async savePending(input: SavePendingInput): Promise<PendingSaveResult> {
    const sessionId = validateSessionId(input?.sessionId);
    const expectedRevision = validateRevision(input?.expectedRevision);
    const providedId = validateBatchId(input?.id);
    return this.enqueue(async () => {
      const current = this.readPending(sessionId);
      const currentRevision = current?.revision ?? 0;
      if (expectedRevision !== currentRevision) return { kind: "conflict", batch: current };
      if (current && providedId && providedId !== current.id) return { kind: "conflict", batch: current };
      const nowMs = this.now();
      const items = sanitizeItems(input.items, nowMs);
      if (items.length === 0) {
        if (current) await this.tables.pending.delete(sessionId);
        return { kind: "ok", batch: null, revision: 0, previous: current };
      }
      const batch: PendingBatch = {
        version: 1,
        id: current ? current.id : (providedId || createId("batch")),
        sessionId,
        revision: currentRevision + 1,
        createdAt: current ? current.createdAt : nowMs,
        updatedAt: nowMs,
        items,
      };
      await this.tables.pending.put(sessionId, batch);
      return { kind: "ok", batch, revision: batch.revision, previous: current };
    });
  }

  async deletePending(input: { sessionId: string; expectedRevision: number; id?: string }): Promise<PendingDeleteResult> {
    const sessionId = validateSessionId(input?.sessionId);
    const expectedRevision = validateRevision(input?.expectedRevision);
    const providedId = validateBatchId(input?.id);
    return this.enqueue(async () => {
      const current = this.readPending(sessionId);
      const currentRevision = current?.revision ?? 0;
      if (expectedRevision !== currentRevision) return { kind: "conflict", batch: current };
      if (providedId && (!current || providedId !== current.id)) return { kind: "conflict", batch: current };
      if (!current) return { kind: "ok", batch: null, revision: 0, previous: null };
      await this.tables.pending.delete(sessionId);
      return { kind: "ok", batch: null, revision: 0, previous: current };
    });
  }

  async consumePending(sessionId: string, snapshotId: string, revision: number): Promise<boolean> {
    const sid = validateSessionId(sessionId);
    if (typeof snapshotId !== "string" || !snapshotId) return false;
    if (!Number.isInteger(revision) || revision < 0) return false;
    return this.enqueue(async () => {
      const current = this.readPending(sid);
      if (!current || current.id !== snapshotId || current.revision !== revision) return false;
      await this.tables.pending.delete(sid);
      return true;
    });
  }

  async pendingShotIds(): Promise<Set<string>> {
    const ids = new Set<string>();
    for (const [key, raw] of this.tables.pending.entries()) {
      const batch = this.parsePending(raw, key);
      if (!batch) continue;
      for (const item of batch.items) {
        if (item.screenshot?.id) ids.add(item.screenshot.id);
      }
    }
    return ids;
  }

  private readSettings(): PinpointSettings {
    const raw = this.tables.settings.get(SETTINGS_KEY);
    if (raw === undefined || raw === null) return normalizeSettings(undefined);
    return normalizeSettings(raw);
  }

  async getSettings(): Promise<PinpointSettings> { return this.readSettings(); }

  updateSettings(patch: unknown): Promise<PinpointSettings> {
    return this.enqueue(async () => {
      const rawPatch = isRecord(patch) ? patch : {};
      const current = this.readSettings();
      const next = normalizeSettings({
        screenshotPolicy: rawPatch.screenshotPolicy === undefined ? current.screenshotPolicy : rawPatch.screenshotPolicy,
        highlightPins: rawPatch.highlightPins === undefined ? current.highlightPins : rawPatch.highlightPins,
      });
      await this.tables.settings.put(SETTINGS_KEY, next);
      return next;
    });
  }

  private readSiteRaw(origin: string): SiteAuthorization | null {
    const raw = this.tables.sites.get(origin);
    if (raw === undefined || raw === null) return null;
    try {
      return sanitizeSiteAuthorization(siteAuthorizationSchema.parse(raw));
    } catch (error) {
      this.log.warn(`[dsh-pinpoint] invalid site record skipped (origin=${safeLogId(origin)}, error=${errorCode(error)})`);
      return null;
    }
  }

  async listSites(): Promise<SiteAuthorization[]> {
    const out: SiteAuthorization[] = [];
    for (const [key, raw] of this.tables.sites.entries()) {
      if (raw === undefined || raw === null) continue;
      try {
        const parsed = siteAuthorizationSchema.parse(raw) as SiteAuthorization;
        const site = sanitizeSiteAuthorization({ ...parsed, origin: parsed.origin || key });
        if (!site.enabled) delete site.declaration;
        out.push(site);
      } catch (error) {
        this.log.warn(`[dsh-pinpoint] invalid site record skipped (origin=${safeLogId(key)}, error=${errorCode(error)})`);
      }
    }
    out.sort((a, b) => a.origin.localeCompare(b.origin));
    return out;
  }

  async getSite(origin: string): Promise<SiteAuthorization | null> {
    let normalized: string;
    try { normalized = normalizeOrigin(origin); } catch { return null; }
    const site = this.readSiteRaw(normalized);
    if (!site) return null;
    if (!site.enabled) delete site.declaration;
    return site;
  }

  async setSiteEnabled(origin: string, enabled: boolean): Promise<SiteAuthorization> {
    const normalized = normalizeOrigin(origin);
    if (typeof enabled !== "boolean") throw new PinpointValidationError("invalid-enabled", "enabled must be a boolean");
    return this.enqueue(async () => {
      const existing = this.readSiteRaw(normalized);
      const next: SiteAuthorization = { origin: normalized, enabled, updatedAt: this.now() };
      if (enabled && existing?.enabled && existing.declaration) next.declaration = existing.declaration;
      await this.tables.sites.put(normalized, next);
      return next;
    });
  }

  async setSiteDeclaration(origin: string, declaration: unknown): Promise<SiteDeclarationResult> {
    const normalized = normalizeOrigin(origin);
    return this.enqueue(async () => {
      const existing = this.readSiteRaw(normalized);
      if (!existing || existing.enabled !== true) return { kind: "unauthorized" };
      const sanitized = sanitizeSiteDeclaration(declaration);
      const next: SiteAuthorization = { origin: normalized, enabled: true, updatedAt: this.now(), declaration: sanitized };
      await this.tables.sites.put(normalized, next);
      return { kind: "ok", site: next };
    });
  }

  /**
   * Upgrade from the in-memory fallback to the durable storageDomain once that service is available.
   * Runs on the store's single write chain so no pending write can interleave. In-memory records are
   * validated and written to the newly opened domain before the tables are swapped; any failure keeps
   * the memory tables (and data) intact and reports false.
   */
  async promoteStorage(facility: StorageDomainLike): Promise<boolean> {
    if (this.mode === "durable") return true;
    if (!facility || typeof facility.open !== "function") return false;
    if (this.promoting) return this.promoting;
    const job = this.enqueue(async (): Promise<boolean> => {
      if (this.mode === "durable") return true;
      let opened: DomainLike | null = null;
      try {
        const pendingEntries = [...this.tables.pending.entries()].map(([key, raw]) => [key, pendingBatchSchema.parse(raw) as PendingBatch] as const);
        const settingsEntries = [...this.tables.settings.entries()].map(([key, raw]) => [key, settingsSchema.parse(raw) as PinpointSettings] as const);
        const sitesEntries = [...this.tables.sites.entries()].map(([key, raw]) => [key, siteAuthorizationSchema.parse(raw) as SiteAuthorization] as const);

        const rawDomain = await facility.open(PINPOINT_DOMAIN_SPEC);
        if (!rawDomain || typeof (rawDomain as DomainLike).table !== "function") throw new Error("invalid-domain");
        const candidate = rawDomain as DomainLike;
        opened = candidate;
        const nextTables: Tables = {
          pending: candidate.table("pending"),
          settings: candidate.table("settings"),
          sites: candidate.table("sites"),
        };
        if (!isTable(nextTables.pending) || !isTable(nextTables.settings) || !isTable(nextTables.sites)) throw new Error("invalid-tables");
        for (const [key, value] of pendingEntries) await nextTables.pending.put(key, value);
        for (const [key, value] of settingsEntries) await nextTables.settings.put(key, value);
        for (const [key, value] of sitesEntries) await nextTables.sites.put(key, value);

        this.tables = nextTables;
        this.domain = candidate;
        this.mode = "durable";
        opened = null;
        this.log.info("[dsh-pinpoint] storage upgraded to durable");
        return true;
      } catch (error) {
        if (opened) { try { await opened.close(); } catch { /* ignore close failure during fallback */ } }
        this.log.warn(`[dsh-pinpoint] storage upgrade failed; keeping in-memory annotations (error=${errorCode(error)})`);
        return false;
      }
    });
    this.promoting = job;
    void job.then(
      () => { if (this.promoting === job) this.promoting = null; },
      () => { if (this.promoting === job) this.promoting = null; },
    );
    return job;
  }

  close(): Promise<void> {
    this.closing ??= (async () => {
      this.closed = true;
      await this.chain;
      if (this.domain) await this.domain.close();
    })();
    return this.closing;
  }
}

export interface CreatePendingStoreOptions {
  storageDomain?: StorageDomainLike | null;
  logger?: LoggerLike | null;
  now?: () => number;
  /** What to do when storageDomain is missing or cannot be opened. Defaults to memory fallback. */
  fallback?: "memory" | "throw";
}

function isTable(value: unknown): value is KvTableLike {
  if (!value || typeof value !== "object") return false;
  const table = value as { get?: unknown; put?: unknown; delete?: unknown; entries?: unknown };
  return typeof table.get === "function" && typeof table.put === "function" && typeof table.delete === "function" && typeof table.entries === "function";
}

export async function createPendingStore(options: CreatePendingStoreOptions = {}): Promise<PendingStore> {
  const now = options.now ?? Date.now;
  const log = createSafeLogger(options.logger);
  const fallback = options.fallback ?? "memory";
  const domainFacility = options.storageDomain;
  if (domainFacility && typeof domainFacility.open === "function") {
    let opened: DomainLike | null = null;
    try {
      const rawDomain = await domainFacility.open(PINPOINT_DOMAIN_SPEC);
      if (!rawDomain || typeof (rawDomain as DomainLike).table !== "function") throw new Error("invalid-domain");
      const candidate = rawDomain as DomainLike;
      opened = candidate;
      const tables: Tables = {
        pending: candidate.table("pending"),
        settings: candidate.table("settings"),
        sites: candidate.table("sites"),
      };
      if (!isTable(tables.pending) || !isTable(tables.settings) || !isTable(tables.sites)) throw new Error("invalid-tables");
      return new PinpointStoreImpl(tables, opened, "durable", now, options.logger);
    } catch (error) {
      log.warn(`[dsh-pinpoint] storageDomain unavailable; using in-memory pending storage (error=${errorCode(error)})`);
      if (opened) { try { await opened.close(); } catch { /* ignore close failure during fallback */ } }
      if (fallback === "throw") throw error;
    }
  } else {
    log.warn("[dsh-pinpoint] storageDomain unavailable; using in-memory pending storage");
    if (fallback === "throw") throw new Error("storage-domain-unavailable");
  }
  const tables: Tables = { pending: new MemoryTable(), settings: new MemoryTable(), sites: new MemoryTable() };
  return new PinpointStoreImpl(tables, null, "memory", now, options.logger);
}
