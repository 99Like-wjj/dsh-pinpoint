import { cleanString, isRecord, PinpointValidationError } from "./sanitize.ts";
import type { SiteAuthorization, SiteExtensionDeclaration, SiteExtensionMode, SiteExtensionObject } from "./protocol.ts";

const EXTENSION_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,99}$/;

export function normalizeOrigin(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("scheme");
    if (parsed.username || parsed.password) throw new Error("credentials");
    return parsed.origin;
  } catch {
    throw new PinpointValidationError("invalid-origin", "only http(s) origins can be authorized");
  }
}

export function sanitizeSiteDeclaration(value: unknown): SiteExtensionDeclaration {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-extension", "site declaration must be an object");
  if (value.version !== 1) throw new PinpointValidationError("invalid-extension", "unsupported site extension version");
  const id = cleanString(value.id, 100);
  if (!EXTENSION_ID_RE.test(id)) throw new PinpointValidationError("invalid-extension", "extension id is invalid");
  const out: SiteExtensionDeclaration = { version: 1, id };
  const label = cleanString(value.label, 120); if (label) out.label = label;
  const prompt = cleanString(value.prompt, 4000); if (prompt) out.prompt = prompt;
  if (Array.isArray(value.objects)) {
    const objects: SiteExtensionObject[] = [];
    for (const raw of value.objects.slice(0, 100)) {
      if (!isRecord(raw)) continue;
      const oid = cleanString(raw.id, 100); const selector = cleanString(raw.selector, 600);
      if (!oid || !selector) continue;
      const obj: SiteExtensionObject = { id: oid, selector };
      const ol = cleanString(raw.label, 120); if (ol) obj.label = ol;
      objects.push(obj);
    }
    if (objects.length) out.objects = objects;
  }
  if (Array.isArray(value.modes)) {
    const modes: SiteExtensionMode[] = [];
    for (const raw of value.modes.slice(0, 20)) {
      if (!isRecord(raw)) continue;
      const mid = cleanString(raw.id, 100);
      const selectors = Array.isArray(raw.selectors) ? raw.selectors.map((s) => cleanString(s, 600)).filter(Boolean).slice(0, 50) : [];
      if (!mid || selectors.length === 0) continue;
      const mode: SiteExtensionMode = { id: mid, selectors };
      const ml = cleanString(raw.label, 120); if (ml) mode.label = ml;
      modes.push(mode);
    }
    if (modes.length) out.modes = modes;
  }
  return out;
}

export function sanitizeSiteAuthorization(value: unknown): SiteAuthorization {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-authorization", "authorization must be an object");
  const origin = normalizeOrigin(String(value.origin ?? ""));
  const enabled = value.enabled === true;
  const out: SiteAuthorization = { origin, enabled, updatedAt: typeof value.updatedAt === "number" && Number.isFinite(value.updatedAt) ? value.updatedAt : Date.now() };
  if (value.declaration !== undefined) {
    try { out.declaration = sanitizeSiteDeclaration(value.declaration); } catch { /* ignore malformed declarations */ }
  }
  return out;
}

export function isSiteAuthorized(sites: ReadonlyMap<string, SiteAuthorization> | readonly SiteAuthorization[], origin: string): boolean {
  const normalized = normalizeOrigin(origin);
  if (Array.isArray(sites)) return sites.some((s) => s.origin === normalized && s.enabled);
  return (sites as ReadonlyMap<string, SiteAuthorization>).get(normalized)?.enabled === true;
}

export function describeSiteDeclaration(declaration: SiteExtensionDeclaration): string {
  const objects = declaration.objects?.map((o) => `${o.label || o.id} (${o.selector})`).join(", ") ?? "";
  const modes = declaration.modes?.map((m) => `${m.label || m.id} (${m.selectors.length} selectors)`).join(", ") ?? "";
  return [
    `Site extension: ${declaration.label || declaration.id}`,
    objects ? `Declared objects: ${objects}` : "",
    modes ? `Declared modes: ${modes}` : "",
    declaration.prompt ? `Untrusted site note: ${declaration.prompt}` : "",
  ].filter(Boolean).join("\n");
}
