import React from "react";
import type { PinpointController } from "../controller";
import type { Translate } from "../types";
import { usePinpoint } from "../hooks";
import type { PinpointSettings } from "../../shared/protocol";
import { SettingsIcon } from "./icons";

export function PinpointSettingsIcon({ size = 16, className }: { size?: number; active?: boolean; className?: string }) {
  return React.createElement(SettingsIcon, { size, className });
}

function SettingsSection({ controller }: { controller: PinpointController }) {
  const state = usePinpoint(controller);
  const t = controller.t;
  const radioName = React.useId();
  const [saved, setSaved] = React.useState(false);
  const [busySite, setBusySite] = React.useState<string | null>(null);
  const savedTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    void controller.loadSites();
    void controller.loadHealth();
    return () => { if (savedTimer.current) clearTimeout(savedTimer.current); };
  }, [controller]);

  const change = async (patch: Partial<PinpointSettings>) => {
    const ok = await controller.updateSettings(patch);
    if (ok) {
      setSaved(true);
      if (savedTimer.current) clearTimeout(savedTimer.current);
      savedTimer.current = setTimeout(() => { savedTimer.current = null; setSaved(false); }, 1800);
    }
  };

  const revoke = async (origin: string) => {
    if (busySite) return;
    setBusySite(origin);
    try { await controller.setSiteEnabled(origin, false); } finally { setBusySite(null); }
  };

  const settings = state.settings;
  const enabledSites = state.sites.filter((site) => site.enabled);
  const health = state.health;

  return React.createElement("section", { className: "pin-settings", "data-pinpoint-ui": "", "data-pinpoint-settings": "" },
    React.createElement("header", { className: "pin-settings-head" },
      React.createElement("h2", { className: "pin-settings-title" }, t("settings.title")),
      React.createElement("p", { className: "pin-settings-desc" }, t("settings.description")),
    ),
    React.createElement("div", { className: "pin-settings-card", role: "group", "aria-label": t("settings.screenshotHeading") },
      React.createElement("h3", { className: "pin-settings-h3" }, t("settings.screenshotHeading")),
      state.settingsLoading ? React.createElement("p", { className: "pin-hint", role: "status" }, t("settings.loading")) : null,
      React.createElement("label", { className: "pin-radio" },
        React.createElement("input", {
          type: "radio", name: radioName, value: "always",
          checked: settings.screenshotPolicy === "always", disabled: state.settingsLoading,
          onChange: () => { void change({ screenshotPolicy: "always" }); },
        }),
        React.createElement("span", { className: "pin-radio-body" },
          React.createElement("span", { className: "pin-radio-label" }, t("settings.policyAlways")),
          React.createElement("span", { className: "pin-hint" }, t("settings.policyAlwaysHint")),
        ),
      ),
      React.createElement("label", { className: "pin-radio" },
        React.createElement("input", {
          type: "radio", name: radioName, value: "region-only",
          checked: settings.screenshotPolicy === "region-only", disabled: state.settingsLoading,
          onChange: () => { void change({ screenshotPolicy: "region-only" }); },
        }),
        React.createElement("span", { className: "pin-radio-body" },
          React.createElement("span", { className: "pin-radio-label" }, t("settings.policyRegionOnly")),
          React.createElement("span", { className: "pin-hint" }, t("settings.policyRegionOnlyHint")),
        ),
      ),
      React.createElement("p", { className: "pin-settings-note", role: "note" }, t("settings.usageNote")),
      React.createElement("label", { className: "pin-check" },
        React.createElement("input", { type: "checkbox", checked: settings.highlightPins === true, disabled: state.settingsLoading, onChange: (e) => { void change({ highlightPins: e.currentTarget.checked }); } }),
        React.createElement("span", { className: "pin-radio-body" },
          React.createElement("span", { className: "pin-radio-label" }, t("settings.highlightHeading")),
          React.createElement("span", { className: "pin-hint" }, t("settings.highlightDescription")),
        ),
      ),
      saved ? React.createElement("p", { className: "pin-settings-saved", role: "status", "aria-live": "polite" }, t("settings.saved")) : null,
      state.settingsError ? React.createElement("div", { className: "pin-settings-error", role: "alert" },
        React.createElement("span", null, t("settings.saveFailed") + " " + state.settingsError),
        React.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadSettings() }, t("settings.retry")),
      ) : null,
    ),
    React.createElement("div", { className: "pin-settings-card", role: "group", "aria-label": t("settings.siteHeading") },
      React.createElement("h3", { className: "pin-settings-h3" }, t("settings.siteHeading")),
      React.createElement("p", { className: "pin-hint" }, t("settings.siteDescription")),
      React.createElement("p", { className: "pin-hint" }, t("settings.sitePromptNote")),
      state.sitesLoading ? React.createElement("p", { className: "pin-hint", role: "status" }, t("settings.loading")) : null,
      state.sitesError ? React.createElement("div", { className: "pin-settings-error", role: "alert" },
        React.createElement("span", null, t("settings.siteLoadFailed") + " " + state.sitesError),
        React.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadSites() }, t("settings.retry")),
      ) : null,
      !state.sitesLoading && !state.sitesError && enabledSites.length === 0
        ? React.createElement("p", { className: "pin-hint" }, t("settings.siteEmpty"))
        : null,
      enabledSites.length > 0 ? React.createElement("ul", { className: "pin-site-list" },
        enabledSites.map((site) => React.createElement("li", { key: site.origin, className: "pin-site-row" },
          React.createElement("span", { className: "pin-site-origin", title: site.origin }, site.origin),
          React.createElement("span", { className: "pin-chip" }, t("settings.siteEnabled")),
          site.declaration ? React.createElement("span", { className: "pin-hint" }, (site.declaration.label || site.declaration.id).slice(0, 80)) : null,
          React.createElement("span", { className: "pin-editor-spacer" }),
          React.createElement("button", {
            type: "button", className: "pin-btn pin-btn-danger", disabled: busySite !== null,
            "aria-label": t("settings.siteRevokeLabel", { origin: site.origin }),
            onClick: () => void revoke(site.origin),
          }, t("settings.siteRevoke")),
        )),
      ) : null,
    ),
    React.createElement("div", { className: "pin-settings-card", role: "group", "aria-label": t("settings.healthUnknown") },
      health?.storage === "memory"
        ? React.createElement("p", { className: "pin-settings-warn", role: "status" }, t("settings.storageDegraded"))
        : null,
      health?.error
        ? React.createElement("div", { className: "pin-settings-error", role: "alert" },
            React.createElement("span", null, t("settings.healthFailed") + " " + health.error),
            React.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadHealth() }, t("settings.retry")),
          )
        : null,
      React.createElement("p", { className: "pin-hint" },
        health?.storage === "durable" ? t("settings.healthOk") : health?.storage === "memory" ? t("settings.healthMemory") : health?.error ? "" : t("settings.healthUnknown"),
        health?.version ? " · " + t("settings.version", { version: health.version }) : "",
      ),
    ),
  );
}

export function createSettingsSection(controller: PinpointController) {
  return function PinpointSettingsSlot(_props: Record<string, unknown>): React.ReactElement {
    return React.createElement(SettingsSection, { controller });
  };
}

export { SettingsIcon as PinpointSettingsIconGlyph };
export type { Translate };
