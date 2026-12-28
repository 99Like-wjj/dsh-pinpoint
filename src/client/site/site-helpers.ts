import type { PinpointSettings, SiteAuthorization, SiteExtensionDeclaration, SiteExtensionMode, SiteExtensionObject } from "../../shared/protocol";
import { normalizeOrigin, sanitizeSiteDeclaration } from "../../shared/site-extension";

export interface SiteMatch {
  origin: string;
  authorized: boolean;
  declaration: SiteExtensionDeclaration | null;
  authorization?: SiteAuthorization;
}

export function matchSite(sites: readonly SiteAuthorization[], origin: string | null | undefined): SiteMatch | null {
  if (!origin || !Array.isArray(sites)) return null;
  let normalized: string;
  try { normalized = normalizeOrigin(origin); } catch { return null; }
  const auth = sites.find((site) => site.origin === normalized);
  if (!auth || !auth.enabled) return { origin: normalized, authorized: false, declaration: null, ...(auth ? { authorization: auth } : {}) };
  const declaration = auth.declaration ? safeDeclaration(auth.declaration) : null;
  return { origin: normalized, authorized: true, declaration, authorization: auth };
}

export function safeDeclaration(value: unknown): SiteExtensionDeclaration | null {
  try { return sanitizeSiteDeclaration(value); } catch { return null; }
}

export function siteObjects(declaration: SiteExtensionDeclaration | null | undefined): SiteExtensionObject[] {
  return Array.isArray(declaration?.objects) ? declaration!.objects! : [];
}

export function siteModes(declaration: SiteExtensionDeclaration | null | undefined): SiteExtensionMode[] {
  return Array.isArray(declaration?.modes) ? declaration!.modes! : [];
}

/** Resolve the selectors a site mode restricts picking to; null means standard picking. */
export function modeSelectors(declaration: SiteExtensionDeclaration | null | undefined, modeId: string | null): string[] | null {
  if (!declaration || !modeId) return null;
  const mode = siteModes(declaration).find((m) => m.id === modeId);
  if (!mode) return null;
  return mode.selectors.filter((s) => typeof s === "string" && s.trim().length > 0);
}

/** Validate a site-supplied object selector and label for an object-based annotation. */
export function findSiteObject(declaration: SiteExtensionDeclaration | null | undefined, objectId: string | null | undefined): SiteExtensionObject | null {
  if (!declaration || !objectId) return null;
  return siteObjects(declaration).find((o) => o.id === objectId) ?? null;
}

export function filterSites(sites: readonly SiteAuthorization[], query: string): SiteAuthorization[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...sites];
  return sites.filter((s) => s.origin.toLowerCase().includes(q));
}

/** Client-side preview filter matching Host's screenshot policy (always vs region-only). */
export function previewScreenshotPolicy(settings: PinpointSettings, kind: "element" | "region" | "text" | "cell-range" | "reply-text"): boolean {
  if (settings.screenshotPolicy === "region-only") return kind === "region";
  if (kind === "reply-text") return false;
  if (kind === "cell-range") return false;
  return true;
}
