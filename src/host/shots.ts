import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { atomicReplace, ensurePrivateDir, isPathInside, privateChmod, safeUnlink } from "../platform/host.ts";
import { LIMITS, type ScreenshotRef } from "../shared/protocol.ts";
import { createSafeLogger, errorCode, type LoggerLike, type SafeLogger } from "./types.ts";

export type ShotMediaType = "image/png" | "image/jpeg" | "image/webp";
export const SHOT_ID_RE = /^[a-zA-Z0-9_-]{4,80}$/;
export const SHOT_FILE_RE = /^([a-zA-Z0-9_-]{4,80})\.(png|jpg|jpeg|webp)$/;
const SHOT_EXTENSIONS = ["png", "jpg", "jpeg", "webp"] as const;
const EXT_BY_MEDIA: Record<ShotMediaType, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const MEDIA_BY_EXT: Record<string, ShotMediaType> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" };
const DEFAULT_ORPHAN_GRACE_MS = 60 * 60 * 1000;

export class ShotUploadError extends Error {
  readonly code: string;
  readonly status: 400 | 413;
  constructor(status: 400 | 413, code: string) {
    super(code);
    this.name = "ShotUploadError";
    this.code = code;
    this.status = status;
  }
}

/** Validate image bytes by magic number only (PNG / JPEG / WebP). */
export function detectShotMediaType(data: Uint8Array): ShotMediaType | null {
  if (data.length >= 8 && data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47 && data[4] === 0x0d && data[5] === 0x0a && data[6] === 0x1a && data[7] === 0x0a) return "image/png";
  if (data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
  if (data.length >= 12 && data[0] === 0x52 && data[1] === 0x49 && data[2] === 0x46 && data[3] === 0x46 && data[8] === 0x57 && data[9] === 0x45 && data[10] === 0x42 && data[11] === 0x50) return "image/webp";
  return null;
}

function be16(b: Uint8Array, o: number): number { return (((b[o] ?? 0) << 8) | (b[o + 1] ?? 0)) >>> 0; }
function be32(b: Uint8Array, o: number): number { return ((((b[o] ?? 0) << 24) | ((b[o + 1] ?? 0) << 16) | ((b[o + 2] ?? 0) << 8) | (b[o + 3] ?? 0)) >>> 0); }
function le16(b: Uint8Array, o: number): number { return (((b[o] ?? 0) | ((b[o + 1] ?? 0) << 8)) >>> 0); }
function le24(b: Uint8Array, o: number): number { return (((b[o] ?? 0) | ((b[o + 1] ?? 0) << 8) | ((b[o + 2] ?? 0) << 16)) >>> 0); }

/** Parse intrinsic image dimensions from PNG IHDR, JPEG SOFn, or WebP VP8/VP8L/VP8X headers. */
export function parseImageDimensions(data: Uint8Array, mediaType?: ShotMediaType | null): { width: number; height: number } | null {
  const media = mediaType ?? detectShotMediaType(data);
  if (!media) return null;
  try {
    if (media === "image/png") {
      if (data.length < 24) return null;
      if (!(data[12] === 0x49 && data[13] === 0x48 && data[14] === 0x44 && data[15] === 0x52)) return null;
      const width = be32(data, 16); const height = be32(data, 20);
      return width > 0 && height > 0 ? { width, height } : null;
    }
    if (media === "image/jpeg") {
      let i = 2;
      while (i + 3 < data.length) {
        if (data[i] !== 0xff) { i += 1; continue; }
        let marker = data[i + 1] ?? 0;
        while (marker === 0xff && i + 2 < data.length) { i += 1; marker = data[i + 1] ?? 0; }
        i += 2;
        if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
        if (marker === 0xd9 || marker === 0xda) return null;
        if (i + 2 > data.length) return null;
        const segLen = be16(data, i);
        if (segLen < 2 || i + segLen > data.length) return null;
        const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
        if (isSof) {
          if (segLen < 7) return null;
          const height = be16(data, i + 3); const width = be16(data, i + 5);
          return width > 0 && height > 0 ? { width, height } : null;
        }
        i += segLen;
      }
      return null;
    }
    if (data.length < 16) return null;
    const chunk = String.fromCharCode(data[12] ?? 0, data[13] ?? 0, data[14] ?? 0, data[15] ?? 0);
    if (chunk === "VP8X") {
      if (data.length < 30) return null;
      const width = 1 + le24(data, 24); const height = 1 + le24(data, 27);
      return width > 0 && height > 0 ? { width, height } : null;
    }
    if (chunk === "VP8L") {
      if (data.length < 25 || data[20] !== 0x2f) return null;
      const bits = (((data[21] ?? 0) | ((data[22] ?? 0) << 8) | ((data[23] ?? 0) << 16) | ((data[24] ?? 0) << 24)) >>> 0);
      const width = (bits & 0x3fff) + 1; const height = ((bits >>> 14) & 0x3fff) + 1;
      return { width, height };
    }
    if (chunk === "VP8 ") {
      if (data.length < 30) return null;
      if (!(data[23] === 0x9d && data[24] === 0x01 && data[25] === 0x2a)) return null;
      const width = le16(data, 26) & 0x3fff; const height = le16(data, 28) & 0x3fff;
      return width > 0 && height > 0 ? { width, height } : null;
    }
    return null;
  } catch {
    return null;
  }
}

const DATA_URL_RE = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
function clampDimension(value: number): number { return Math.max(1, Math.min(20000, Math.round(value))); }

export interface DecodedShotUpload { data: Uint8Array; mediaType: ShotMediaType; width: number; height: number; }

/**
 * Decode and validate a screenshot data URL. Real dimensions come from the image bytes;
 * the requested width/height are only a fallback and are clamped to 1..20000.
 */
export function decodeShotUpload(input: { dataUrl?: unknown; width?: unknown; height?: unknown }): DecodedShotUpload {
  if (!input || typeof input.dataUrl !== "string") throw new ShotUploadError(400, "invalid-data-url");
  const match = DATA_URL_RE.exec(input.dataUrl);
  if (!match) throw new ShotUploadError(400, "invalid-data-url");
  const declared = match[1] as ShotMediaType;
  const base64 = match[2] ?? "";
  if (base64.length % 4 !== 0) throw new ShotUploadError(400, "invalid-base64");
  const paddingIndex = base64.indexOf("=");
  const approxBytes = Math.floor((base64.length * 3) / 4) - (paddingIndex >= 0 ? base64.length - paddingIndex : 0);
  if (approxBytes > LIMITS.screenshotBytes) throw new ShotUploadError(413, "screenshot-too-large");
  const buffer = Buffer.from(base64, "base64");
  if (buffer.length <= 0) throw new ShotUploadError(400, "empty-screenshot");
  if (buffer.length > LIMITS.screenshotBytes) throw new ShotUploadError(413, "screenshot-too-large");
  const detected = detectShotMediaType(buffer);
  if (!detected) throw new ShotUploadError(400, "invalid-magic");
  if (detected !== declared) throw new ShotUploadError(400, "media-type-mismatch");
  const parsed = parseImageDimensions(buffer, detected);
  let width: number; let height: number;
  if (parsed) {
    width = clampDimension(parsed.width); height = clampDimension(parsed.height);
  } else {
    const rw = typeof input.width === "number" ? input.width : Number.NaN;
    const rh = typeof input.height === "number" ? input.height : Number.NaN;
    if (!Number.isFinite(rw) || !Number.isFinite(rh) || rw <= 0 || rh <= 0) throw new ShotUploadError(400, "dimensions-required");
    width = clampDimension(rw); height = clampDimension(rh);
  }
  return { data: new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength), mediaType: detected, width, height };
}

export interface ShotStoreOptions { shotsDir: string; now?: () => number; logger?: LoggerLike | null; }
export interface CleanupOptions { now?: number; retentionMs?: number; orphanGraceMs?: number; }
export interface CleanupResult { removed: number; kept: number; ignored: number; }

/**
 * Screenshot cache under DSH_HOME/pinpoint/shots. IDs and filenames are whitelisted;
 * writes are atomic and now overwrite an existing shot because IDs are random.
 */
export class ShotStore {
  readonly shotsDir: string;
  private readonly now: () => number;
  private readonly log: SafeLogger;
  private initialized = false;

  constructor(options: ShotStoreOptions) {
    this.shotsDir = path.resolve(options.shotsDir);
    this.now = options.now ?? Date.now;
    this.log = createSafeLogger(options.logger);
  }

  async init(): Promise<void> {
    await ensurePrivateDir(this.shotsDir);
    this.initialized = true;
  }

  private async ensureInit(): Promise<void> { if (!this.initialized) await this.init(); }

  private async findFile(id: string): Promise<{ file: string; ext: string } | null> {
    if (!SHOT_ID_RE.test(id)) return null;
    for (const ext of SHOT_EXTENSIONS) {
      const file = path.join(this.shotsDir, `${id}.${ext}`);
      if (!isPathInside(this.shotsDir, file)) continue;
      try {
        const stat = await fs.stat(file);
        if (stat.isFile()) return { file, ext };
      } catch { /* not this extension */ }
    }
    return null;
  }

  async save(input: { data: Uint8Array; mediaType: ShotMediaType; width: number; height: number; capturedAt?: number }): Promise<ScreenshotRef> {
    const { data, mediaType, width, height } = input;
    if (!(data instanceof Uint8Array) || data.byteLength <= 0) throw new Error("empty-shot");
    if (data.byteLength > LIMITS.screenshotBytes) throw new Error("shot-too-large");
    if (detectShotMediaType(data) !== mediaType) throw new Error("shot-media-mismatch");
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw new Error("shot-invalid-dimensions");
    await this.ensureInit();
    const ext = EXT_BY_MEDIA[mediaType];
    let id = "";
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = `shot-${randomBytes(12).toString("base64url")}`;
      if (!(await this.findFile(candidate))) { id = candidate; break; }
    }
    if (!id) throw new Error("shot-id-collision");
    const file = path.join(this.shotsDir, `${id}.${ext}`);
    if (!isPathInside(this.shotsDir, file)) throw new Error("invalid-shot-path");
    await atomicReplace(file, data);
    await privateChmod(file);
    return { id, mediaType, bytes: data.byteLength, width: Math.round(width), height: Math.round(height), capturedAt: input.capturedAt ?? this.now() };
  }

  async read(id: string): Promise<{ id: string; data: Buffer; mediaType: ShotMediaType } | null> {
    const found = await this.findFile(id);
    if (!found) return null;
    try {
      const data = await fs.readFile(found.file);
      const mediaType = detectShotMediaType(data) ?? MEDIA_BY_EXT[found.ext] ?? null;
      if (!mediaType) return null;
      return { id, data, mediaType };
    } catch (error) {
      if ((error as { code?: string }).code === "ENOENT") return null;
      this.log.warn(`[dsh-pinpoint] shot read failed (id=${id}, error=${errorCode(error)})`);
      return null;
    }
  }

  /** Lightweight metadata check used when validating persisted screenshot references. */
  async inspect(id: string): Promise<{ id: string; mediaType: ShotMediaType; bytes: number } | null> {
    const found = await this.findFile(id);
    if (!found) return null;
    try {
      const stat = await fs.stat(found.file);
      const handle = await fs.open(found.file, "r");
      try {
        const header = Buffer.alloc(Math.min(32, stat.size));
        if (header.length > 0) await handle.read(header, 0, header.length, 0);
        const mediaType = detectShotMediaType(header);
        if (!mediaType) return null;
        return { id, mediaType, bytes: stat.size };
      } finally {
        await handle.close();
      }
    } catch {
      return null;
    }
  }

  async stats(): Promise<{ count: number; bytes: number }> {
    let count = 0; let bytes = 0;
    let names: string[];
    try { names = await fs.readdir(this.shotsDir); } catch (error) { if ((error as { code?: string }).code === "ENOENT") return { count, bytes }; throw error; }
    for (const name of names) {
      if (!SHOT_FILE_RE.test(name)) continue;
      try { const stat = await fs.stat(path.join(this.shotsDir, name)); if (stat.isFile()) { count += 1; bytes += stat.size; } } catch { /* raced with cleanup */ }
    }
    return { count, bytes };
  }

  /**
   * Delete unreferenced shots older than the retention window or the orphan grace window.
   * Referenced shots always stay; non-matching filenames are never touched.
   */
  async cleanupOrphans(validShotIds: Iterable<string>, options: CleanupOptions = {}): Promise<CleanupResult> {
    const valid = validShotIds instanceof Set ? (validShotIds as Set<string>) : new Set<string>(validShotIds);
    const nowMs = options.now ?? this.now();
    const retentionMs = options.retentionMs ?? LIMITS.retainedShotMs;
    const orphanGraceMs = options.orphanGraceMs ?? DEFAULT_ORPHAN_GRACE_MS;
    const result: CleanupResult = { removed: 0, kept: 0, ignored: 0 };
    await this.ensureInit();
    let names: string[];
    try { names = await fs.readdir(this.shotsDir); } catch (error) { if ((error as { code?: string }).code === "ENOENT") return result; throw error; }
    for (const name of names) {
      const match = SHOT_FILE_RE.exec(name);
      if (!match) { result.ignored += 1; continue; }
      const id = match[1] ?? "";
      if (valid.has(id)) { result.kept += 1; continue; }
      const file = path.join(this.shotsDir, name);
      try {
        const stat = await fs.stat(file);
        if (!stat.isFile()) { result.ignored += 1; continue; }
        const age = nowMs - stat.mtimeMs;
        if (age > retentionMs || age > orphanGraceMs) {
          if (await safeUnlink(file)) result.removed += 1;
        } else {
          result.kept += 1;
        }
      } catch (error) {
        if ((error as { code?: string }).code !== "ENOENT") this.log.warn(`[dsh-pinpoint] orphan scan failed (error=${errorCode(error)})`);
      }
    }
    return result;
  }

  /** Best-effort deletion; never throws (failures leave files for the next cleanup pass). */
  async removeShots(ids: Iterable<string>): Promise<number> {
    let removed = 0;
    for (const id of ids) {
      if (typeof id !== "string" || !SHOT_ID_RE.test(id)) continue;
      for (const ext of SHOT_EXTENSIONS) {
        const file = path.join(this.shotsDir, `${id}.${ext}`);
        if (!isPathInside(this.shotsDir, file)) continue;
        try { if (await safeUnlink(file)) removed += 1; } catch (error) {
          this.log.warn(`[dsh-pinpoint] shot cleanup failed (id=${id}, error=${errorCode(error)})`);
        }
      }
    }
    return removed;
  }

  async deleteShot(id: string): Promise<boolean> {
    if (!SHOT_ID_RE.test(id)) return false;
    return (await this.removeShots([id])) > 0;
  }
}
