/** Shared lightweight Host-internal types. Kept free of DSH imports so the bundle stays self-contained. */

export interface LoggerLike {
  info?(message: string): void;
  warn?(message: string): void;
  error?(message: string): void;
  debug?(message: string): void;
}

export interface SafeLogger {
  warn(message: string): void;
  info(message: string): void;
}

/** Wrap an optional logger so logging never throws and never falls back to noisy console output for info. */
export function createSafeLogger(logger?: LoggerLike | null): SafeLogger {
  const write = (level: "warn" | "info", message: string): void => {
    try {
      const fn = logger && typeof logger[level] === "function" ? logger[level] : undefined;
      if (fn) { fn.call(logger, message); return; }
      if (level === "warn" && !logger) console.warn(message);
    } catch { /* logging must never break the host */ }
  };
  return { warn: (message) => write("warn", message), info: (message) => write("info", message) };
}

/** Extract only a short machine error code/name; never include messages that may carry page text or paths. */
export function errorCode(error: unknown): string {
  if (error && typeof error === "object") {
    const candidate = error as { code?: unknown; name?: unknown };
    if (typeof candidate.code === "string" && /^[a-zA-Z0-9_.-]{1,48}$/.test(candidate.code)) return candidate.code;
    if (typeof candidate.name === "string" && /^[A-Za-z0-9_]{1,48}$/.test(candidate.name)) return candidate.name;
  }
  return "internal-error";
}

/** Restrict identifiers written to logs. */
export function safeLogId(value: unknown): string {
  return String(value ?? "").replace(/[^a-zA-Z0-9_.:-]/g, "_").slice(0, 120);
}

export interface KvTableLike {
  get(key: string): unknown;
  entries(): IterableIterator<[string, unknown]>;
  keys(): IterableIterator<string>;
  readonly size: number;
  put(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<boolean>;
}

export interface DomainLike {
  table(name: string): KvTableLike;
  close(): Promise<void>;
}

export interface StorageDomainLike {
  open(spec: unknown): Promise<unknown>;
}

export interface ConnectionLike {
  admit?: (req: unknown) => { peer?: unknown; rejection?: unknown } | null | undefined;
}

