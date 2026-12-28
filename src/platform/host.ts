import { promises as fs } from "node:fs";
import path from "node:path";
import os from "node:os";
import { randomUUID } from "node:crypto";

export type HostPlatform = "macos" | "windows" | "unsupported";
export function currentPlatform(platform = process.platform): HostPlatform {
  if (platform === "darwin") return "macos";
  if (platform === "win32") return "windows";
  return "unsupported";
}
export function isSupportedPlatform(): boolean {
  return currentPlatform() !== "unsupported";
}
export function resolveDshHome(env: NodeJS.ProcessEnv = process.env): string {
  const explicit = env.DSH_HOME;
  if (typeof explicit === "string" && explicit.trim()) return path.resolve(explicit.trim());
  return path.join(os.homedir(), ".dsh");
}
export interface DataPaths { home: string; root: string; shotsDir: string; tempDir?: string }
export function resolveDataPaths(home = resolveDshHome()): DataPaths {
  const root = path.join(home, "pinpoint");
  return { home, root, shotsDir: path.join(root, "shots") };
}
export function isPathInside(root: string, candidate: string): boolean {
  const resolvedRoot = path.resolve(root);
  const resolved = path.resolve(candidate);
  const rel = path.relative(resolvedRoot, resolved);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return false;
  return true;
}
export async function ensurePrivateDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
  if (currentPlatform() !== "windows") {
    try { await fs.chmod(dir, 0o700); } catch { /* best effort only */ }
  }
}
export async function privateChmod(file: string): Promise<void> {
  if (currentPlatform() === "windows") return;
  try { await fs.chmod(file, 0o600); } catch { /* best effort only */ }
}

function sleep(ms: number): Promise<void> { return new Promise((resolve) => setTimeout(resolve, ms)); }
const RETRYABLE = new Set(["EPERM", "EACCES", "EBUSY", "ENOTEMPTY", "EMFILE"]);

export async function retryFs<T>(fn: () => Promise<T>, attempts = 6, baseDelayMs = 35): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); } catch (error) {
      lastError = error;
      const code = (error as { code?: string }).code;
      if (!code || !RETRYABLE.has(code) || i === attempts - 1) throw error;
      await sleep(baseDelayMs * (i + 1));
    }
  }
  throw lastError;
}

/** Durable replace with same-directory staging; retries file-in-use errors on Windows and macOS. */
export async function atomicReplace(filePath: string, data: string | Uint8Array): Promise<void> {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  const temp = path.join(dir, `.${path.basename(filePath)}.${process.pid}.${randomUUID()}.tmp`);
  let handle: fs.FileHandle | undefined;
  try {
    handle = await fs.open(temp, "wx", 0o600);
    await handle.writeFile(data);
    try { await handle.sync(); } catch { /* sync is best effort on some volumes */ }
    await handle.close(); handle = undefined;
    await retryFs(() => fs.rename(temp, filePath));
    await privateChmod(filePath);
    try {
      const dirHandle = await fs.open(dir, "r");
      try { await dirHandle.sync(); } catch { /* directory sync unsupported on Windows */ }
      await dirHandle.close();
    } catch { /* best effort */ }
  } catch (error) {
    try { await handle?.close(); } catch { /* ignore */ }
    try { await fs.unlink(temp); } catch { /* ignore cleanup failure */ }
    throw error;
  }
}

export async function safeUnlink(filePath: string): Promise<boolean> {
  try { await retryFs(() => fs.unlink(filePath)); return true; } catch (error) {
    if ((error as { code?: string }).code === "ENOENT") return false;
    throw error;
  }
}

export async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const text = await fs.readFile(filePath, "utf8");
    return JSON.parse(text) as T;
  } catch (error) {
    if ((error as { code?: string }).code === "ENOENT") return fallback;
    throw error;
  }
}
