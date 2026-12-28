export interface ModifierEventLike { metaKey?: boolean; ctrlKey?: boolean; altKey?: boolean; shiftKey?: boolean; isComposing?: boolean; keyCode?: number; key?: string }

export function isApplePlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  const platform = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ?? navigator.platform ?? "";
  return /mac|iphone|ipad|ipod/i.test(platform);
}
export function modifierKeyLabel(): string {
  return isApplePlatform() ? "⌘" : "Ctrl";
}
export function modifierEventMatches(event: ModifierEventLike): boolean {
  return isApplePlatform() ? Boolean(event.metaKey) : Boolean(event.ctrlKey);
}
export function isImeComposing(event: ModifierEventLike): boolean {
  return Boolean(event.isComposing) || event.keyCode === 229 || event.key === "Process";
}
