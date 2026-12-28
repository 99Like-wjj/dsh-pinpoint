import type { SiteAuthorization, SiteExtensionDeclaration, SiteExtensionRef } from "../shared/protocol.ts";
import { normalizeOrigin, sanitizeSiteDeclaration } from "../shared/site-extension.ts";

export type SiteListLike = readonly SiteAuthorization[] | ReadonlyMap<string, SiteAuthorization>;

function isMapLike(sites: SiteListLike): sites is ReadonlyMap<string, SiteAuthorization> {
  return !Array.isArray(sites) && typeof (sites as { get?: unknown }).get === "function";
}

/** Look up a site authorization by origin, normalizing the lookup key. Returns null on any invalid input. */
export function getSiteAuthorization(sites: SiteListLike | null | undefined, origin: string): SiteAuthorization | null {
  if (!sites) return null;
  let normalized: string;
  try { normalized = normalizeOrigin(origin); } catch { return null; }
  if (isMapLike(sites)) return sites.get(normalized) ?? null;
  const list = sites as readonly SiteAuthorization[];
  for (const site of list) {
    if (site && site.origin === normalized) return site;
  }
  return null;
}

/***
 * Resolve an item's siteExtension reference. Only an enabled origin whose current, valid
 * declaration has the same id as the annotation reference is authorized.
 */
export function resolveAuthorizedExtension(
  sites: SiteListLike | null | undefined,
  ref: SiteExtensionRef | null | undefined,
): { site: SiteAuthorization; declaration: SiteExtensionDeclaration } | null {
  if (!ref || typeof ref.siteOrigin !== "string" || typeof ref.extensionId !== "string") return null;
  const site = getSiteAuthorization(sites, ref.siteOrigin);
  if (!site || site.enabled !== true || !site.declaration) return null;
  let declaration: SiteExtensionDeclaration;
  try { declaration = sanitizeSiteDeclaration(site.declaration); } catch { return null; }
  if (declaration.id !== ref.extensionId) return null;
  return { site, declaration };
}

/** Strip siteExtension from annotations that are no longer covered by a live authorization + matching declaration. */
export function stripUnauthorizedSiteExtensions<T extends { siteExtension?: SiteExtensionRef }>(
  items: readonly T[],
  sites: SiteListLike | null | undefined,
): T[] {
  return items.map((item) => {
    if (!item.siteExtension) return item;
    if (resolveAuthorizedExtension(sites, item.siteExtension)) return item;
    const copy = { ...item };
    delete copy.siteExtension;
    return copy;
  });
}

