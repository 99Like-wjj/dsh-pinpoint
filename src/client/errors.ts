import { ApiError } from "./api";
import type { Translate } from "./types";

export function describeError(error: unknown, t: Translate): string {
  if (error instanceof ApiError) {
    if (error.status === 401) return t("errors.auth");
    if (error.status === 403) return t("errors.forbidden");
    if (error.status === 409 || error.stale) return t("errors.conflict");
    if (error.status === 0) return t("errors.network");
    return error.message || t("errors.unknown");
  }
  if (error instanceof Error && error.message) return error.message;
  return t("errors.unknown");
}
