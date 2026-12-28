import { API_PREFIX } from "../shared/protocol";

/** Authenticated local screenshot URL used as a thumbnail in Codex-style annotation rows. */
export function shotUrl(id: string | undefined): string {
  return id ? API_PREFIX + "/shots/" + encodeURIComponent(id) : "";
}
