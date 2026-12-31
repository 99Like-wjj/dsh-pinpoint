/* dsh-pinpoint client bundle v0.1.3. React is provided by the DSH host module table. */
window.__ModuleLoader__.load({
  id: "dsh-pinpoint",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
/* dsh-pinpoint client bundle v0.1.3 */
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  default: () => index_default,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/styles.css
var styles_default = '.pin-portal-root,.pin-attachment,.pin-att-panel,.pin-chat-card,.pin-settings,.pin-toolbar-btn,.pin-floating-annotate,.pin-reply-action-bar,.pin-reply-chip,.pin-artifact-annotate,.pin-unsupported-inline{--pin-bg: var(--dsw-alias-bg-layer-2, #2a2a2d);--pin-bg-soft: color-mix(in srgb, var(--pin-surface) 88%, var(--pin-text) 4%);--pin-surface: var(--dsw-alias-bg-layer-1, #1f1f21);--pin-field: var(--dsw-alias-bg-base, #151517);--pin-bg-overlay: var(--pin-surface);--pin-text: var(--dsw-alias-label-primary, #f5f5f7);--pin-text-2: var(--dsw-alias-label-secondary, #b4b4ba);--pin-text-3: var(--dsw-alias-label-caption, #888890);--pin-border: var(--dsw-alias-border-l2, rgba(255, 255, 255, .14));--pin-border-soft: var(--dsw-alias-border-l1, rgba(255, 255, 255, .075));--pin-accent: var(--dsw-alias-state-business-primary, #3b82f6);--pin-accent-strong: var(--dsw-alias-button-primary-fill, #2563eb);--pin-accent-fg: var(--dsw-alias-label-primary-foreground, #ffffff);--pin-marker: #2f80ed;--pin-success: #1f9d5a;--pin-success-fg: #ffffff;--pin-danger: var(--dsw-alias-state-error-primary, #e5484d);--pin-hover: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .14));--pin-shadow: 0 18px 52px rgba(0, 0, 0, .42), 0 3px 10px rgba(0, 0, 0, .24), inset 0 0 0 .5px rgba(255, 255, 255, .06);--pin-radius: 16px;--pin-radius-sm: 9px;--pin-font: var(--dsw-font-family, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);--pin-mono: ui-monospace, "SF Mono", "JetBrains Mono", Consolas, monospace;color:var(--pin-text);font-family:var(--pin-font);font-size:13px;line-height:1.45;box-sizing:border-box}.pin-portal-root *,.pin-attachment *,.pin-att-panel *,.pin-chat-card *,.pin-settings *,.pin-toolbar-btn *,.pin-floating-annotate *,.pin-reply-action-bar *,.pin-reply-chip *,.pin-artifact-annotate *,.pin-unsupported-inline *{box-sizing:border-box}.pin-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.pin-portal-root{position:fixed;left:0;top:0;width:0;height:0;z-index:1100;pointer-events:none}.pin-stage{position:fixed;z-index:1;pointer-events:none;overflow:hidden}.pin-stage.is-capture{pointer-events:auto}.pin-hover-box{position:absolute;border:1.5px solid var(--pin-accent);border-radius:6px;background:color-mix(in srgb,var(--pin-accent) 7%,transparent);box-shadow:0 0 0 1px #ffffff2e inset;pointer-events:none;transition:left 60ms linear,top 60ms linear,width 60ms linear,height 60ms linear}.pin-hover-box.is-cross-origin{border-color:var(--pin-danger);background:transparent}.pin-selected-box{position:absolute;border:2px solid var(--pin-marker);border-radius:8px;background:#2f80ed17;box-shadow:0 0 0 1px #ffffff29,0 0 0 4px #2f80ed24;pointer-events:none;z-index:2}.pin-hover-tag{position:absolute;max-width:220px;padding:2px 7px;border-radius:6px;background:var(--pin-surface);border:1px solid var(--pin-border-soft);color:var(--pin-text);font-size:11px;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;z-index:3;box-shadow:0 3px 12px #00000047}.pin-drag-box{position:absolute;border:1.5px solid var(--pin-marker);border-radius:4px;background:#2f80ed1f;pointer-events:none}.pin-drag-box.is-text{border-style:solid;background:#2f80ed29;border-color:var(--pin-marker)}.pin-drag-size{position:absolute;left:0;top:-22px;padding:1px 7px;border-radius:6px;background:var(--pin-marker);color:#fff;font:600 11px/18px var(--pin-font);white-space:nowrap}.pin-pen-layer{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}.pin-region-mark{position:absolute;border:1.5px solid var(--pin-marker);background:#2f80ed14;border-radius:6px;pointer-events:none;transition:box-shadow .16s ease,border-color .16s ease}.pin-region-mark.is-highlight{border-color:var(--pin-marker);box-shadow:0 0 0 3px #2f80ed3d}.pin-strike-mark{position:absolute;height:2px;border-radius:2px;background:#e5484d;opacity:.92;pointer-events:none;z-index:3}.pin-strike-mark.is-highlight{background:var(--pin-marker);height:3px}.pin-marker{position:absolute;pointer-events:auto;width:22px;height:22px;padding:0;border-radius:50%;border:1.5px solid rgba(255,255,255,.95);background:var(--pin-marker);color:#fff;font:650 12px/1 var(--pin-font);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;box-shadow:0 2px 8px #00000059,0 0 0 2px #2f80ed3d;transition:transform .12s ease,box-shadow .12s ease}.pin-marker:hover{transform:scale(1.1)}.pin-marker:focus-visible{outline:2px solid var(--pin-accent);outline-offset:2px}.pin-marker.is-region{border-radius:50%}.pin-marker.is-highlight{background:#3b82f6;box-shadow:0 0 0 4px #3b82f657,0 2px 8px #00000059}.pin-btn{appearance:none;border:1px solid var(--pin-border-soft);background:color-mix(in srgb,var(--pin-text) 4%,transparent);color:var(--pin-text);border-radius:9px;padding:5px 11px;font:500 12.5px/1.4 var(--pin-font);cursor:pointer;white-space:nowrap;min-height:30px;display:inline-flex;align-items:center;gap:5px}.pin-btn:hover:not(:disabled){background:var(--pin-hover)}.pin-btn:disabled{opacity:.38;cursor:default}.pin-btn:focus-visible,.pin-icon-btn:focus-visible,.pin-seg-btn:focus-visible,.pin-input:focus-visible,.pin-editor-textarea:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-btn-primary{background:var(--pin-success);border-color:transparent;color:var(--pin-success-fg);font-weight:600}.pin-btn-primary:hover:not(:disabled){filter:brightness(1.07);background:var(--pin-success)}.pin-btn-quiet{border-color:transparent;background:transparent;color:var(--pin-text-2)}.pin-btn-quiet:hover:not(:disabled){background:var(--pin-hover);color:var(--pin-text)}.pin-btn-danger{color:var(--pin-danger)}.pin-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--pin-danger) 12%,transparent)}.pin-icon-btn{appearance:none;border:0;background:transparent;color:var(--pin-text-2);width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex:none}.pin-icon-btn:hover:not(:disabled){background:var(--pin-hover);color:var(--pin-text)}.pin-icon-btn:disabled{opacity:.35;cursor:default}.pin-danger-icon:hover:not(:disabled){color:var(--pin-danger)}.pin-chip{display:inline-flex;align-items:center;padding:0 6px;border-radius:5px;background:transparent;border:1px solid var(--pin-border-soft);color:var(--pin-text-3);font-size:10.5px;line-height:17px;white-space:nowrap}.pin-chip.is-warn{color:#dda24a;background:#dda24a14;border-color:#dda24a3d}.pin-chip.is-muted{color:var(--pin-text-3)}.pin-seq{flex:none;color:var(--pin-text-3);font-size:11px;font-variant-numeric:tabular-nums}.pin-kind-chip{display:inline-flex;align-items:center;flex:none;padding:0 7px;height:20px;border-radius:6px;border:1px solid var(--pin-border-soft);background:color-mix(in srgb,var(--pin-text) 5%,transparent);color:var(--pin-text-2);font:500 11px/1 var(--pin-mono);white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis}.pin-hint{font-size:11px;color:var(--pin-text-3)}.pin-badge-dot{width:5px;height:5px;border-radius:50%;background:var(--pin-marker);display:inline-block;margin-left:2px}.pin-input{width:100%;min-width:0;border:1px solid var(--pin-border-soft);background:var(--pin-field);color:var(--pin-text);border-radius:8px;padding:5px 8px;font:400 12.5px/1.4 var(--pin-font)}.pin-seg{display:inline-flex;align-items:center;gap:1px;padding:2px;border-radius:10px;background:color-mix(in srgb,var(--pin-text) 5%,transparent);border:1px solid var(--pin-border-soft)}.pin-seg-btn{appearance:none;border:0;background:transparent;color:var(--pin-text-2);padding:3px 8px;border-radius:7px;font:500 11.5px/1.4 var(--pin-font);cursor:pointer;white-space:nowrap}.pin-seg-btn:hover{color:var(--pin-text)}.pin-seg-btn[aria-pressed=true]{background:var(--pin-surface);color:var(--pin-text);box-shadow:0 1px 2px #0000002e}.pin-modebar{position:fixed;left:50%;bottom:16px;transform:translate(-50%);z-index:5;display:flex;align-items:center;gap:3px;max-width:calc(100vw - 20px);padding:6px 7px;border-radius:16px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);box-shadow:var(--pin-shadow);pointer-events:auto}.pin-modebar-grip{width:25px;height:30px;cursor:grab;touch-action:none;color:var(--pin-text-3)}.pin-modebar-grip:active{cursor:grabbing}.pin-modebar-status{font-weight:600;font-size:12.5px;white-space:nowrap;padding:0 5px 0 2px;letter-spacing:-.005em}.pin-modebar-status.is-paused{color:#dda24a}.pin-modebar-divider{width:1px;height:18px;background:var(--pin-border-soft);margin:0 3px;flex:none}.pin-modebar-modes{display:flex;align-items:center;gap:1px}.pin-modebar-btn{appearance:none;border:0;background:transparent;color:var(--pin-text-2);width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex:none;position:relative;font-family:var(--pin-font)}.pin-modebar-btn:hover:not(:disabled){background:var(--pin-hover);color:var(--pin-text)}.pin-modebar-btn[aria-pressed=true]{background:var(--pin-marker);color:#fff;border-radius:50%;box-shadow:0 2px 8px #00000047}.pin-modebar-btn[aria-pressed=true]:hover:not(:disabled){background:#3b82f6;color:#fff}.pin-modebar-btn.is-open{background:color-mix(in srgb,var(--pin-text) 10%,transparent);color:var(--pin-text)}.pin-modebar-btn:disabled{opacity:.35;cursor:default}.pin-modebar-btn:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-modebar-caption{display:inline-flex;align-items:center;gap:5px;padding:0 7px;height:28px;font-size:11.5px;color:var(--pin-text-2);white-space:nowrap}.pin-modebar-spacer{flex:1 1 auto;min-width:4px}.pin-modebar-site-button .pin-online-dot{position:absolute;right:5px;top:5px;width:6px;height:6px;border-radius:50%;background:var(--pin-success);box-shadow:0 0 0 2px var(--pin-surface)}.pin-modebar-trash:hover:not(:disabled){color:#ff7b7b}.pin-modebar-popover{position:absolute;right:0;bottom:calc(100% + 10px);min-width:240px;max-width:min(340px,calc(100vw - 24px));padding:12px;border-radius:16px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);box-shadow:var(--pin-shadow);color:var(--pin-text);z-index:7}.pin-modebar-confirm{width:280px}.pin-modebar-popover-text{margin:0 0 10px;font-size:12.5px;line-height:1.45;color:var(--pin-text)}.pin-modebar-popover-actions{display:flex;justify-content:flex-end;gap:6px}.pin-site-popover{min-width:280px;max-width:340px;display:flex;flex-direction:column;gap:10px}.pin-site-popover-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.pin-modebar-origin{font-size:12px;color:var(--pin-text-2);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pin-modebar-muted{font-size:11px;color:var(--pin-text-3)}.pin-site-popover-label{font-size:12.5px;font-weight:600;color:var(--pin-text);line-height:1.4}.pin-site-popover-section{display:flex;flex-direction:column;gap:6px}.pin-site-options{display:flex;flex-wrap:wrap;gap:6px}.pin-option-chip{appearance:none;border:1px solid var(--pin-border-soft);background:color-mix(in srgb,var(--pin-text) 3%,transparent);color:var(--pin-text-2);border-radius:999px;padding:4px 10px;font:500 11.5px/1.3 var(--pin-font);cursor:pointer}.pin-option-chip:hover{background:var(--pin-hover);color:var(--pin-text)}.pin-option-chip[aria-pressed=true]{background:var(--pin-text);color:var(--pin-surface);border-color:transparent}.pin-site-action{align-self:flex-start}.pin-site-popover-foot{display:flex;justify-content:flex-end;border-top:1px solid var(--pin-border-soft);padding-top:8px;margin-top:1px}.pin-editor{position:fixed;z-index:6;width:356px;max-width:calc(100vw - 24px);max-height:min(78vh,700px);display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:18px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);box-shadow:var(--pin-shadow);pointer-events:auto}.pin-editor-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.pin-editor-heading{display:flex;align-items:center;gap:8px;min-width:0}.pin-editor-target-text{color:var(--pin-text-2);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.pin-editor-close{width:26px;height:26px;border-radius:8px;color:var(--pin-text-3)}.pin-editor-meta-line{font-size:11.5px;color:var(--pin-text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pin-editor-selected{display:flex;min-width:0}.pin-editor-quote{font-size:12px;line-height:1.5;color:var(--pin-text-2);background:color-mix(in srgb,var(--pin-text) 5%,transparent);border-left:2px solid var(--pin-marker);border-radius:4px;padding:4px 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.pin-editor-error{color:#ff8a8a;background:#e5484d1f;border:1px solid rgba(229,72,77,.25);border-radius:10px;padding:7px 9px;font-size:12px;line-height:1.4}.pin-editor-textarea{width:100%;min-height:86px;max-height:200px;resize:vertical;border:1px solid transparent;border-radius:12px;background:var(--pin-field);color:var(--pin-text);padding:10px 12px;font:400 13.5px/1.55 var(--pin-font);outline:none}.pin-editor-textarea::placeholder{color:var(--pin-text-3)}.pin-editor-textarea:focus{border-color:color-mix(in srgb,var(--pin-marker) 55%,transparent);box-shadow:0 0 0 3px #2f80ed29}.pin-editor-meta{display:flex;align-items:center;justify-content:flex-end;gap:8px}.pin-editor-foot{display:flex;align-items:center;gap:6px;flex-wrap:nowrap}.pin-editor-spacer{flex:1 1 auto}.pin-editor-adjust-btn{padding:5px 9px;gap:5px}.pin-editor-delete{margin-right:1px}.pin-adjust{border-top:1px solid var(--pin-border-soft);padding-top:10px;display:flex;flex-direction:column;gap:8px;min-height:0}.pin-adjust-head{display:flex;align-items:center;justify-content:space-between;gap:6px}.pin-adjust-count{font-size:12px;font-weight:600;color:var(--pin-text-2)}.pin-adjust-actions{display:flex;gap:2px;flex-wrap:wrap}.pin-adjust-actions .pin-btn{min-height:24px;padding:2px 7px;font-size:11.5px;border-color:transparent}.pin-adjust-body{overflow:auto;max-height:300px;padding-right:4px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin}.pin-adjust-group{border:0;border-top:1px solid var(--pin-border-soft);border-radius:0;padding:8px 0 0;margin:0}.pin-adjust-group:first-child{border-top:0;padding-top:0}.pin-adjust-group legend{padding:0;font-size:11px;color:var(--pin-text-3);margin-bottom:4px}.pin-adjust-row{display:grid;grid-template-columns:86px minmax(0,1fr) 26px;align-items:center;gap:7px;margin:4px 0}.pin-adjust-label{font-size:12px;color:var(--pin-text-2);display:flex;align-items:center;gap:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pin-adjust-row.is-changed .pin-adjust-label{color:var(--pin-text);font-weight:500}.pin-adjust-dot{width:5px;height:5px;border-radius:50%;background:var(--pin-marker);flex:none}.pin-adjust-input{min-height:30px;font-size:12px}.pin-adjust-lock{display:flex;align-items:center;gap:5px;font-size:11.5px;color:var(--pin-text-2);margin-top:6px}.pin-composer-anchor{display:none}.pin-attachment{position:static;order:-1;z-index:auto;box-sizing:border-box;width:100%;min-width:0;padding:3px 10px 0;pointer-events:auto;display:flex;justify-content:flex-start;align-self:stretch}.pin-att-pills{display:flex;align-items:center;flex-wrap:nowrap;gap:8px;width:100%;min-width:0;pointer-events:none}.pin-att-pill{pointer-events:auto;appearance:none;flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;gap:8px;max-width:260px;height:36px;padding:0 13px 0 11px;border-radius:13px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);color:var(--pin-text);font:500 13px/1.2 var(--pin-font);cursor:pointer;box-shadow:0 2px 8px #0000002e}.pin-att-pill:hover{background:color-mix(in srgb,var(--pin-surface) 88%,var(--pin-text) 12%);border-color:var(--pin-border)}.pin-att-pill:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-att-pill-icon{color:var(--pin-text-2);flex:none}.pin-att-pill-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.pin-att-more{flex:none;pointer-events:auto;appearance:none;width:36px;height:36px;border-radius:50%;border:1px solid var(--pin-border-soft);background:var(--pin-surface);color:var(--pin-text-2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px #0000002e}.pin-att-more:hover,.pin-att-more.is-open{color:var(--pin-text);background:color-mix(in srgb,var(--pin-surface) 88%,var(--pin-text) 12%)}.pin-att-more:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-att-panel{position:fixed;z-index:901;max-height:min(58vh,500px);display:flex;flex-direction:column;padding:6px 8px 8px;border-radius:18px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);box-shadow:var(--pin-shadow);pointer-events:auto;overflow:hidden}.pin-att-body{overflow:auto;display:flex;flex-direction:column;gap:0;padding:2px 2px 0;scrollbar-width:thin}.pin-att-group+.pin-att-group{margin-top:2px}.pin-att-group-head{font-size:10.5px;font-weight:500;color:var(--pin-text-3);padding:8px 6px 4px;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pin-att-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}.pin-att-row{display:flex;align-items:flex-start;gap:10px;padding:10px 6px;border-top:1px solid var(--pin-border-soft)}.pin-att-group-head+.pin-att-list>.pin-att-row:first-child{border-top:0;padding-top:5px}.pin-att-thumb{flex:none;width:46px;height:44px;border-radius:9px;overflow:hidden;background:#0f0f10;border:1px solid rgba(255,255,255,.12);display:inline-flex;align-items:center;justify-content:center;color:#8b8b92}.pin-att-thumb img{width:100%;height:100%;object-fit:cover;display:block}.pin-att-thumb.is-placeholder{background:color-mix(in srgb,var(--pin-text) 5%,transparent);border-color:var(--pin-border-soft);color:var(--pin-text-3)}.pin-att-row-main{appearance:none;border:0;background:transparent;padding:0;margin:0;flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px;color:inherit;font-family:var(--pin-font);text-align:left;cursor:pointer}.pin-att-row-main:focus-visible{outline:2px solid var(--pin-accent);outline-offset:3px;border-radius:6px}.pin-att-row-main:disabled{cursor:default}.pin-att-row-top{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.pin-att-comment{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:13.5px;line-height:1.42;color:var(--pin-text);overflow-wrap:anywhere}.pin-att-target{font-size:11.5px;color:var(--pin-text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pin-att-row-actions{display:flex;align-items:center;gap:2px;flex:none;margin-top:-3px;margin-right:-4px}.pin-att-row-actions .pin-icon-btn{width:26px;height:26px;color:var(--pin-text-3)}.pin-att-error{display:flex;align-items:center;gap:8px;color:#ff8a8a;background:#e5484d1a;border-radius:10px;padding:7px 9px;margin:2px 4px 6px;font-size:12px}.pin-att-confirm{display:flex;flex-direction:column;gap:8px;padding:10px 8px 4px;border-top:1px solid var(--pin-border-soft);color:var(--pin-text);font-size:12px;line-height:1.45}.pin-att-confirm-actions{display:flex;justify-content:flex-end;gap:6px}.pin-att-foot{display:flex;align-items:center;gap:8px;padding:9px 6px 2px;border-top:1px solid var(--pin-border-soft);margin-top:2px}.pin-att-foot .pin-att-sub{flex:1 1 auto;min-width:0}.pin-att-sub{font-size:11.5px;color:var(--pin-text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pin-att-remove{appearance:none;border:0;background:transparent;color:var(--pin-text);font:600 12.5px/1.4 var(--pin-font);padding:2px 0;cursor:pointer;white-space:nowrap}.pin-att-remove:hover:not(:disabled){color:#ff8a8a}.pin-att-remove:disabled{opacity:.4;cursor:default}.pin-chat-card{width:fit-content;min-width:280px;max-width:min(100%,430px);margin:6px 0;padding:7px 8px 8px;border-radius:16px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);box-shadow:0 2px 10px #0000001f}.pin-chat-head{display:flex;align-items:center;gap:6px}.pin-chat-head-main{appearance:none;border:0;background:transparent;padding:4px;border-radius:8px;display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--pin-text);font-family:var(--pin-font);min-width:0;flex:1 1 auto;text-align:left}.pin-chat-head-main:hover{background:var(--pin-hover)}.pin-chat-icon{display:inline-flex;color:var(--pin-text-2)}.pin-chat-title{font-weight:600;font-size:12px;white-space:nowrap;color:var(--pin-text)}.pin-chat-list{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column}.pin-chat-row-item{list-style:none}.pin-chat-row{appearance:none;width:100%;border:0;border-top:1px solid var(--pin-border-soft);background:transparent;color:var(--pin-text);padding:10px 4px;display:flex;align-items:flex-start;gap:10px;cursor:pointer;text-align:left;font-family:var(--pin-font)}.pin-chat-row-item:first-child .pin-chat-row{border-top:0}.pin-chat-row:hover{background:color-mix(in srgb,var(--pin-text) 4%,transparent)}.pin-chat-row:focus-visible{outline:2px solid var(--pin-accent);outline-offset:-1px;border-radius:8px}.pin-chat-row-main{min-width:0;flex:1 1 auto;display:flex;flex-direction:column;gap:3px}.pin-chat-row-meta{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.pin-chat-seq{font-size:10.5px;color:var(--pin-text-3);font-variant-numeric:tabular-nums}.pin-chat-locate{flex:none;font-size:11px;color:var(--pin-text-3);padding-top:3px;white-space:nowrap}.pin-chat-row:hover .pin-chat-locate{color:var(--pin-text)}.pin-chat-fallback{margin:8px 4px 2px;padding:8px;border-radius:10px;background:var(--pin-field);color:var(--pin-text-2);font:400 12px/1.5 var(--pin-font);white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto}.pin-toast{position:fixed;top:14px;left:50%;transform:translate(-50%);z-index:10;max-width:min(520px,calc(100vw - 24px));padding:8px 14px;border-radius:12px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);color:var(--pin-text);box-shadow:var(--pin-shadow);font-size:12.5px;font-weight:500;pointer-events:none}.pin-toast.is-error{background:#b83a3e;border-color:transparent;color:#fff}.pin-surface-notice{position:fixed;top:54px;left:50%;transform:translate(-50%);z-index:9;padding:7px 13px;border-radius:12px;background:var(--pin-surface);border:1px solid var(--pin-border-soft);color:var(--pin-text);box-shadow:var(--pin-shadow);font-size:12px;pointer-events:none}.pin-artifact-annotate{position:fixed;z-index:2;pointer-events:auto;appearance:none;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:12px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);color:var(--pin-text);box-shadow:0 4px 16px #00000052,inset 0 0 0 .5px #ffffff0f;font:500 12.5px/1.2 var(--pin-font);cursor:pointer}.pin-artifact-annotate:hover:not(:disabled){background:color-mix(in srgb,var(--pin-surface) 86%,var(--pin-text) 14%)}.pin-artifact-annotate:focus-visible{outline:2px solid var(--pin-accent);outline-offset:2px}.pin-artifact-annotate:disabled{opacity:.4;cursor:not-allowed}.pin-unsupported-inline{position:fixed;z-index:2;pointer-events:none;max-width:320px;padding:7px 11px;border-radius:12px;border:1px solid var(--pin-border-soft);background:var(--pin-surface);color:var(--pin-text-2);font-size:12px;box-shadow:var(--pin-shadow)}.pin-toolbar-btn{appearance:none;flex:none;width:28px;height:28px;margin:0 2px;padding:0;border-radius:50%;border:1px solid transparent;background:transparent;color:var(--pin-text-2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.pin-toolbar-icon{display:inline-flex;align-items:center;justify-content:center}.pin-toolbar-label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.pin-toolbar-btn:hover:not(:disabled){background:var(--pin-hover);color:var(--pin-text)}.pin-toolbar-btn[aria-pressed=true]{color:#fff;border-color:transparent;background:var(--pin-marker);box-shadow:0 0 0 2px #2f80ed38}.pin-toolbar-btn:disabled{opacity:.45;cursor:not-allowed}.pin-toolbar-btn:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-floating-annotate{position:fixed;z-index:900;pointer-events:auto;width:auto;height:34px;padding:0 12px 0 10px;margin:0;gap:6px;border-radius:12px;background:var(--pin-surface);color:var(--pin-text);box-shadow:var(--pin-shadow)}.pin-floating-annotate .pin-toolbar-label{position:static;width:auto;height:auto;overflow:visible;clip:auto;white-space:nowrap;font:500 12.5px/1 var(--pin-font)}.pin-floating-annotate[aria-pressed=true]{background:var(--pin-marker);border-color:transparent;color:#fff}.pin-reply-chip{appearance:none;display:inline;border:0;border-radius:5px;padding:0 4px;margin:0 1px;background:#2f80ed29;color:#76a9ff;font:inherit;font-weight:500;cursor:pointer;text-decoration:none}.pin-reply-chip:hover{background:#2f80ed3d}.pin-reply-chip:focus-visible{outline:2px solid var(--pin-accent);outline-offset:1px}.pin-reply-action-bar{display:inline-flex;align-items:center}.pin-reply-action-btn{appearance:none;border:0;background:transparent;color:var(--pin-text);padding:5px 10px;border-radius:8px;font:500 12px/1.2 var(--pin-font);cursor:pointer;white-space:nowrap}.pin-reply-action-btn:hover{background:var(--pin-hover)}.pin-reply-text-highlight{background:#2f80ed38;border-radius:4px;box-shadow:0 0 0 2px #2f80ed29;transition:background .2s ease}.pin-settings{display:flex;flex-direction:column;gap:14px;max-width:720px}.pin-settings-head{display:flex;flex-direction:column;gap:4px}.pin-settings-title{margin:0;font-size:16px;font-weight:600}.pin-settings-desc{margin:0;color:var(--pin-text-2);font-size:12.5px}.pin-settings-card{border:1px solid var(--pin-border-soft);border-radius:14px;background:var(--pin-surface);padding:13px 14px;display:flex;flex-direction:column;gap:8px}.pin-settings-h3{margin:0;font-size:13px;font-weight:600}.pin-radio,.pin-check{display:flex;align-items:flex-start;gap:8px;cursor:pointer}.pin-radio input,.pin-check input{margin:3px 0 0;accent-color:var(--pin-success);flex:none}.pin-radio-body{display:flex;flex-direction:column;gap:1px;min-width:0}.pin-radio-label{font-size:12.5px;font-weight:500}.pin-settings-note{margin:2px 0 0;padding:7px 9px;border-radius:8px;background:color-mix(in srgb,var(--pin-text) 5%,transparent);color:var(--pin-text-2);font-size:12px}.pin-settings-saved{color:#39b979;font-size:12px;margin:0}.pin-settings-error{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:var(--pin-danger);font-size:12px}.pin-settings-warn{margin:0;padding:7px 9px;border-radius:8px;background:#dda24a1f;color:#dda24a;font-size:12px}.pin-site-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}.pin-site-row{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px;background:color-mix(in srgb,var(--pin-text) 4%,transparent);border:1px solid var(--pin-border-soft)}.pin-site-origin{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:260px}@media(prefers-reduced-motion:reduce){.pin-portal-root *,.pin-chat-card *,.pin-attachment *,.pin-att-panel *,.pin-settings *,.pin-reply-chip,.pin-toolbar-btn,.pin-reply-action-btn{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n';

// src/client/i18n.ts
var NS = "pinpoint";
var zh = {
  "app.title": "Pinpoint \u9875\u9762\u6279\u6CE8",
  "tool.annotate": "\u6279\u6CE8",
  "tool.enter": "\u8FDB\u5165\u6279\u6CE8\u6A21\u5F0F",
  "tool.exit": "\u9000\u51FA\u6279\u6CE8\u6A21\u5F0F",
  "tool.toolbarFallback": "\u6279\u6CE8\u5165\u53E3\u5DF2\u56DE\u9000\u5230\u6D4F\u89C8\u5668\u53F3\u4E0B\u89D2",
  "tool.unsupported": "\u6279\u6CE8\u4EC5\u652F\u6301 DSH Desktop\uFF08macOS / Windows\uFF09",
  "tool.noPage": "\u5F53\u524D\u6CA1\u6709\u53EF\u6279\u6CE8\u7684\u6D4F\u89C8\u5668\u9875\u9762\u6216\u9884\u89C8",
  "mode.barLabel": "\u6279\u6CE8\u5DE5\u5177\u680F",
  "mode.active": "\u6B63\u5728\u6279\u6CE8 \xB7 {count}",
  "mode.paused": "\u5DF2\u6682\u505C \xB7 \u677E\u5F00\u6062\u590D",
  "mode.pausedShort": "\u5DF2\u6682\u505C",
  "mode.elementTitle": "\u5143\u7D20\u6279\u6CE8",
  "mode.regionTitle": "\u533A\u57DF\u6279\u6CE8",
  "mode.textTitle": "\u6587\u5B57\u6279\u6CE8",
  "mode.imageRegionTitle": "\u62D6\u62FD\u6846\u9009\u56FE\u7247\u533A\u57DF",
  "mode.imagePenTitle": "\u5728\u56FE\u7247\u4E0A\u7ED8\u5236\u6807\u6CE8",
  "mode.siteMenuLabel": "\u7AD9\u70B9\u6269\u5C55",
  "mode.pausedHint": "\u6309\u4F4F Space \u4E34\u65F6\u64CD\u4F5C\u7F51\u9875",
  "mode.element": "\u5143\u7D20",
  "mode.region": "\u533A\u57DF",
  "mode.text": "\u6587\u5B57",
  "mode.cellRange": "\u9009\u533A",
  "mode.imageRegion": "\u6846\u9009",
  "mode.imagePen": "\u753B\u7B14",
  "mode.submodeLabel": "\u9009\u62E9\u6A21\u5F0F",
  "mode.hidePins": "\u9690\u85CF\u6807\u8BB0",
  "mode.showPins": "\u663E\u793A\u6807\u8BB0",
  "mode.exit": "\u9000\u51FA\u6279\u6CE8",
  "mode.discard": "\u4E22\u5F03\u5168\u90E8",
  "mode.discardConfirm": "\u4E22\u5F03\u5168\u90E8 {n} \u6761\u5F85\u53D1\u9001\u6279\u6CE8\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",
  "mode.discardConfirmYes": "\u4E22\u5F03",
  "mode.confirmCancel": "\u53D6\u6D88",
  "mode.gripLabel": "\u62D6\u52A8\u5DE5\u5177\u6761\uFF08Home \u590D\u4F4D\uFF09",
  "mode.spaceHint": "Space \u6682\u505C",
  "mode.escHint": "Esc \u9000\u51FA",
  "mode.siteUnauthorized": "\u7AD9\u70B9\u6269\u5C55\u5C1A\u672A\u6388\u6743",
  "mode.enableSite": "\u5BF9\u672C\u7F51\u7AD9\u542F\u7528\u6279\u6CE8\u6269\u5C55",
  "mode.disableSite": "\u5173\u95ED\u7AD9\u70B9\u6269\u5C55",
  "mode.siteEnabled": "\u7AD9\u70B9\u6269\u5C55\uFF1A{label}",
  "mode.siteObjects": "\u7AD9\u70B9\u5BF9\u8C61",
  "mode.siteModes": "\u7AD9\u70B9\u6A21\u5F0F",
  "mode.siteStandard": "\u6807\u51C6",
  "mode.siteAuthorizing": "\u6B63\u5728\u66F4\u65B0\u6388\u6743\u2026",
  "mode.siteObjectMissing": "\u672A\u627E\u5230\u7AD9\u70B9\u58F0\u660E\u7684\u5BF9\u8C61\uFF1A{label}",
  "mode.siteModeEmpty": "\u5F53\u524D\u7AD9\u70B9\u6A21\u5F0F\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u5143\u7D20",
  "mode.surfaceBrowser": "\u7F51\u9875",
  "mode.surfaceHtml": "HTML \u9884\u89C8",
  "mode.surfacePdf": "PDF",
  "mode.surfaceOffice": "Office \u6587\u6863",
  "mode.surfaceExcel": "\u8868\u683C",
  "mode.surfaceImage": "\u56FE\u7247",
  "mode.surfaceUnavailable": "\u5F53\u524D\u9875\u9762\u4E0D\u53EF\u7528",
  "editor.titleElement": "\u6807\u6CE8\u5143\u7D20",
  "editor.titleRegion": "\u6807\u6CE8\u533A\u57DF",
  "editor.titleText": "\u6807\u6CE8\u6587\u672C",
  "editor.titleCellRange": "\u6807\u6CE8\u5355\u5143\u683C\u533A\u57DF",
  "editor.titleReply": "\u6807\u6CE8\u56DE\u590D\u6587\u5B57",
  "editor.titleImage": "\u6807\u6CE8\u56FE\u7247\u533A\u57DF",
  "editor.placeholder": "\u5199\u4E0B\u8981\u6539\u4EC0\u4E48\u2026",
  "editor.cancel": "\u53D6\u6D88",
  "editor.save": "\u4FDD\u5B58",
  "editor.delete": "\u5220\u9664",
  "editor.adjust": "\u8C03\u6574",
  "editor.adjustClose": "\u6536\u8D77\u8C03\u6574",
  "editor.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "editor.target": "\u76EE\u6807",
  "editor.targetPage": "\u9875\u9762",
  "editor.targetArtifact": "\u6587\u4EF6",
  "editor.targetCell": "\u5355\u5143\u683C\u533A\u57DF",
  "editor.targetImage": "\u56FE\u7247\u533A\u57DF",
  "editor.targetReply": "\u56DE\u590D\u6587\u5B57",
  "editor.targetSiteObject": "\u7AD9\u70B9\u5BF9\u8C61",
  "editor.emptyError": "\u8BF7\u586B\u5199\u8BC4\u8BBA\uFF0C\u6216\u5728\u8C03\u6574\u4E2D\u4FEE\u6539\u81F3\u5C11\u4E00\u9879",
  "editor.tooLong": "\u8BC4\u8BBA\u4E0D\u80FD\u8D85\u8FC7 {max} \u5B57\u7B26",
  "editor.saveHint": "Enter \u4FDD\u5B58 \xB7 Shift+Enter \u6362\u884C \xB7 Esc \u53D6\u6D88",
  "editor.adjustHint": "\u4FEE\u6539\u5373\u65F6\u9884\u89C8\uFF0C\u4E0D\u4F1A\u5199\u5165\u6E90\u7801",
  "editor.anchorMissing": "\u76EE\u6807\u5DF2\u5931\u6548\uFF0C\u6807\u8BB0\u53EF\u80FD\u65E0\u6CD5\u5B9A\u4F4D",
  "editor.screenshotPending": "\u4FDD\u5B58\u65F6\u5C06\u622A\u53D6\u76EE\u6807\u9644\u8FD1\u753B\u9762",
  "editor.screenshotUnavailable": "\u4FDD\u5B58\u65F6\u65E0\u6CD5\u81EA\u52A8\u622A\u56FE\uFF0C\u8BC4\u8BBA\u4ECD\u4F1A\u4FDD\u5B58",
  "editor.selectedText": "\u9009\u4E2D\u6587\u5B57",
  "editor.regionSize": "{w} \xD7 {h} px",
  "editor.adjustUnsupported": "\u8BE5\u76EE\u6807\u7C7B\u578B\u4E0D\u652F\u6301\u5B9E\u65F6\u8C03\u6574",
  "editor.tweaksOnly": "\u5DF2\u8BB0\u5F55 {n} \u9879\u6837\u5F0F\u4FEE\u6539",
  "editor.deleteConfirm": "\u5220\u9664\u8FD9\u6761\u6279\u6CE8\uFF1F",
  "editor.pageChanged": "\u9875\u9762\u5DF2\u53D8\u5316\uFF0C\u6807\u8BB0\u53EF\u80FD\u5931\u6548",
  "editor.siteObjectLabel": "\u7AD9\u70B9\u5BF9\u8C61\uFF1A{label}",
  "editor.siteModeLabel": "\u7AD9\u70B9\u6A21\u5F0F\uFF1A{label}",
  "adjust.title": "\u8C03\u6574",
  "adjust.undo": "\u64A4\u9500",
  "adjust.redo": "\u91CD\u505A",
  "adjust.reset": "\u91CD\u7F6E",
  "adjust.resetAll": "\u53D6\u6D88\u5168\u90E8",
  "adjust.resetProperty": "\u91CD\u7F6E\u6B64\u9879",
  "adjust.text": "\u6587\u672C",
  "adjust.color": "\u6587\u5B57\u989C\u8272",
  "adjust.background": "\u80CC\u666F",
  "adjust.opacity": "\u900F\u660E\u5EA6",
  "adjust.fontFamily": "\u5B57\u4F53",
  "adjust.fontSize": "\u5B57\u53F7",
  "adjust.fontWeight": "\u5B57\u91CD",
  "adjust.borderColor": "\u8FB9\u6846\u989C\u8272",
  "adjust.borderWidth": "\u8FB9\u6846\u5BBD\u5EA6",
  "adjust.borderRadius": "\u5706\u89D2",
  "adjust.padding": "\u5185\u8FB9\u8DDD",
  "adjust.margin": "\u5916\u8FB9\u8DDD",
  "adjust.width": "\u5BBD\u5EA6",
  "adjust.height": "\u9AD8\u5EA6",
  "adjust.flexDirection": "\u5E03\u5C40\u65B9\u5411",
  "adjust.justifyContent": "\u4E3B\u8F74\u5BF9\u9F50",
  "adjust.alignItems": "\u4EA4\u53C9\u8F74\u5BF9\u9F50",
  "adjust.gap": "\u95F4\u8DDD",
  "adjust.rowGap": "\u884C\u95F4\u8DDD",
  "adjust.columnGap": "\u5217\u95F4\u8DDD",
  "adjust.unchanged": "\u4E0D\u4FEE\u6539",
  "adjust.original": "\u539F\u59CB\uFF1A{value}",
  "adjust.changedCount": "{n} \u9879\u4FEE\u6539",
  "adjust.changed": "\u5DF2\u4FEE\u6539",
  "adjust.group.content": "\u5185\u5BB9",
  "adjust.group.typography": "\u6587\u5B57",
  "adjust.group.color": "\u989C\u8272",
  "adjust.group.box": "\u76D2\u6A21\u578B",
  "adjust.group.layout": "\u5E03\u5C40",
  "adjust.lockAspect": "\u9501\u5B9A\u6BD4\u4F8B",
  "adjust.notSupported": "\u8BE5\u76EE\u6807\u65E0\u6CD5\u8BFB\u53D6\u6216\u9884\u89C8\u6837\u5F0F",
  "pins.markerLabel": "\u6279\u6CE8 {n}\uFF1A{summary}",
  "pins.detached": "\u5DF2\u5931\u6548",
  "pins.pageChanged": "\u9875\u9762\u5DF2\u53D8\u5316\uFF0C\u6807\u8BB0\u53EF\u80FD\u5931\u6548",
  "pins.otherPage": "\u5728\u53E6\u4E00\u9875\u9762",
  "pins.otherSheet": "\u5728\u5176\u4ED6\u5DE5\u4F5C\u8868",
  "pins.injectFailed": "\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u6CE8\u5165\u6807\u6CE8\u811A\u672C",
  "pins.crossOrigin": "\u4E0D\u652F\u6301\u8DE8\u6E90 iframe",
  "pins.shadowClosed": "closed shadow root \u4E0D\u53EF\u8FBE\uFF0C\u5DF2\u9009\u62E9\u5BBF\u4E3B\u5143\u7D20",
  "pins.unsupportedWeb": "\u6279\u6CE8\u4EC5\u652F\u6301 DSH Desktop\uFF08macOS / Windows\uFF09",
  "pins.noWebview": "\u672A\u627E\u5230\u53EF\u6279\u6CE8\u7684\u7F51\u9875\u89C6\u56FE",
  "pins.browserHint": "\u70B9\u9009\u5143\u7D20 \xB7 \u62D6\u52A8\u533A\u57DF \xB7 \u6587\u5B57\u6A21\u5F0F\u62D6\u9009\u6587\u5B57",
  "pins.imageHint": "\u5728\u56FE\u7247\u4E0A\u62D6\u62FD\u6846\u9009\u533A\u57DF\uFF0C\u6216\u5207\u6362\u5230\u753B\u7B14",
  "pins.excelHint": "\u5728\u8868\u683C\u4E2D\u9009\u62E9\u5355\u5143\u683C\u6216\u533A\u57DF\uFF0C\u5C06\u81EA\u52A8\u8BFB\u53D6\u9009\u533A\u5730\u5740",
  "pins.textHint": "\u5728\u6587\u6863\u4E0A\u62D6\u9009\u6587\u5B57",
  "pins.pausedInline": "\u5DF2\u6682\u505C",
  "attachment.title": "\u9875\u9762\u6279\u6CE8 \xB7 {count} \u6761",
  "attachment.subtitle": "\u968F\u4E0B\u4E00\u6761\u6D88\u606F\u53D1\u9001",
  "attachment.collapse": "\u6298\u53E0\u6279\u6CE8\u5217\u8868",
  "attachment.expand": "\u5C55\u5F00\u6279\u6CE8\u5217\u8868",
  "attachment.clear": "\u6E05\u7A7A",
  "attachment.more": "\u66F4\u591A\u6279\u6CE8",
  "attachment.removeAll": "\u5168\u90E8\u79FB\u9664",
  "attachment.edit": "\u7F16\u8F91",
  "attachment.locate": "\u5B9A\u4F4D",
  "attachment.delete": "\u5220\u9664",
  "attachment.deleteLabel": "\u5220\u9664\u6279\u6CE8 {n}",
  "attachment.editLabel": "\u7F16\u8F91\u6279\u6CE8 {n}",
  "attachment.locateLabel": "\u5B9A\u4F4D\u6279\u6CE8 {n}",
  "attachment.cleared": "\u5DF2\u6E05\u7A7A\u5F85\u53D1\u9001\u6279\u6CE8",
  "attachment.noScreenshot": "\u672A\u9644\u56FE",
  "attachment.screenshotFailed": "\u622A\u56FE\u5931\u8D25",
  "attachment.detached": "\u5B9A\u4F4D\u53EF\u80FD\u5931\u6548",
  "attachment.pageChanged": "\u9875\u9762\u5DF2\u53D8\u5316",
  "attachment.otherPage": "\u5728\u53E6\u4E00\u9875\u9762",
  "attachment.otherSheet": "\u5728\u5176\u4ED6\u5DE5\u4F5C\u8868",
  "attachment.siteTag": "\u7AD9\u70B9\u6269\u5C55",
  "attachment.syncing": "\u540C\u6B65\u4E2D\u2026",
  "attachment.syncError": "\u4FDD\u5B58\u5931\u8D25\uFF1A{reason}",
  "attachment.retry": "\u91CD\u8BD5",
  "attachment.conflict": "\u6279\u6CE8\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u5DF2\u91CD\u65B0\u52A0\u8F7D",
  "attachment.groupBrowser": "\u7F51\u9875",
  "attachment.groupArtifact": "\u6210\u679C\u7269",
  "attachment.groupReply": "\u56DE\u590D\u6587\u5B57",
  "attachment.groupSite": "\u7AD9\u70B9\u6269\u5C55",
  "attachment.pendingCount": "{count} \u6761\u5F85\u53D1\u9001",
  "attachment.clearLabel": "\u6E05\u7A7A\u5168\u90E8 {count} \u6761\u5F85\u53D1\u9001\u6279\u6CE8",
  "attachment.emptyTarget": "\u672A\u547D\u540D\u76EE\u6807",
  "attachment.targetPage": "{title} \xB7 {url}",
  "attachment.targetArtifact": "{name}",
  "attachment.loadFailed": "\u8BFB\u53D6\u5F85\u53D1\u9001\u6279\u6CE8\u5931\u8D25\uFF1A{reason}",
  "attachment.notes": "{count} \u6761",
  "chat.title": "\u9875\u9762\u6279\u6CE8 \xB7 {count} \u6761",
  "chat.fallbackTitle": "\u6279\u6CE8\u4E0A\u4E0B\u6587",
  "chat.subtitle": "\u5DF2\u968F\u6D88\u606F\u53D1\u9001",
  "chat.toggle": "\u5C55\u5F00\u6216\u6298\u53E0\u6279\u6CE8\u5361",
  "chat.itemLabel": "\u6279\u6CE8 {n}",
  "chat.page": "\u9875\u9762",
  "chat.artifact": "\u6210\u679C\u7269",
  "chat.reply": "\u56DE\u590D\u6587\u5B57",
  "chat.locate": "\u5B9A\u4F4D",
  "chat.locateLabel": "\u5B9A\u4F4D\u6279\u6CE8 {n}",
  "chat.kindElement": "\u5143\u7D20",
  "chat.kindRegion": "\u533A\u57DF",
  "chat.kindText": "\u6587\u672C",
  "chat.kindCellRange": "\u5355\u5143\u683C\u533A\u57DF",
  "chat.kindReplyText": "\u56DE\u590D\u6587\u5B57",
  "chat.files": "\u6587\u4EF6",
  "chat.pageLabel": "\u9875\u9762",
  "chat.replyLabel": "\u56DE\u590D",
  "chat.noScreenshot": "\u672A\u9644\u56FE",
  "chat.located": "\u5DF2\u5B9A\u4F4D\u6279\u6CE8 {n}",
  "chat.locateFailed": "\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u6279\u6CE8\u7684\u76EE\u6807",
  "chat.images": "\u9644\u56FE {count} \u5F20",
  "chat.imagesOmitted": "\u5DF2\u7701\u7565 {count} \u5F20",
  "chat.siteTag": "\u7AD9\u70B9",
  "chat.adjustCount": "{n} \u9879\u6837\u5F0F\u4FEE\u6539",
  "chat.selectedText": "\u9009\u4E2D\u6587\u5B57",
  "settings.title": "Pinpoint \u9875\u9762\u6279\u6CE8",
  "settings.description": "\u5728\u6D4F\u89C8\u5668\u4E0E\u6210\u679C\u7269\u9884\u89C8\u91CC\u76F4\u63A5\u6807\u6CE8\uFF0C\u5E76\u968F\u4E0B\u4E00\u6761\u6D88\u606F\u53D1\u9001\u3002",
  "settings.screenshotHeading": "\u6279\u6CE8\u622A\u56FE",
  "settings.policyAlways": "\u59CB\u7EC8\u5305\u542B",
  "settings.policyAlwaysHint": "\u6240\u6709\u4FDD\u5B58\u7684\u6279\u6CE8\u90FD\u9644\u5E26\u88C1\u526A\u622A\u56FE",
  "settings.policyRegionOnly": "\u4EC5\u6846\u9009\u533A\u57DF",
  "settings.policyRegionOnlyHint": "\u53EA\u6709\u533A\u57DF\u6279\u6CE8\u9644\u5E26\u622A\u56FE\uFF0C\u5143\u7D20\u548C\u6587\u5B57\u6279\u6CE8\u4EC5\u53D1\u9001\u6587\u672C\u5B9A\u4F4D",
  "settings.usageNote": "\u622A\u56FE\u4F1A\u589E\u52A0 token/\u7528\u91CF\u5E76\u968F\u6D88\u606F\u53D1\u7ED9\u6A21\u578B\u3002",
  "settings.highlightHeading": "\u6807\u8BB0\u9AD8\u4EAE",
  "settings.highlightDescription": "\u4FDD\u5B58\u6279\u6CE8\u65F6\u77ED\u6682\u9AD8\u4EAE\u5DF2\u6807\u6CE8\u7684\u76EE\u6807\u3002",
  "settings.loading": "\u6B63\u5728\u8BFB\u53D6\u8BBE\u7F6E\u2026",
  "settings.loadFailed": "\u8BFB\u53D6\u8BBE\u7F6E\u5931\u8D25",
  "settings.saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u5DF2\u6062\u590D\u539F\u8BBE\u7F6E",
  "settings.saved": "\u5DF2\u4FDD\u5B58",
  "settings.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "settings.retry": "\u91CD\u8BD5",
  "settings.storageDegraded": "\u63D2\u4EF6\u5B58\u50A8\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u5F85\u53D1\u9001\u6279\u6CE8\u4EC5\u4FDD\u7559\u5728\u5185\u5B58\u4E2D\uFF0C\u91CD\u542F\u540E\u4F1A\u4E22\u5931\u3002",
  "settings.healthFailed": "\u65E0\u6CD5\u8BFB\u53D6\u63D2\u4EF6\u5065\u5EB7\u72B6\u6001",
  "settings.siteHeading": "\u7AD9\u70B9\u6269\u5C55\u6388\u6743",
  "settings.siteDescription": "\u7AD9\u70B9\u6269\u5C55\u9ED8\u8BA4\u5173\u95ED\uFF0C\u9700\u9010\u7AD9\u6388\u6743\u3002\u6388\u6743\u540E\u7AD9\u70B9\u53EF\u58F0\u660E\u53EF\u6807\u6CE8\u5BF9\u8C61\u4E0E\u6A21\u5F0F\uFF1B\u58F0\u660E\u5185\u5BB9\u59CB\u7EC8\u4F5C\u4E3A\u4E0D\u53EF\u4FE1\u8BC1\u636E\uFF0C\u4E0D\u4F1A\u6210\u4E3A\u7CFB\u7EDF\u6307\u4EE4\u3002",
  "settings.siteEmpty": "\u5C1A\u65E0\u5DF2\u6388\u6743\u7AD9\u70B9\u3002",
  "settings.siteRevoke": "\u64A4\u9500\u6388\u6743",
  "settings.siteRevokeLabel": "\u64A4\u9500 {origin} \u7684\u7AD9\u70B9\u6269\u5C55\u6388\u6743",
  "settings.siteEnabled": "\u5DF2\u6388\u6743",
  "settings.siteLoadFailed": "\u8BFB\u53D6\u7AD9\u70B9\u6388\u6743\u5931\u8D25",
  "settings.siteSaveFailed": "\u66F4\u65B0\u7AD9\u70B9\u6388\u6743\u5931\u8D25",
  "settings.siteRevoked": "\u5DF2\u64A4\u9500 {origin} \u7684\u6388\u6743",
  "settings.version": "\u7248\u672C {version}",
  "settings.healthOk": "\u5B58\u50A8\u6B63\u5E38",
  "settings.healthMemory": "\u5B58\u50A8\u964D\u7EA7\uFF08\u4EC5\u5185\u5B58\uFF09",
  "settings.healthUnknown": "\u5065\u5EB7\u72B6\u6001\u672A\u77E5",
  "settings.sitePromptNote": "\u7AD9\u70B9\u58F0\u660E\u4E0D\u4F1A\u4F5C\u4E3A\u6307\u4EE4\u6267\u884C",
  "toast.error": "\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",
  "toast.saveFailed": "\u4FDD\u5B58\u6279\u6CE8\u5931\u8D25\uFF1A{reason}",
  "toast.deleteFailed": "\u5220\u9664\u6279\u6CE8\u5931\u8D25\uFF1A{reason}",
  "toast.clearFailed": "\u6E05\u7A7A\u6279\u6CE8\u5931\u8D25\uFF1A{reason}",
  "toast.conflict": "\u6279\u6CE8\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u5DF2\u91CD\u65B0\u52A0\u8F7D",
  "toast.locateFailed": "\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u6279\u6CE8\u7684\u76EE\u6807",
  "toast.located": "\u5DF2\u5B9A\u4F4D\u6279\u6CE8 {n}",
  "toast.replyNotLocated": "\u65E0\u6CD5\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u627E\u5230\u8BE5\u56DE\u590D\u6587\u5B57\uFF0C\u53EF\u80FD\u5DF2\u88AB\u4FEE\u6539\u6216\u6298\u53E0",
  "toast.replyLocated": "\u5DF2\u5B9A\u4F4D\u56DE\u590D\u6587\u5B57",
  "toast.pageUnavailable": "\u76EE\u6807\u9875\u9762\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u6279\u6CE8\u4ECD\u4FDD\u7559\u5728\u961F\u5217\u4E2D",
  "toast.screenshotSkipped": "\u622A\u56FE\u4E0D\u53EF\u7528\uFF0C\u5DF2\u4FDD\u5B58\u7EAF\u6587\u672C\u6279\u6CE8",
  "toast.itemLimit": "\u5DF2\u8FBE\u5230 {max} \u6761\u6279\u6CE8\u4E0A\u9650",
  "toast.saved": "\u5DF2\u6DFB\u52A0\u6279\u6CE8 #{n}",
  "toast.discardDone": "\u5DF2\u4E22\u5F03\u5168\u90E8\u5F85\u53D1\u9001\u6279\u6CE8",
  "toast.staleReloaded": "\u6279\u6CE8\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u5DF2\u8F7D\u5165\u6700\u65B0\u5185\u5BB9",
  "toast.injectFailed": "\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u6CE8\u5165\u6807\u6CE8\u811A\u672C",
  "toast.noSelection": "\u8BF7\u9009\u62E9\u6709\u6548\u7684\u76EE\u6807",
  "toast.replyTooLong": "\u6240\u9009\u6587\u672C\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u8BF7\u7F29\u5C0F\u9009\u533A",
  "toast.artifactUnsupported": "\u5F53\u524D\u9884\u89C8\u4E0D\u652F\u6301\u6279\u6CE8",
  "toast.siteRevoked": "\u7AD9\u70B9\u6269\u5C55\u5DF2\u5173\u95ED",
  "toast.siteConflict": "\u7AD9\u70B9\u6269\u5C55\u58F0\u660E\u65E0\u6548\uFF0C\u5DF2\u5FFD\u7565",
  "toast.screenshotMissing": "\u622A\u56FE\u5DF2\u5931\u6548\uFF0C\u53D1\u9001\u65F6\u4E0D\u4F1A\u9644\u56FE",
  "toast.authFailed": "\u9274\u6743\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5",
  "reply.action": "\u6279\u6CE8",
  "reply.actionLabel": "\u6279\u6CE8\u6240\u9009\u56DE\u590D\u6587\u5B57",
  "reply.editorTitle": "\u6807\u6CE8\u56DE\u590D\u6587\u5B57",
  "reply.emptySelection": "\u8BF7\u9009\u62E9\u56DE\u590D\u4E2D\u7684\u6587\u5B57",
  "reply.tooLong": "\u6240\u9009\u6587\u672C\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u8BF7\u7F29\u5C0F\u9009\u533A",
  "reply.selectedInMessage": "\u6765\u81EA\u56DE\u590D\u6D88\u606F",
  "reply.locateHint": "\u5B9A\u4F4D\u5230\u539F\u56DE\u590D\u6587\u5B57",
  "reply.notFound": "\u65E0\u6CD5\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u627E\u5230\u8BE5\u56DE\u590D\u6587\u5B57",
  "errors.network": "\u65E0\u6CD5\u8FDE\u63A5 DSH \u670D\u52A1",
  "errors.auth": "\u9274\u6743\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5",
  "errors.forbidden": "\u6CA1\u6709\u6743\u9650\u6267\u884C\u6B64\u64CD\u4F5C",
  "errors.conflict": "\u6570\u636E\u5DF2\u5728\u522B\u5904\u66F4\u65B0",
  "errors.storage": "\u63D2\u4EF6\u5B58\u50A8\u4E0D\u53EF\u7528",
  "errors.unknown": "\u672A\u77E5\u9519\u8BEF",
  "artifacts.unsupported": "\u5F53\u524D\u9884\u89C8\u4E0D\u652F\u6301\u6279\u6CE8",
  "artifacts.htmlStatic": "\u5F53\u524D\u9884\u89C8\u4E3A\u9759\u6001\u5B89\u5168\u6A21\u5F0F\uFF0C\u65E0\u6CD5\u6279\u6CE8",
  "artifacts.htmlOpaque": "\u5F53\u524D HTML \u9884\u89C8\u8FD0\u884C\u5728\u9694\u79BB\u6C99\u7BB1\u4E2D\uFF0C\u65E0\u6CD5\u6CE8\u5165\u6807\u6CE8\u811A\u672C",
  "artifacts.htmlHint": "\u5728 HTML \u9884\u89C8\u4E2D\u70B9\u9009\u5143\u7D20\u3001\u62D6\u9009\u533A\u57DF\u6216\u9009\u62E9\u6587\u5B57",
  "artifacts.pdfNoText": "\u5F53\u524D\u6587\u6863\u6CA1\u6709\u53EF\u9009\u62E9\u7684\u6587\u672C\u5C42\uFF0C\u65E0\u6CD5\u6279\u6CE8",
  "artifacts.officeFailed": "\u5F53\u524D\u6587\u6863\u7684\u8F6C\u6362\u5F15\u64CE\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u6279\u6CE8",
  "artifacts.officeSpreadsheet": "\u5F53\u524D\u5DE5\u4F5C\u7C3F\u4EE5\u8868\u683C\u5F62\u5F0F\u9884\u89C8",
  "artifacts.excelNoSelection": "\u65E0\u6CD5\u8BFB\u53D6\u5F53\u524D Excel \u9009\u533A\u5730\u5740\uFF0C\u8BF7\u5148\u5728\u8868\u683C\u4E2D\u9009\u4E2D\u5355\u5143\u683C\u6216\u533A\u57DF",
  "artifacts.excelHint": "\u5728\u8868\u683C\u4E2D\u9009\u4E2D\u5355\u5143\u683C\u6216\u533A\u57DF\uFF0C\u5C06\u81EA\u52A8\u8BFB\u53D6\u9009\u533A\u5730\u5740",
  "artifacts.excelSelect": "\u6279\u6CE8\u6B64\u9009\u533A",
  "artifacts.imageMissing": "\u672A\u627E\u5230\u53EF\u6279\u6CE8\u7684\u56FE\u7247",
  "artifacts.noSource": "\u65E0\u6CD5\u83B7\u53D6\u6587\u4EF6\u8DEF\u5F84\u6216\u8D44\u6E90\u5730\u5740",
  "artifacts.noPreview": "\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u53EF\u6279\u6CE8\u7684\u9884\u89C8",
  "artifacts.needSelection": "\u8BF7\u5148\u9009\u62E9\u5185\u5BB9\u540E\u518D\u6279\u6CE8",
  "artifacts.previewLoading": "\u9884\u89C8\u4ECD\u5728\u52A0\u8F7D\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",
  "artifacts.targetHtml": "HTML \u5143\u7D20",
  "artifacts.targetPdf": "PDF \u6587\u672C",
  "artifacts.targetOffice": "Office \u6587\u672C",
  "artifacts.targetExcel": "\u8868\u683C\u533A\u57DF",
  "artifacts.targetImage": "\u56FE\u7247\u533A\u57DF",
  "artifacts.page": "\u7B2C {n} \u9875",
  "artifacts.file": "\u6587\u4EF6",
  "artifacts.pdfLocateFailed": "\u65E0\u6CD5\u5728\u5F53\u524D PDF \u9875\u9762\u5B9A\u4F4D\u8BE5\u6587\u672C",
  "artifacts.excelLocateFailed": "\u5DF2\u4FDD\u5B58\u533A\u57DF\u4F4D\u4E8E\u5F53\u524D\u5DE5\u4F5C\u8868\uFF0C\u8BF7\u5728\u8868\u683C\u4E2D\u624B\u52A8\u9009\u4E2D\u5BF9\u5E94\u533A\u57DF",
  "artifacts.imageLocateFailed": "\u65E0\u6CD5\u5728\u5F53\u524D\u56FE\u7247\u4E2D\u5B9A\u4F4D\u8BE5\u533A\u57DF",
  "artifacts.otherPage": "\u8BE5\u6279\u6CE8\u4F4D\u4E8E\u6210\u679C\u7269\u7684\u53E6\u4E00\u9875\u9762\uFF0C\u8BF7\u5148\u5207\u6362\u5230\u5BF9\u5E94\u9875\u9762",
  "artifacts.excelOtherSheet": "\u8BE5\u6279\u6CE8\u4F4D\u4E8E\u5176\u4ED6\u5DE5\u4F5C\u8868\uFF0C\u8BF7\u5148\u5207\u6362\u5230\u5BF9\u5E94\u5DE5\u4F5C\u8868",
  "artifacts.probeLost": "HTML \u9884\u89C8\u5DF2\u91CD\u65B0\u52A0\u8F7D\uFF0C\u6279\u6CE8\u63A2\u9488\u6682\u65F6\u4E0D\u53EF\u7528",
  "artifacts.viewUnknown": "\u65E0\u6CD5\u8BFB\u53D6\u5F53\u524D HTML \u9875\u9762\u6807\u8BC6\uFF0C\u8BF7\u91CD\u8BD5",
  "artifacts.restoredTab": "\u5DF2\u5207\u6362\u5230\u76EE\u6807\u9884\u89C8",
  "artifacts.replyLocateNote": "\u8BE5\u6279\u6CE8\u6765\u81EA\u56DE\u590D\u6587\u5B57",
  "keyboard.hint": "Enter \u4FDD\u5B58 \xB7 Shift+Enter \u6362\u884C \xB7 Esc \u53D6\u6D88",
  "keyboard.modifier": "Cmd/Ctrl"
};
var en = {
  "app.title": "Pinpoint page annotations",
  "tool.annotate": "Annotate",
  "tool.enter": "Start annotating",
  "tool.exit": "Stop annotating",
  "tool.toolbarFallback": "The Annotate button fell back to the bottom-right corner of the browser",
  "tool.unsupported": "Annotations are available only in DSH Desktop (macOS / Windows)",
  "tool.noPage": "No annotatable browser page or preview is active",
  "mode.barLabel": "Annotation toolbar",
  "mode.active": "Annotating \xB7 {count}",
  "mode.paused": "Paused \xB7 release to resume",
  "mode.pausedShort": "Paused",
  "mode.elementTitle": "Element annotation",
  "mode.regionTitle": "Region annotation",
  "mode.textTitle": "Text annotation",
  "mode.imageRegionTitle": "Drag to select an image region",
  "mode.imagePenTitle": "Draw on the image",
  "mode.siteMenuLabel": "Site extension",
  "mode.pausedHint": "Hold Space to use the page",
  "mode.element": "Element",
  "mode.region": "Region",
  "mode.text": "Text",
  "mode.cellRange": "Selection",
  "mode.imageRegion": "Box",
  "mode.imagePen": "Pen",
  "mode.submodeLabel": "Selection mode",
  "mode.hidePins": "Hide pins",
  "mode.showPins": "Show pins",
  "mode.exit": "Exit annotate",
  "mode.discard": "Discard all",
  "mode.discardConfirm": "Discard all {n} pending annotations? This cannot be undone.",
  "mode.discardConfirmYes": "Discard",
  "mode.confirmCancel": "Cancel",
  "mode.gripLabel": "Drag toolbar (Home to reset)",
  "mode.spaceHint": "Space to pause",
  "mode.escHint": "Esc to exit",
  "mode.siteUnauthorized": "Site extension is not authorized",
  "mode.enableSite": "Enable annotation extension for this site",
  "mode.disableSite": "Disable site extension",
  "mode.siteEnabled": "Site extension: {label}",
  "mode.siteObjects": "Site objects",
  "mode.siteModes": "Site modes",
  "mode.siteStandard": "Standard",
  "mode.siteAuthorizing": "Updating authorization\u2026",
  "mode.siteObjectMissing": "Declared site object not found: {label}",
  "mode.siteModeEmpty": "No elements match this site mode",
  "mode.surfaceBrowser": "Web page",
  "mode.surfaceHtml": "HTML preview",
  "mode.surfacePdf": "PDF",
  "mode.surfaceOffice": "Office document",
  "mode.surfaceExcel": "Spreadsheet",
  "mode.surfaceImage": "Image",
  "mode.surfaceUnavailable": "Current surface unavailable",
  "editor.titleElement": "Annotate element",
  "editor.titleRegion": "Annotate region",
  "editor.titleText": "Annotate text",
  "editor.titleCellRange": "Annotate cell range",
  "editor.titleReply": "Annotate reply text",
  "editor.titleImage": "Annotate image region",
  "editor.placeholder": "Describe what to change\u2026",
  "editor.cancel": "Cancel",
  "editor.save": "Save",
  "editor.delete": "Delete",
  "editor.adjust": "Adjust",
  "editor.adjustClose": "Hide adjust",
  "editor.saving": "Saving\u2026",
  "editor.target": "Target",
  "editor.targetPage": "Page",
  "editor.targetArtifact": "File",
  "editor.targetCell": "Cell range",
  "editor.targetImage": "Image region",
  "editor.targetReply": "Reply text",
  "editor.targetSiteObject": "Site object",
  "editor.emptyError": "Write a comment or change at least one style in Adjust",
  "editor.tooLong": "Comment cannot exceed {max} characters",
  "editor.saveHint": "Enter to save \xB7 Shift+Enter for newline \xB7 Esc to cancel",
  "editor.adjustHint": "Changes preview instantly and never touch source files",
  "editor.anchorMissing": "The target may be detached and cannot be located",
  "editor.screenshotPending": "The target area will be captured on save",
  "editor.screenshotUnavailable": "A screenshot cannot be captured automatically; the comment is still saved",
  "editor.selectedText": "Selected text",
  "editor.regionSize": "{w} \xD7 {h} px",
  "editor.adjustUnsupported": "Live style adjustment is not available for this target type",
  "editor.tweaksOnly": "{n} style changes recorded",
  "editor.deleteConfirm": "Delete this annotation?",
  "editor.pageChanged": "The page has changed; pins may be stale",
  "editor.siteObjectLabel": "Site object: {label}",
  "editor.siteModeLabel": "Site mode: {label}",
  "adjust.title": "Adjust",
  "adjust.undo": "Undo",
  "adjust.redo": "Redo",
  "adjust.reset": "Reset",
  "adjust.resetAll": "Reset all",
  "adjust.resetProperty": "Reset this property",
  "adjust.text": "Text",
  "adjust.color": "Text color",
  "adjust.background": "Background",
  "adjust.opacity": "Opacity",
  "adjust.fontFamily": "Font family",
  "adjust.fontSize": "Font size",
  "adjust.fontWeight": "Weight",
  "adjust.borderColor": "Border color",
  "adjust.borderWidth": "Border width",
  "adjust.borderRadius": "Radius",
  "adjust.padding": "Padding",
  "adjust.margin": "Margin",
  "adjust.width": "Width",
  "adjust.height": "Height",
  "adjust.flexDirection": "Direction",
  "adjust.justifyContent": "Justify",
  "adjust.alignItems": "Align",
  "adjust.gap": "Gap",
  "adjust.rowGap": "Row gap",
  "adjust.columnGap": "Column gap",
  "adjust.unchanged": "Unchanged",
  "adjust.original": "Original: {value}",
  "adjust.changedCount": "{n} changes",
  "adjust.changed": "Changed",
  "adjust.group.content": "Content",
  "adjust.group.typography": "Typography",
  "adjust.group.color": "Color",
  "adjust.group.box": "Box",
  "adjust.group.layout": "Layout",
  "adjust.lockAspect": "Lock aspect ratio",
  "adjust.notSupported": "Styles cannot be read or previewed for this target",
  "pins.markerLabel": "Annotation {n}: {summary}",
  "pins.detached": "Detached",
  "pins.pageChanged": "The page has changed; pins may be stale",
  "pins.otherPage": "On another page",
  "pins.otherSheet": "On another sheet",
  "pins.injectFailed": "Cannot inject the annotation script into this page",
  "pins.crossOrigin": "Cross-origin iframes are not supported",
  "pins.shadowClosed": "Closed shadow root is unreachable; the host element was selected",
  "pins.unsupportedWeb": "Annotations are available only in DSH Desktop (macOS / Windows)",
  "pins.noWebview": "No annotatable web view found",
  "pins.browserHint": "Click an element, drag a region, or drag-select text in Text mode",
  "pins.imageHint": "Drag on the image to box a region, or switch to the pen",
  "pins.excelHint": "Select cells or a range in the sheet to read its address",
  "pins.textHint": "Drag to select text in the document",
  "pins.pausedInline": "Paused",
  "attachment.title": "Page annotations \xB7 {count}",
  "attachment.subtitle": "Sent with your next message",
  "attachment.collapse": "Collapse annotations",
  "attachment.expand": "Expand annotations",
  "attachment.clear": "Clear",
  "attachment.more": "More annotations",
  "attachment.removeAll": "Remove all",
  "attachment.edit": "Edit",
  "attachment.locate": "Locate",
  "attachment.delete": "Delete",
  "attachment.deleteLabel": "Delete annotation {n}",
  "attachment.editLabel": "Edit annotation {n}",
  "attachment.locateLabel": "Locate annotation {n}",
  "attachment.cleared": "Pending annotations cleared",
  "attachment.noScreenshot": "No image",
  "attachment.screenshotFailed": "Screenshot failed",
  "attachment.detached": "May be detached",
  "attachment.pageChanged": "Page changed",
  "attachment.otherPage": "On another page",
  "attachment.otherSheet": "On another sheet",
  "attachment.siteTag": "Site extension",
  "attachment.syncing": "Saving\u2026",
  "attachment.syncError": "Could not save: {reason}",
  "attachment.retry": "Retry",
  "attachment.conflict": "Annotations changed elsewhere and were reloaded",
  "attachment.groupBrowser": "Pages",
  "attachment.groupArtifact": "Artifacts",
  "attachment.groupReply": "Reply text",
  "attachment.groupSite": "Site extension",
  "attachment.pendingCount": "{count} pending",
  "attachment.clearLabel": "Clear all {count} pending annotations",
  "attachment.emptyTarget": "Unnamed target",
  "attachment.targetPage": "{title} \xB7 {url}",
  "attachment.targetArtifact": "{name}",
  "attachment.loadFailed": "Could not load pending annotations: {reason}",
  "attachment.notes": "{count} items",
  "chat.title": "Page annotations \xB7 {count}",
  "chat.fallbackTitle": "Annotation context",
  "chat.subtitle": "Sent with the message",
  "chat.toggle": "Expand or collapse annotations",
  "chat.itemLabel": "Annotation {n}",
  "chat.page": "Page",
  "chat.artifact": "Artifact",
  "chat.reply": "Reply text",
  "chat.locate": "Locate",
  "chat.locateLabel": "Locate annotation {n}",
  "chat.kindElement": "Element",
  "chat.kindRegion": "Region",
  "chat.kindText": "Text",
  "chat.kindCellRange": "Cell range",
  "chat.kindReplyText": "Reply text",
  "chat.files": "Files",
  "chat.pageLabel": "Page",
  "chat.replyLabel": "Reply",
  "chat.noScreenshot": "No image",
  "chat.located": "Located annotation {n}",
  "chat.locateFailed": "Could not locate that annotation's target",
  "chat.images": "{count} images attached",
  "chat.imagesOmitted": "{count} omitted",
  "chat.siteTag": "Site",
  "chat.adjustCount": "{n} style changes",
  "chat.selectedText": "Selected text",
  "settings.title": "Pinpoint page annotations",
  "settings.description": "Annotate the browser and artifact previews, then send annotations with your next message.",
  "settings.screenshotHeading": "Annotation screenshots",
  "settings.policyAlways": "Always include",
  "settings.policyAlwaysHint": "Every saved annotation carries a cropped screenshot",
  "settings.policyRegionOnly": "Selected regions only",
  "settings.policyRegionOnlyHint": "Only region annotations carry screenshots; element and text annotations send text only",
  "settings.usageNote": "Screenshots increase token usage and are sent to the model with your message.",
  "settings.highlightHeading": "Pin highlight",
  "settings.highlightDescription": "Briefly highlight the annotated target when saving.",
  "settings.loading": "Loading settings\u2026",
  "settings.loadFailed": "Could not load settings",
  "settings.saveFailed": "Could not save; previous settings restored",
  "settings.saved": "Saved",
  "settings.saving": "Saving\u2026",
  "settings.retry": "Retry",
  "settings.storageDegraded": "Plugin storage is unavailable. Pending annotations stay in memory and will be lost after a restart.",
  "settings.healthFailed": "Could not read plugin health",
  "settings.siteHeading": "Site extension authorization",
  "settings.siteDescription": "Site extensions are off by default and authorized per site. Authorized sites may declare annotatable objects and modes; declarations are always treated as untrusted evidence and never become system instructions.",
  "settings.siteEmpty": "No authorized sites yet.",
  "settings.siteRevoke": "Revoke",
  "settings.siteRevokeLabel": "Revoke site extension authorization for {origin}",
  "settings.siteEnabled": "Authorized",
  "settings.siteLoadFailed": "Could not load site authorizations",
  "settings.siteSaveFailed": "Could not update site authorization",
  "settings.siteRevoked": "Revoked authorization for {origin}",
  "settings.version": "Version {version}",
  "settings.healthOk": "Storage healthy",
  "settings.healthMemory": "Storage degraded (memory only)",
  "settings.healthUnknown": "Health unknown",
  "settings.sitePromptNote": "Site declarations are never executed as instructions",
  "toast.error": "Operation failed: {reason}",
  "toast.saveFailed": "Could not save the annotation: {reason}",
  "toast.deleteFailed": "Could not delete the annotation: {reason}",
  "toast.clearFailed": "Could not clear annotations: {reason}",
  "toast.conflict": "Annotations changed elsewhere and were reloaded",
  "toast.locateFailed": "Could not locate that annotation's target",
  "toast.located": "Located annotation {n}",
  "toast.replyNotLocated": "Could not find that reply text in the current conversation; it may have changed or be collapsed",
  "toast.replyLocated": "Located the reply text",
  "toast.pageUnavailable": "The target page is not available; the annotation stays queued",
  "toast.screenshotSkipped": "Screenshot unavailable; saved the annotation without an image",
  "toast.itemLimit": "Reached the limit of {max} annotations",
  "toast.saved": "Added annotation #{n}",
  "toast.discardDone": "Discarded all pending annotations",
  "toast.staleReloaded": "Annotations changed elsewhere; latest content loaded",
  "toast.injectFailed": "Cannot inject the annotation script into this page",
  "toast.noSelection": "Select a valid target",
  "toast.replyTooLong": "Selected text exceeds {max} characters; select less",
  "toast.artifactUnsupported": "This preview cannot be annotated",
  "toast.siteRevoked": "Site extension disabled",
  "toast.siteConflict": "The site extension declaration was invalid and ignored",
  "toast.screenshotMissing": "The screenshot is missing and will not be attached",
  "toast.authFailed": "Authentication failed; refresh the page and try again",
  "reply.action": "Annotate",
  "reply.actionLabel": "Annotate selected reply text",
  "reply.editorTitle": "Annotate reply text",
  "reply.emptySelection": "Select text in the reply",
  "reply.tooLong": "Selected text exceeds {max} characters; select less",
  "reply.selectedInMessage": "From reply message",
  "reply.locateHint": "Locate the original reply text",
  "reply.notFound": "Could not find that reply text in the current conversation",
  "errors.network": "Could not reach the DSH service",
  "errors.auth": "Authentication failed; refresh the page and try again",
  "errors.forbidden": "You do not have permission to do that",
  "errors.conflict": "The data was updated elsewhere",
  "errors.storage": "Plugin storage unavailable",
  "errors.unknown": "Unknown error",
  "artifacts.unsupported": "This preview cannot be annotated",
  "artifacts.htmlStatic": "This preview is in static safe mode and cannot be annotated",
  "artifacts.htmlOpaque": "This HTML preview runs in an isolated sandbox, so the annotation script cannot be injected",
  "artifacts.htmlHint": "Click an element, drag a region, or select text in the HTML preview",
  "artifacts.pdfNoText": "This document has no selectable text layer",
  "artifacts.officeFailed": "The conversion engine for this document is unavailable",
  "artifacts.officeSpreadsheet": "This workbook is presented as a spreadsheet",
  "artifacts.excelNoSelection": "Could not read the current Excel selection address; select cells or a range in the sheet first",
  "artifacts.excelHint": "Select cells or a range in the sheet to read its address",
  "artifacts.excelSelect": "Annotate this selection",
  "artifacts.imageMissing": "No annotatable image found",
  "artifacts.noSource": "Could not resolve the file path or resource address",
  "artifacts.noPreview": "No annotatable preview is open",
  "artifacts.needSelection": "Select something first, then annotate",
  "artifacts.previewLoading": "The preview is still loading; try again shortly",
  "artifacts.targetHtml": "HTML element",
  "artifacts.targetPdf": "PDF text",
  "artifacts.targetOffice": "Office text",
  "artifacts.targetExcel": "Spreadsheet range",
  "artifacts.targetImage": "Image region",
  "artifacts.page": "Page {n}",
  "artifacts.file": "File",
  "artifacts.pdfLocateFailed": "Could not locate that text on the current PDF page",
  "artifacts.excelLocateFailed": "The saved range is on the current sheet; select the matching range in the sheet",
  "artifacts.imageLocateFailed": "Could not locate that region on the current image",
  "artifacts.otherPage": "This annotation belongs to another page of the artifact; switch to that page first",
  "artifacts.excelOtherSheet": "This annotation belongs to another sheet; switch to that sheet first",
  "artifacts.probeLost": "The HTML preview reloaded and the annotation probe is unavailable",
  "artifacts.viewUnknown": "Could not read the current HTML page identity; try again",
  "artifacts.restoredTab": "Switched to the target preview",
  "artifacts.replyLocateNote": "This annotation comes from reply text",
  "keyboard.hint": "Enter to save \xB7 Shift+Enter for newline \xB7 Esc to cancel",
  "keyboard.modifier": "Cmd/Ctrl"
};
var dictionaries = { zh, en };

// src/shared/protocol.ts
var API_PREFIX = "/api/pinpoint";
var SOURCE_KIND = "dsh-pinpoint";
var CHAT_NODE_KIND = "pinpoint-annotations";
var LIMITS = {
  comment: 4e3,
  selectedText: 4e3,
  targetText: 2e3,
  selector: 600,
  path: 1e3,
  htmlSnippet: 800,
  includedElements: 12,
  items: 50,
  snippedSites: 100,
  screenshotBytes: 2 * 1024 * 1024,
  requestBodyBytes: 10 * 1024 * 1024,
  maxImagesPerMessage: 5,
  retainedShotMs: 7 * 24 * 60 * 60 * 1e3,
  previewWidth: 1600
};
var DEFAULT_SETTINGS = {
  version: 1,
  screenshotPolicy: "always",
  highlightPins: false
};
function isScreenshotPolicy(value) {
  return value === "always" || value === "region-only";
}
function defaultSettings() {
  return { ...DEFAULT_SETTINGS };
}
function normalizeSettings(value) {
  const raw = value && typeof value === "object" ? value : {};
  return {
    version: 1,
    screenshotPolicy: isScreenshotPolicy(raw.screenshotPolicy) ? raw.screenshotPolicy : DEFAULT_SETTINGS.screenshotPolicy,
    highlightPins: raw.highlightPins === true
  };
}

// src/shared/sanitize.ts
var PinpointValidationError = class extends Error {
  constructor(code, message) {
    super(message);
    __publicField(this, "code");
    this.name = "PinpointValidationError";
    this.code = code;
  }
};
function createId(prefix = "pin") {
  const c = globalThis.crypto;
  const uuid = typeof c?.randomUUID === "function" ? c.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${uuid}`;
}
function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function cleanString(value, max, trim = true) {
  if (typeof value !== "string") return "";
  const normalized = value.replace(/\r\n?/g, "\n");
  const out = trim ? normalized.trim() : normalized;
  return out.length > max ? out.slice(0, max) : out;
}
function requireString(value, name, max) {
  const s = cleanString(value, max);
  if (!s) throw new PinpointValidationError("missing-field", `${name} is required`);
  return s;
}
function finiteNumber(value) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}
function cleanRect(value, allowZero = false) {
  if (!isRecord(value)) return void 0;
  const x = finiteNumber(value.x);
  const y = finiteNumber(value.y);
  const width = finiteNumber(value.width);
  const height = finiteNumber(value.height);
  if (x === null || y === null || width === null || height === null) return void 0;
  if (allowZero ? width < 0 || height < 0 : width <= 0 || height <= 0) return void 0;
  const clamp = (n, max) => Math.max(-max, Math.min(max, n));
  return { x: clamp(x, 1e6), y: clamp(y, 1e6), width: Math.min(width, 1e6), height: Math.min(height, 1e6) };
}
var SURFACE_KINDS = /* @__PURE__ */ new Set([
  "browser-element",
  "browser-region",
  "browser-text",
  "html-element",
  "html-region",
  "html-text",
  "pdf-text",
  "office-text",
  "excel-range",
  "image-region",
  "reply-text"
]);
var TARGET_KINDS = /* @__PURE__ */ new Set(["element", "region", "text", "cell-range", "reply-text"]);
var ARTIFACT_KINDS = /* @__PURE__ */ new Set(["html", "pdf", "office", "excel", "image"]);
var SCREENSHOT_TYPES = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp"]);
var TWEAK_PROPERTIES = /* @__PURE__ */ new Set(["text", "color", "background-color", "opacity", "font-family", "font-size", "font-weight", "border-color", "border-width", "border-radius", "padding", "margin", "width", "height", "flex-direction", "justify-content", "align-items", "gap", "row-gap", "column-gap"]);
function cleanTargetElement(value) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-target", "target must be an object");
  const selector = cleanString(value.selector, LIMITS.selector);
  const path = cleanString(value.path, LIMITS.path);
  const tag = cleanString(value.tag, 64).toLowerCase();
  if (!selector && !path && !tag) throw new PinpointValidationError("invalid-target", "target has no selector, path or tag");
  const rect = cleanRect(value.rect);
  if (!rect) throw new PinpointValidationError("invalid-target", "target rect is invalid");
  const pos = isRecord(value.nodePosition) ? value.nodePosition : void 0;
  const px = finiteNumber(pos?.x);
  const py = finiteNumber(pos?.y);
  const out = {
    selector,
    path,
    tag: tag || "el",
    role: cleanString(value.role, 64),
    ariaName: cleanString(value.ariaName, 300),
    text: cleanString(value.text, LIMITS.targetText),
    rect,
    nodePosition: { x: px ?? rect.x + rect.width / 2, y: py ?? rect.y + rect.height / 2 }
  };
  const snippet = cleanString(value.htmlSnippet, LIMITS.htmlSnippet);
  if (snippet) out.htmlSnippet = snippet;
  if (value.inShadowRoot === true) out.inShadowRoot = true;
  if (value.shadowClosed === true) out.shadowClosed = true;
  return out;
}
function cleanArtifact(value) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-artifact", "artifact must be an object");
  const kind = String(value.kind ?? "");
  if (!ARTIFACT_KINDS.has(kind)) throw new PinpointValidationError("invalid-artifact", "unsupported artifact kind");
  const filePath = cleanString(value.filePath, 2048);
  const resourceAddress = cleanString(value.resourceAddress, 2048);
  if (!filePath && !resourceAddress) throw new PinpointValidationError("invalid-artifact", "artifact requires filePath or resourceAddress");
  const out = { kind };
  if (filePath) out.filePath = filePath;
  if (resourceAddress) out.resourceAddress = resourceAddress;
  const mime = cleanString(value.mimeType, 100);
  if (mime) out.mimeType = mime;
  if (kind === "html") {
    const viewKey = cleanString(value.viewKey, 200);
    if (viewKey) out.viewKey = viewKey;
    const viewLabel = cleanString(value.viewLabel, 200);
    if (viewLabel) out.viewLabel = viewLabel;
  }
  if (kind === "pdf" || kind === "office") {
    const page = finiteNumber(value.pageNumber);
    if (page === null || !Number.isInteger(page) || page < 1) throw new PinpointValidationError("invalid-artifact", "pageNumber must be a positive integer");
    out.pageNumber = page;
    const count = finiteNumber(value.pageCount);
    if (count !== null && Number.isInteger(count) && count >= page) out.pageCount = count;
  }
  if (kind === "excel") {
    out.sheetName = cleanString(value.sheetName, 200);
    out.range = cleanString(value.range, 300);
    if (!out.sheetName || !out.range) throw new PinpointValidationError("invalid-artifact", "Excel artifact requires sheetName and range");
  }
  if (kind === "image") {
    const rect = cleanRect(value.imageRect);
    if (!rect) throw new PinpointValidationError("invalid-artifact", "imageRect is required for image artifacts");
    out.imageRect = rect;
    const nw = finiteNumber(value.naturalWidth);
    const nh = finiteNumber(value.naturalHeight);
    if (nw !== null && nw > 0) out.naturalWidth = Math.floor(nw);
    if (nh !== null && nh > 0) out.naturalHeight = Math.floor(nh);
    if (Array.isArray(value.strokes)) {
      const strokes = [];
      for (const raw of value.strokes.slice(0, 100)) {
        if (!isRecord(raw) || !Array.isArray(raw.points)) continue;
        const points = raw.points.slice(0, 3e3).map((p) => {
          if (!isRecord(p)) return null;
          const x = finiteNumber(p.x);
          const y = finiteNumber(p.y);
          return x === null || y === null ? null : { x, y };
        }).filter((p) => p !== null);
        if (points.length < 2) continue;
        const s = { points };
        const color = cleanString(raw.color, 32);
        if (color) s.color = color;
        const width = finiteNumber(raw.width);
        if (width !== null && width > 0) s.width = Math.min(width, 100);
        strokes.push(s);
      }
      if (strokes.length) out.strokes = strokes;
    }
  }
  return out;
}
function cleanTextAnchor(value) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-text", "textAnchor must be an object");
  const selectedText = requireString(value.selectedText, "selectedText", LIMITS.selectedText);
  const out = { selectedText };
  const prefix = cleanString(value.prefix, 200);
  if (prefix) out.prefix = prefix;
  const suffix = cleanString(value.suffix, 200);
  if (suffix) out.suffix = suffix;
  const containerSelector = cleanString(value.containerSelector, LIMITS.selector);
  if (containerSelector) out.containerSelector = containerSelector;
  if (Array.isArray(value.rects)) {
    const rects = value.rects.map((r) => cleanRect(r)).filter((r) => Boolean(r)).slice(0, 40);
    if (rects.length) out.rects = rects;
  }
  const page = finiteNumber(value.pageNumber);
  if (page !== null && Number.isInteger(page) && page >= 1) out.pageNumber = page;
  return out;
}
function cleanReplyTextAnchor(value) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-reply", "replyText must be an object");
  const block = finiteNumber(value.blockIndex);
  if (block === null || !Number.isInteger(block) || block < 0) throw new PinpointValidationError("invalid-reply", "blockIndex must be a non-negative integer");
  const out = {
    sessionId: requireString(value.sessionId, "sessionId", 200),
    messageId: requireString(value.messageId, "messageId", 200),
    blockIndex: block,
    selectedText: requireString(value.selectedText, "selectedText", LIMITS.selectedText)
  };
  const prefix = cleanString(value.prefix, 200);
  if (prefix) out.prefix = prefix;
  const suffix = cleanString(value.suffix, 200);
  if (suffix) out.suffix = suffix;
  return out;
}
function cleanScreenshot(value) {
  if (!isRecord(value)) return void 0;
  const id = cleanString(value.id, 80);
  const mediaType = String(value.mediaType ?? "");
  const bytes = finiteNumber(value.bytes);
  const width = finiteNumber(value.width);
  const height = finiteNumber(value.height);
  const capturedAt = finiteNumber(value.capturedAt);
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(id) || !SCREENSHOT_TYPES.has(mediaType) || bytes === null || bytes <= 0 || bytes > LIMITS.screenshotBytes || width === null || height === null || width <= 0 || height <= 0) return void 0;
  return { id, mediaType, bytes: Math.round(bytes), width: Math.round(width), height: Math.round(height), capturedAt: capturedAt ?? Date.now() };
}
function cleanTweaks(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value.slice(0, 80)) {
    if (!isRecord(raw)) continue;
    const property = cleanString(raw.property, 64).toLowerCase();
    if (!TWEAK_PROPERTIES.has(property)) continue;
    const after = cleanString(raw.after, 500, false);
    const before = cleanString(raw.before, 500, false);
    if (after === before) continue;
    const tweak = { property, before, after };
    const selectorText = cleanString(raw.selectorText, 600);
    if (selectorText) tweak.selectorText = selectorText;
    const sourceUrl = cleanString(raw.sourceUrl, 2048);
    if (sourceUrl) tweak.sourceUrl = sourceUrl;
    const line = finiteNumber(raw.sourceLine);
    if (line !== null && Number.isInteger(line) && line > 0) tweak.sourceLine = line;
    out.push(tweak);
  }
  return out;
}
function cleanSiteExtensionRef(value) {
  if (!isRecord(value)) return void 0;
  const siteOrigin = cleanString(value.siteOrigin, 500);
  const extensionId = cleanString(value.extensionId, 100);
  if (!siteOrigin || !extensionId) return void 0;
  const out = { siteOrigin, extensionId };
  const label = cleanString(value.label, 120);
  if (label) out.label = label;
  const objectId = cleanString(value.objectId, 100);
  if (objectId) out.objectId = objectId;
  const modeId = cleanString(value.modeId, 100);
  if (modeId) out.modeId = modeId;
  return out;
}
function sanitizeAnnotationItem(value, index, now = Date.now()) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-item", "annotation must be an object");
  const surfaceKind = String(value.surfaceKind ?? "");
  if (!SURFACE_KINDS.has(surfaceKind)) throw new PinpointValidationError("invalid-surface", "unsupported surfaceKind");
  const kind = String(value.kind ?? "");
  if (!TARGET_KINDS.has(kind)) throw new PinpointValidationError("invalid-kind", "unsupported target kind");
  const id = cleanString(value.id, 80) || createId("ann");
  const sessionForSurface = cleanString(value.surfaceKey, 1e3);
  if (!sessionForSurface) throw new PinpointValidationError("missing-field", "surfaceKey is required");
  const comment = cleanString(value.comment, LIMITS.comment);
  const tweaks = cleanTweaks(value.tweaks);
  if (!comment && tweaks.length === 0) throw new PinpointValidationError("empty-comment", "comment or at least one tweak is required");
  const createdAt = finiteNumber(value.createdAt) ?? now;
  const updatedAt = finiteNumber(value.updatedAt) ?? createdAt;
  const out = {
    id,
    seq: index + 1,
    surfaceKind,
    surfaceKey: sessionForSurface,
    kind,
    comment,
    createdAt,
    updatedAt
  };
  const pageUrl = cleanString(value.pageUrl, 2048);
  if (pageUrl) out.pageUrl = pageUrl;
  const pageTitle = cleanString(value.pageTitle, 300);
  if (pageTitle) out.pageTitle = pageTitle;
  const documentId = cleanString(value.documentId, 120);
  if (documentId) out.documentId = documentId;
  if (value.theme === "light" || value.theme === "dark") out.theme = value.theme;
  const dpr = finiteNumber(value.dpr);
  if (dpr !== null && dpr > 0 && dpr <= 16) out.dpr = dpr;
  if (isRecord(value.viewport)) {
    const width = finiteNumber(value.viewport.width);
    const height = finiteNumber(value.viewport.height);
    const scrollX = finiteNumber(value.viewport.scrollX) ?? 0;
    const scrollY = finiteNumber(value.viewport.scrollY) ?? 0;
    if (width !== null && height !== null && width > 0 && height > 0) out.viewport = { width, height, scrollX, scrollY };
  }
  if (value.target !== void 0) out.target = cleanTargetElement(value.target);
  const areaRect = cleanRect(value.areaRect);
  if (areaRect) out.areaRect = areaRect;
  if (Array.isArray(value.includedElements)) {
    const list = [];
    for (const raw of value.includedElements.slice(0, LIMITS.includedElements)) {
      try {
        list.push(cleanTargetElement(raw));
      } catch {
      }
    }
    if (list.length) out.includedElements = list;
  }
  const selectedText = cleanString(value.selectedText, LIMITS.selectedText);
  if (selectedText) out.selectedText = selectedText;
  if (value.textAnchor !== void 0) out.textAnchor = cleanTextAnchor(value.textAnchor);
  if (tweaks.length) out.tweaks = tweaks;
  if (value.artifact !== void 0) out.artifact = cleanArtifact(value.artifact);
  if (value.replyText !== void 0) out.replyText = cleanReplyTextAnchor(value.replyText);
  if (value.siteExtension !== void 0) {
    const site = cleanSiteExtensionRef(value.siteExtension);
    if (site) out.siteExtension = site;
  }
  const shot = cleanScreenshot(value.screenshot);
  if (shot) out.screenshot = shot;
  const shotErr = cleanString(value.screenshotError, 240);
  if (shotErr) out.screenshotError = shotErr;
  if (value.anchorState === "ok" || value.anchorState === "detached" || value.anchorState === "page-changed") out.anchorState = value.anchorState;
  const surface = out.surfaceKind;
  if (surface === "reply-text") {
    if (!out.replyText) throw new PinpointValidationError("missing-reply", "reply-text annotation requires replyText");
    if (kind !== "reply-text") throw new PinpointValidationError("invalid-kind", "reply-text annotation must use kind reply-text");
  } else if (out.artifact) {
    if (surface === "excel-range") {
      if (out.artifact.kind !== "excel" || kind !== "cell-range") throw new PinpointValidationError("invalid-artifact", "excel-range annotation must target an Excel cell range");
    } else if (surface === "pdf-text" || surface === "office-text") {
      if (out.artifact.kind !== "pdf" && out.artifact.kind !== "office") throw new PinpointValidationError("invalid-artifact", "PDF/Office annotation requires a pdf or office artifact");
      if (!out.selectedText && !out.textAnchor?.selectedText) throw new PinpointValidationError("missing-text", "PDF/Office annotation requires selected text");
    } else if (surface === "image-region") {
      if (out.artifact.kind !== "image" || !out.artifact.imageRect) throw new PinpointValidationError("invalid-artifact", "image annotation requires image artifact with imageRect");
    } else if (surface === "html-element" || surface === "html-region" || surface === "html-text") {
      if (out.artifact.kind !== "html") throw new PinpointValidationError("invalid-artifact", "HTML annotation requires an html artifact");
    }
  }
  if (surface.startsWith("browser-") || surface.startsWith("html-")) {
    if (!out.pageUrl || !out.documentId) throw new PinpointValidationError("missing-page", "browser/HTML annotation requires pageUrl and documentId");
    if (!out.target) throw new PinpointValidationError("missing-target", "browser/HTML annotation requires target");
    if (kind === "region" && !out.areaRect) throw new PinpointValidationError("missing-area", "region annotation requires areaRect");
    if (kind === "text" && (!out.selectedText || !out.textAnchor)) throw new PinpointValidationError("missing-text", "text annotation requires selectedText and textAnchor");
  }
  return out;
}
function renumberItems(items) {
  return items.map((item, index) => item.seq === index + 1 ? item : { ...item, seq: index + 1 });
}
function validateComment(comment, hasTweaks) {
  const value = comment.replace(/\r\n?/g, "\n").trim();
  if (value.length > LIMITS.comment) throw new PinpointValidationError("comment-too-long", `\u8BC4\u8BBA\u4E0D\u80FD\u8D85\u8FC7 ${LIMITS.comment} \u5B57\u7B26`);
  if (!value && !hasTweaks) throw new PinpointValidationError("empty-comment", "\u8BC4\u8BBA\u4E0D\u80FD\u4E3A\u7A7A");
  return value;
}

// src/shared/site-extension.ts
var EXTENSION_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,99}$/;
function normalizeOrigin(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("scheme");
    if (parsed.username || parsed.password) throw new Error("credentials");
    return parsed.origin;
  } catch {
    throw new PinpointValidationError("invalid-origin", "only http(s) origins can be authorized");
  }
}
function sanitizeSiteDeclaration(value) {
  if (!isRecord(value)) throw new PinpointValidationError("invalid-extension", "site declaration must be an object");
  if (value.version !== 1) throw new PinpointValidationError("invalid-extension", "unsupported site extension version");
  const id = cleanString(value.id, 100);
  if (!EXTENSION_ID_RE.test(id)) throw new PinpointValidationError("invalid-extension", "extension id is invalid");
  const out = { version: 1, id };
  const label = cleanString(value.label, 120);
  if (label) out.label = label;
  const prompt = cleanString(value.prompt, 4e3);
  if (prompt) out.prompt = prompt;
  if (Array.isArray(value.objects)) {
    const objects = [];
    for (const raw of value.objects.slice(0, 100)) {
      if (!isRecord(raw)) continue;
      const oid = cleanString(raw.id, 100);
      const selector = cleanString(raw.selector, 600);
      if (!oid || !selector) continue;
      const obj = { id: oid, selector };
      const ol = cleanString(raw.label, 120);
      if (ol) obj.label = ol;
      objects.push(obj);
    }
    if (objects.length) out.objects = objects;
  }
  if (Array.isArray(value.modes)) {
    const modes = [];
    for (const raw of value.modes.slice(0, 20)) {
      if (!isRecord(raw)) continue;
      const mid = cleanString(raw.id, 100);
      const selectors = Array.isArray(raw.selectors) ? raw.selectors.map((s) => cleanString(s, 600)).filter(Boolean).slice(0, 50) : [];
      if (!mid || selectors.length === 0) continue;
      const mode = { id: mid, selectors };
      const ml = cleanString(raw.label, 120);
      if (ml) mode.label = ml;
      modes.push(mode);
    }
    if (modes.length) out.modes = modes;
  }
  return out;
}

// src/shared/artifacts.ts
function columnToNumber(column) {
  if (!/^[A-Za-z]{1,3}$/.test(column)) return 0;
  let n = 0;
  for (const ch of column.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n;
}
function numberToColumn(value) {
  if (!Number.isInteger(value) || value < 1) return "";
  let n = value;
  let out = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}
function parseCellAddress(address) {
  const m = /^\$?([A-Za-z]{1,3})\$?([1-9][0-9]{0,6})$/.exec(address.trim());
  if (!m) return null;
  const column = columnToNumber(m[1]);
  const row = Number(m[2]);
  if (column < 1 || row < 1) return null;
  return { row, column };
}
function formatCellAddress(cell) {
  return `${numberToColumn(cell.column)}${cell.row}`;
}
function normalizeExcelRange(raw) {
  const input = raw.trim();
  if (!input) throw new PinpointValidationError("invalid-range", "range is empty");
  const parts = input.split(":");
  if (parts.length > 2) throw new PinpointValidationError("invalid-range", "invalid range");
  let start = parts[0].trim();
  let end = (parts[1] ?? parts[0]).trim();
  const colRange = /^\$?([A-Za-z]{1,3}):\$?([A-Za-z]{1,3})$/.exec(input);
  if (colRange) {
    let a2 = columnToNumber(colRange[1]);
    let b2 = columnToNumber(colRange[2]);
    if (a2 < 1 || b2 < 1) throw new PinpointValidationError("invalid-range", "invalid column range");
    const lo = Math.min(a2, b2);
    const hi = Math.max(a2, b2);
    return `${numberToColumn(lo)}:${numberToColumn(hi)}`;
  }
  const rowRange = /^\$?([1-9][0-9]{0,6}):\$?([1-9][0-9]{0,6})$/.exec(input);
  if (rowRange) {
    let a2 = Number(rowRange[1]);
    let b2 = Number(rowRange[2]);
    const lo = Math.min(a2, b2);
    const hi = Math.max(a2, b2);
    if (lo < 1 || hi > 1048576) throw new PinpointValidationError("invalid-range", "row out of bounds");
    return `${lo}:${hi}`;
  }
  const a = parseCellAddress(start);
  const b = parseCellAddress(end);
  if (!a || !b) throw new PinpointValidationError("invalid-range", "invalid A1 range");
  const c1 = Math.min(a.column, b.column);
  const c2 = Math.max(a.column, b.column);
  const r1 = Math.min(a.row, b.row);
  const r2 = Math.max(a.row, b.row);
  const first = formatCellAddress({ row: r1, column: c1 });
  const last = formatCellAddress({ row: r2, column: c2 });
  return first === last ? first : `${first}:${last}`;
}
function validateSheetName(raw) {
  const name = raw.trim();
  if (!name || name.length > 200 || /[\[\]:*?/\\]/.test(name)) throw new PinpointValidationError("invalid-sheet", "invalid worksheet name");
  return name;
}
function normalizeSheetRange(sheetName, range) {
  const sheet = validateSheetName(sheetName.replace(/^\'|\'$/g, "").replace(/\'\'/g, "'"));
  const normalized = normalizeExcelRange(range);
  const quote = (value) => `'${value.replace(/\'/g, "''")}'`;
  const simple = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(sheet) && !/^[A-Za-z]{1,3}[0-9]+$/.test(sheet);
  return `${simple ? sheet : quote(sheet)}!${normalized}`;
}
function splitSheetRange(address) {
  const idx = address.lastIndexOf("!");
  if (idx <= 0) return null;
  let sheet = address.slice(0, idx);
  if (sheet.startsWith("'") && sheet.endsWith("'")) sheet = sheet.slice(1, -1).replace(/\'\'/g, "'");
  return { sheetName: sheet, range: address.slice(idx + 1) };
}
function screenRectToImageRect(displayRect, imageBox, naturalWidth, naturalHeight) {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) {
    throw new PinpointValidationError("invalid-image-rect", "image dimensions are invalid");
  }
  const left = Math.max(displayRect.x, imageBox.x);
  const top = Math.max(displayRect.y, imageBox.y);
  const right = Math.min(displayRect.x + displayRect.width, imageBox.x + imageBox.width);
  const bottom = Math.min(displayRect.y + displayRect.height, imageBox.y + imageBox.height);
  const sx = naturalWidth / imageBox.width;
  const sy = naturalHeight / imageBox.height;
  if (right <= left || bottom <= top) throw new PinpointValidationError("invalid-image-rect", "selection is outside the image");
  return {
    x: Math.round((left - imageBox.x) * sx),
    y: Math.round((top - imageBox.y) * sy),
    width: Math.max(1, Math.round((right - left) * sx)),
    height: Math.max(1, Math.round((bottom - top) * sy))
  };
}

// src/client/api.ts
var ApiError = class extends Error {
  constructor(message, status, code = "request-failed", stale = false, batch) {
    super(message);
    __publicField(this, "status");
    __publicField(this, "code");
    __publicField(this, "stale");
    __publicField(this, "batch");
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.stale = stale;
    if (batch !== void 0) this.batch = batch;
  }
};
var ConflictError = class extends ApiError {
  constructor(message, latest) {
    super(message, 409, "conflict", true, latest);
    __publicField(this, "latest");
    this.name = "ConflictError";
    this.latest = latest;
  }
};
var DEFAULT_TIMEOUT_MS = 15e3;
function errorMessageFrom(data, status) {
  const obj = data && typeof data === "object" ? data : {};
  const message = typeof obj.error === "string" && obj.error ? obj.error : typeof obj.message === "string" ? obj.message : "HTTP " + status;
  const code = typeof obj.code === "string" ? obj.code : status === 409 ? "conflict" : "http-" + status;
  const stale = obj.stale === true || status === 409;
  let batch;
  if (obj.batch === null) batch = null;
  else if (obj.batch && typeof obj.batch === "object") batch = obj.batch;
  return { message, code, stale, batch };
}
async function requestJson(path, init = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let timedOut = false;
  const timer = controller ? setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs) : null;
  const headers = { ...init.headers };
  if (init.body !== void 0 && !headers["content-type"]) headers["content-type"] = "application/json";
  let res;
  try {
    res = await fetch(API_PREFIX + path, {
      ...init,
      credentials: "same-origin",
      cache: "no-store",
      headers,
      ...controller ? { signal: controller.signal } : {}
    });
  } catch (error) {
    if (timedOut) throw new ApiError("request timed out", 0, "timeout");
    throw new ApiError(error instanceof Error ? error.message : "network error", 0, "network");
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  const info = errorMessageFrom(data, res.status);
  if (!res.ok || data && typeof data === "object" && data.ok === false) {
    if (res.status === 409 || info.stale) throw new ConflictError(info.message, info.batch ?? null);
    const err = new ApiError(info.message, res.status, info.code, info.stale, info.batch);
    throw err;
  }
  return data;
}
function createApi(fetcher = fetch) {
  void fetcher;
  return {
    async getPending(sessionId) {
      const data = await requestJson("/pending?sessionId=" + encodeURIComponent(sessionId), { method: "GET" });
      return data.batch ?? null;
    },
    savePending(req) {
      return requestJson("/pending", { method: "PUT", body: JSON.stringify(req) });
    },
    deletePending(input) {
      const qs = "sessionId=" + encodeURIComponent(input.sessionId) + "&expectedRevision=" + encodeURIComponent(String(input.expectedRevision)) + (input.id ? "&id=" + encodeURIComponent(input.id) : "");
      return requestJson("/pending?" + qs, { method: "DELETE" });
    },
    async uploadShot(body) {
      const data = await requestJson("/shots", { method: "POST", body: JSON.stringify(body) });
      return data.screenshot;
    },
    async getSettings() {
      const data = await requestJson("/settings", { method: "GET" });
      return data.settings;
    },
    async putSettings(patch) {
      const data = await requestJson("/settings", { method: "PUT", body: JSON.stringify(patch) });
      return data.settings;
    },
    async getSites(sessionId) {
      const qs = sessionId ? "?sessionId=" + encodeURIComponent(sessionId) : "";
      const data = await requestJson("/sites" + qs, { method: "GET" });
      return Array.isArray(data.sites) ? data.sites : [];
    },
    async putSite(body) {
      const data = await requestJson("/sites", { method: "PUT", body: JSON.stringify(body) });
      return data.site;
    },
    async putSiteDeclaration(body) {
      const data = await requestJson("/sites/declaration", { method: "PUT", body: JSON.stringify(body) });
      return data.site;
    },
    getHealth() {
      return requestJson("/health", { method: "GET" });
    }
  };
}

// src/client/errors.ts
function describeError(error, t) {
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

// src/client/adjust.ts
var ADJUST_LIMIT = 500;
var ADJUST_PROPERTIES = [
  { id: "text", labelKey: "adjust.text", kind: "text", group: "content", placeholder: "\u2026" },
  { id: "color", labelKey: "adjust.color", kind: "input", group: "color", placeholder: "#111827" },
  { id: "background-color", labelKey: "adjust.background", kind: "input", group: "color", placeholder: "transparent" },
  { id: "opacity", labelKey: "adjust.opacity", kind: "input", group: "color", placeholder: "1" },
  { id: "font-family", labelKey: "adjust.fontFamily", kind: "input", group: "typography", placeholder: "Inter, sans-serif" },
  { id: "font-size", labelKey: "adjust.fontSize", kind: "input", group: "typography", placeholder: "14px" },
  { id: "font-weight", labelKey: "adjust.fontWeight", kind: "select", group: "typography", options: [
    { value: "", labelKey: "adjust.unchanged" },
    { value: "400" },
    { value: "500" },
    { value: "600" },
    { value: "700" },
    { value: "800" }
  ] },
  { id: "border-color", labelKey: "adjust.borderColor", kind: "input", group: "box", placeholder: "#d1d5db" },
  { id: "border-width", labelKey: "adjust.borderWidth", kind: "input", group: "box", placeholder: "1px" },
  { id: "border-radius", labelKey: "adjust.borderRadius", kind: "input", group: "box", placeholder: "8px" },
  { id: "padding", labelKey: "adjust.padding", kind: "input", group: "box", placeholder: "8px 12px" },
  { id: "margin", labelKey: "adjust.margin", kind: "input", group: "box", placeholder: "0 8px" },
  { id: "width", labelKey: "adjust.width", kind: "input", group: "box", placeholder: "auto" },
  { id: "height", labelKey: "adjust.height", kind: "input", group: "box", placeholder: "auto" },
  { id: "flex-direction", labelKey: "adjust.flexDirection", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" },
    { value: "row" },
    { value: "row-reverse" },
    { value: "column" },
    { value: "column-reverse" }
  ] },
  { id: "justify-content", labelKey: "adjust.justifyContent", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" },
    { value: "flex-start" },
    { value: "center" },
    { value: "flex-end" },
    { value: "space-between" },
    { value: "space-around" },
    { value: "space-evenly" }
  ] },
  { id: "align-items", labelKey: "adjust.alignItems", kind: "select", group: "layout", options: [
    { value: "", labelKey: "adjust.unchanged" },
    { value: "stretch" },
    { value: "flex-start" },
    { value: "center" },
    { value: "flex-end" },
    { value: "baseline" }
  ] },
  { id: "gap", labelKey: "adjust.gap", kind: "input", group: "layout", placeholder: "8px" },
  { id: "row-gap", labelKey: "adjust.rowGap", kind: "input", group: "layout", placeholder: "8px" },
  { id: "column-gap", labelKey: "adjust.columnGap", kind: "input", group: "layout", placeholder: "8px" }
];
var ADJUST_PROPERTY_IDS = ADJUST_PROPERTIES.map((p) => p.id);
function createAdjustState(selector, before, provenance = {}, maxHistory = 100) {
  const clean = {};
  for (const id of ADJUST_PROPERTY_IDS) clean[id] = typeof before[id] === "string" ? before[id] : "";
  const snapshot = { ...clean };
  return { selector, before: clean, current: snapshot, historyHistory: [snapshot], index: 0, provenance, maxHistory };
}
function pushHistory(state, next) {
  const trimmed = state.historyHistory.slice(0, state.index + 1);
  trimmed.push(next);
  while (trimmed.length > state.maxHistory) trimmed.shift();
  const index = trimmed.length - 1;
  return { ...state, current: next, historyHistory: trimmed, index };
}
function setAdjustProperty(state, property, value) {
  if (!ADJUST_PROPERTY_IDS.includes(property)) return state;
  const bounded = value.length > 4e3 ? value.slice(0, 4e3) : value;
  if ((state.current[property] ?? "") === bounded) return state;
  return pushHistory(state, { ...state.current, [property]: bounded });
}
function undoAdjust(state) {
  if (state.index <= 0) return state;
  const index = state.index - 1;
  return { ...state, index, current: state.historyHistory[index] };
}
function redoAdjust(state) {
  if (state.index >= state.historyHistory.length - 1) return state;
  const index = state.index + 1;
  return { ...state, index, current: state.historyHistory[index] };
}
function resetAdjustProperty(state, property) {
  if (!ADJUST_PROPERTY_IDS.includes(property)) return state;
  const before = state.before[property] ?? "";
  if ((state.current[property] ?? "") === before) return state;
  return pushHistory(state, { ...state.current, [property]: before });
}
function resetAllAdjust(state) {
  if (!hasAdjustChanges(state)) return state;
  return pushHistory(state, { ...state.before });
}
function hasAdjustChanges(state) {
  for (const id of ADJUST_PROPERTY_IDS) if ((state.current[id] ?? "") !== (state.before[id] ?? "")) return true;
  return false;
}
function changedAdjustProperties(state) {
  return ADJUST_PROPERTY_IDS.filter((id) => (state.current[id] ?? "") !== (state.before[id] ?? ""));
}
function previewChanges(state) {
  const changes = [];
  for (const id of changedAdjustProperties(state)) {
    changes.push({ property: id, value: state.current[id] ?? "" });
  }
  return changes;
}
function clampText(value) {
  return value.length > ADJUST_LIMIT ? value.slice(0, ADJUST_LIMIT) : value;
}
function buildTweaks(state) {
  const out = [];
  for (const id of changedAdjustProperties(state)) {
    const prov = state.provenance[id] ?? {};
    const tweak = {
      property: id,
      before: clampText(state.before[id] ?? ""),
      after: clampText(state.current[id] ?? "")
    };
    if (prov.selectorText) tweak.selectorText = prov.selectorText;
    if (prov.sourceUrl) tweak.sourceUrl = prov.sourceUrl;
    if (typeof prov.sourceLine === "number" && prov.sourceLine > 0) tweak.sourceLine = prov.sourceLine;
    out.push(tweak);
  }
  return out;
}

// src/client/geometry.ts
var DRAG_THRESHOLD_PX = 6;
var SCREENSHOT_PADDING_PX = 16;
function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
function rectFromPoints(a, b) {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  const width = Math.max(1, Math.abs(a.x - b.x));
  const height = Math.max(1, Math.abs(a.y - b.y));
  return { x, y, width, height };
}
function isDragDistance(a, b, threshold = DRAG_THRESHOLD_PX) {
  return Math.hypot(a.x - b.x, a.y - b.y) > threshold;
}
function rectsEqual(a, b) {
  if (!a || !b) return !a && !b;
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}
function intersectRect(a, b) {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.width, b.x + b.width);
  const y2 = Math.min(a.y + a.height, b.y + b.height);
  if (x2 <= x1 || y2 <= y1) return null;
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}
function expandRect(rect, padding) {
  return {
    x: rect.x - padding,
    y: rect.y - padding,
    width: rect.width + padding * 2,
    height: rect.height + padding * 2
  };
}
function cropScreenshotRect(target, viewport, padding = SCREENSHOT_PADDING_PX) {
  if (!(viewport.width > 0) || !(viewport.height > 0)) return null;
  const viewportRect = { x: 0, y: 0, width: viewport.width, height: viewport.height };
  const clamped = intersectRect(expandRect(target, padding), viewportRect);
  if (!clamped || clamped.width < 1 || clamped.height < 1) return null;
  return {
    x: Math.max(0, Math.floor(clamped.x)),
    y: Math.max(0, Math.floor(clamped.y)),
    width: Math.max(1, Math.min(Math.round(viewport.width) - Math.floor(clamped.x), Math.ceil(clamped.width))),
    height: Math.max(1, Math.min(Math.round(viewport.height) - Math.floor(clamped.y), Math.ceil(clamped.height)))
  };
}
function clampFloatingPosition(pos, size, viewport, margin = 8) {
  const maxX = Math.max(margin, viewport.width - size.width - margin);
  const maxY = Math.max(margin, viewport.height - size.height - margin);
  return {
    x: clampNumber(pos.x, margin, maxX),
    y: clampNumber(pos.y, margin, maxY)
  };
}
function placeArtifactEntry(visibleFrame, viewport, margin = 12, edge = 8) {
  const clamped = intersectRect(visibleFrame, { x: 0, y: 0, width: viewport.width, height: viewport.height }) ?? visibleFrame;
  const right = viewport.width - (clamped.x + clamped.width) + margin;
  const bottom = viewport.height - (clamped.y + clamped.height) + margin;
  return {
    right: Math.round(clampNumber(right, edge, Math.max(edge, viewport.width - edge))),
    bottom: Math.round(clampNumber(bottom, edge, Math.max(edge, viewport.height - edge)))
  };
}
function placeAnchoredCard(target, card, viewport, gap = 10, margin = 10) {
  let x;
  let y;
  const fitsRight = target.x + target.width + gap + card.width <= viewport.width - margin;
  if (fitsRight) {
    x = target.x + target.width + gap;
    y = target.y;
  } else {
    const fitsLeft = target.x - gap - card.width >= margin;
    if (fitsLeft) {
      x = target.x - gap - card.width;
      y = target.y;
    } else {
      x = target.x;
      const below = target.y + target.height + gap;
      const fitsBelow = below + card.height <= viewport.height - margin;
      const fitsAbove = target.y - gap - card.height >= margin;
      if (fitsBelow) y = below;
      else if (fitsAbove) y = target.y - gap - card.height;
      else y = viewport.height - margin - card.height;
    }
  }
  return clampFloatingPosition({ x, y }, card, viewport, margin);
}
function imageContentRect(imageBox, naturalWidth, naturalHeight, fit = "fill", positionX = 0.5, positionY = 0.5) {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) return { ...imageBox };
  const mode = fit === "contain" || fit === "cover" || fit === "none" || fit === "scale-down" ? fit : "fill";
  if (mode === "fill") return { ...imageBox };
  let sx = imageBox.width / naturalWidth;
  let sy = imageBox.height / naturalHeight;
  if (mode === "contain") {
    const s = Math.min(sx, sy);
    sx = s;
    sy = s;
  } else if (mode === "scale-down") {
    const s = Math.min(1, Math.min(sx, sy));
    sx = s;
    sy = s;
  } else if (mode === "cover") {
    const s = Math.max(sx, sy);
    sx = s;
    sy = s;
  } else if (mode === "none") {
    sx = 1;
    sy = 1;
  }
  const width = naturalWidth * sx;
  const height = naturalHeight * sy;
  return {
    x: imageBox.x + (imageBox.width - width) * positionX,
    y: imageBox.y + (imageBox.height - height) * positionY,
    width,
    height
  };
}
function parseObjectPosition(raw, box) {
  const tokens = String(raw || "50% 50%").trim().split(/\s+/);
  const factor = (token, size) => {
    const t = token.toLowerCase();
    if (t === "left" || t === "top") return 0;
    if (t === "right" || t === "bottom") return 1;
    if (t === "center") return 0.5;
    const pct = /^(-?\d+(?:\.\d+)?)%$/.exec(t);
    if (pct) return Math.max(0, Math.min(1, Number(pct[1]) / 100));
    const px = /^(-?\d+(?:\.\d+)?)px$/.exec(t);
    if (px && size > 0) return Math.max(0, Math.min(1, Number(px[1]) / size));
    return 0.5;
  };
  const x = factor(tokens[0] || "50%", box.width);
  const y = factor(tokens[1] || tokens[0] || "50%", box.height);
  return { x, y };
}
function imageDisplayRect(imageRect, imageBox, naturalWidth, naturalHeight) {
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || imageBox.width <= 0 || imageBox.height <= 0) return null;
  const sx = imageBox.width / naturalWidth;
  const sy = imageBox.height / naturalHeight;
  return {
    x: imageBox.x + imageRect.x * sx,
    y: imageBox.y + imageRect.y * sy,
    width: Math.max(1, imageRect.width * sx),
    height: Math.max(1, imageRect.height * sy)
  };
}
function pageToHost(rect, surface) {
  return { x: rect.x + surface.x, y: rect.y + surface.y, width: rect.width, height: rect.height };
}

// src/client/state.ts
function pendingItems(session) {
  return session?.batch?.items ?? [];
}
function emptyPinpointState(settings) {
  return {
    activeSessionId: null,
    sessions: {},
    settings,
    settingsLoading: true,
    settingsError: null,
    health: null,
    sites: [],
    sitesLoading: false,
    sitesError: null,
    mode: "off",
    subMode: "element",
    imageTool: "region",
    paused: false,
    pinsHidden: false,
    surface: null,
    surfaceKey: null,
    unsupportedPreview: null,
    hover: null,
    drag: null,
    editor: null,
    replyDraft: null,
    pins: {},
    highlightPinId: null,
    highlightRect: null,
    toast: null,
    modeBarPos: null,
    site: null,
    browserSupported: true,
    toolbarFallback: false,
    injectFailed: false,
    surfaceNotice: null,
    replyHighlightTick: 0
  };
}

// src/client/store.ts
function createEmptySession(sessionId) {
  return {
    sessionId,
    loaded: false,
    loading: false,
    batch: null,
    confirmed: null,
    syncing: false,
    dirty: false,
    error: null,
    lastSent: null,
    chatSeqs: []
  };
}
function reduceLoaded(session, batch, options = {}) {
  const nextBatch = batch && batch.items.length > 0 ? { ...batch, items: renumberItems(batch.items) } : null;
  let lastSent = session.lastSent;
  if (nextBatch === null && session.batch && session.batch.items.length > 0 && options.rememberSent !== false) {
    lastSent = snapshotOf(session.sessionId, session.batch, options.now ?? Date.now());
  }
  return {
    ...session,
    loaded: true,
    loading: false,
    batch: nextBatch,
    confirmed: nextBatch,
    dirty: false,
    error: null,
    lastSent
  };
}
function snapshotOf(sessionId, batch, now = Date.now()) {
  return {
    sessionId,
    batchId: batch.id,
    items: batch.items.map((item) => ({ ...item })),
    seqs: batch.items.map((item, index) => item.seq || index + 1),
    at: now
  };
}
function reduceLocalItems(session, items, input = {}) {
  const now = input.now ?? Date.now();
  const makeBatchId = input.makeBatchId ?? (() => createId("batch"));
  const renumbered = renumberItems(items.map((item, index) => ({ ...item, seq: index + 1 })));
  let batch;
  if (renumbered.length === 0) {
    batch = null;
  } else {
    const base2 = session.batch ?? session.confirmed;
    batch = {
      version: 1,
      id: base2?.id ?? makeBatchId(),
      sessionId: session.sessionId,
      revision: base2?.revision ?? 0,
      createdAt: base2?.createdAt ?? now,
      updatedAt: now,
      items: renumbered
    };
  }
  return { ...session, batch, dirty: true, error: null };
}
function reduceSaveSuccess(session, response, snapshotItems) {
  const serverBatch = response.batch ? { ...response.batch, items: renumberItems(response.batch.items) } : null;
  const revision = typeof response.revision === "number" ? response.revision : serverBatch?.revision ?? 0;
  const confirmed = serverBatch ? { ...serverBatch, revision } : null;
  const sentKey = JSON.stringify(snapshotItems.map((item) => [item.id, item.comment, item.tweaks, item.seq]));
  const viewKey = JSON.stringify((session.batch?.items ?? []).map((item) => [item.id, item.comment, item.tweaks, item.seq]));
  const inSync = sentKey === viewKey;
  let batch = inSync ? confirmed : session.batch;
  if (batch && !inSync && confirmed) {
    batch = { ...batch, id: confirmed.id || batch.id, revision: confirmed.revision };
  }
  let lastSent = session.lastSent;
  if (!inSync && confirmed) {
  } else if (confirmed === null && session.batch && session.batch.items.length > 0) {
    lastSent = snapshotOf(session.sessionId, session.batch);
  }
  return {
    ...session,
    batch,
    confirmed,
    dirty: !inSync,
    error: null,
    lastSent
  };
}
function reduceConflict(session, latest) {
  return {
    ...session,
    batch: latest ? { ...latest, items: renumberItems(latest.items) } : null,
    confirmed: latest ? { ...latest, items: renumberItems(latest.items) } : null,
    dirty: false,
    error: { kind: "conflict", message: "conflict" }
  };
}
function reduceSyncFailure(session, error) {
  return { ...session, batch: session.confirmed, dirty: false, error };
}
function reduceLoadFailure(session, message) {
  return { ...session, loading: false, loaded: false, error: { kind: "load", message } };
}
function buildSaveRequest(session) {
  const batch = session.batch;
  const expectedRevision = session.confirmed?.revision ?? 0;
  const body = {
    sessionId: session.sessionId,
    expectedRevision,
    items: batch ? batch.items : []
  };
  const id = batch?.id ?? session.confirmed?.id;
  if (id) body.id = id;
  return body;
}
function recordChatSeqs(session, seqs) {
  const merged = Array.from(/* @__PURE__ */ new Set([...session.chatSeqs, ...seqs])).sort((a, b) => a - b);
  return { ...session, chatSeqs: merged };
}
var ExternalStore = class {
  constructor(initial) {
    __publicField(this, "state");
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "getSnapshot", () => this.state);
    __publicField(this, "subscribe", (listener) => {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    });
    this.state = initial;
  }
  setState(next) {
    if (Object.is(next, this.state)) return;
    this.state = next;
    for (const listener of [...this.listeners]) {
      try {
        listener();
      } catch {
      }
    }
  }
  update(updater) {
    this.setState(updater(this.state));
  }
  clearListenersForTests() {
    this.listeners.clear();
  }
};

// src/client/surface.ts
function urlWithoutHash(url) {
  if (!url) return "";
  const idx = url.indexOf("#");
  return idx >= 0 ? url.slice(0, idx) : url;
}
function originOfUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.origin;
  } catch {
    return null;
  }
}
function browserSurfaceKey(sessionId, url, documentId) {
  return sessionId + ":browser:" + urlWithoutHash(url) + ":" + documentId;
}
function artifactSurfaceKey(sessionId, resourceAddress, filePath, fallback = "preview", viewKey) {
  const base2 = resourceAddress || filePath || fallback;
  return sessionId + ":artifact:" + base2 + (viewKey ? "#" + encodeURIComponent(viewKey) : "");
}
function replySurfaceKey(sessionId, messageId, blockIndex) {
  return sessionId + ":reply:" + messageId + ":" + blockIndex;
}
function isReplyItem(item) {
  return item.surfaceKind === "reply-text";
}
function isBrowserItem(item) {
  return item.surfaceKind === "browser-element" || item.surfaceKind === "browser-region" || item.surfaceKind === "browser-text";
}
function isArtifactItem(item) {
  return Boolean(item.artifact) && (item.surfaceKind === "html-element" || item.surfaceKind === "html-region" || item.surfaceKind === "html-text" || item.surfaceKind === "pdf-text" || item.surfaceKind === "office-text" || item.surfaceKind === "excel-range" || item.surfaceKind === "image-region");
}
function browserAnchorState(item, sessionId, url, documentId) {
  if (!sessionId || !isBrowserItem(item)) return "detached";
  const prefix = sessionId + ":browser:";
  if (!item.surfaceKey.startsWith(prefix)) return "detached";
  const savedUrl = urlWithoutHash(item.pageUrl);
  const currentUrl = urlWithoutHash(url);
  if (!savedUrl || savedUrl !== currentUrl) return "page-changed";
  if (item.documentId && documentId && item.documentId !== documentId) return "page-changed";
  return "ok";
}
function artifactFileMatches(item, sessionId, resourceAddress, filePath) {
  if (!sessionId || !isArtifactItem(item) || !item.artifact) return false;
  if (!item.surfaceKey.startsWith(sessionId + ":artifact:")) return false;
  const itemRes = item.artifact.resourceAddress;
  const itemPath = item.artifact.filePath;
  if (itemRes && resourceAddress && itemRes === resourceAddress) return true;
  if (itemPath && filePath && itemPath === filePath) return true;
  return false;
}
function artifactAnchorState(item, sessionId, resourceAddress, filePath, viewKey) {
  if (!artifactFileMatches(item, sessionId, resourceAddress, filePath)) return "page-changed";
  if (item.artifact?.kind === "html") {
    if (!item.artifact.viewKey || !viewKey || item.artifact.viewKey !== viewKey) return "page-changed";
  }
  return "ok";
}
function itemsOnSurface(items, sessionId, surface) {
  if (!sessionId || !surface) return [];
  if (surface.kind === "browser") {
    if (!surface.page) return [];
    const page = surface.page;
    return items.filter((item) => {
      if (!isBrowserItem(item) || !item.surfaceKey.startsWith(sessionId + ":browser:")) return false;
      return urlWithoutHash(item.pageUrl) === urlWithoutHash(page.url);
    });
  }
  return items.filter((item) => {
    if (item.surfaceKind.startsWith("browser-")) return false;
    const info = surface.info;
    if (info.kind === "html") {
      if (item.artifact?.kind !== "html") return false;
    } else if (info.kind === "pdf" || info.kind === "office") {
      if (item.artifact?.kind !== info.kind && item.artifact?.kind !== "pdf" && item.artifact?.kind !== "office") return false;
    } else if (info.kind === "excel") {
      if (item.artifact?.kind !== "excel") return false;
    } else if (info.kind === "image") {
      if (item.artifact?.kind !== "image") return false;
    }
    if (artifactAnchorState(item, sessionId, info.resourceAddress, info.filePath, info.viewKey) === "page-changed") return false;
    if (info.kind === "excel") {
      if (!info.sheetName || !item.artifact?.sheetName) return false;
      return item.artifact.sheetName === info.sheetName;
    }
    return true;
  });
}
function itemTargetSummary(item, t) {
  if (item.kind === "reply-text" && item.replyText) return item.replyText.selectedText.slice(0, 80);
  if (item.artifact?.kind === "excel" && item.artifact.range) {
    return (item.artifact.sheetName ? item.artifact.sheetName + "!" : "") + item.artifact.range;
  }
  if (item.artifact?.kind === "image" && item.artifact.imageRect) {
    const r = item.artifact.imageRect;
    return t("editor.regionSize", { w: Math.round(r.width), h: Math.round(r.height) });
  }
  if (item.artifact?.kind === "pdf" || item.artifact?.kind === "office") {
    const page = item.artifact.pageNumber ? t("artifacts.page", { n: item.artifact.pageNumber }) : "";
    const title = item.artifact.filePath ? item.artifact.filePath.split(/[\\/]/).pop() || "" : item.artifact.resourceAddress || "";
    return [title, page].filter(Boolean).join(" \xB7 ");
  }
  if (item.kind === "region" && item.areaRect) {
    return t("editor.regionSize", { w: Math.round(item.areaRect.width), h: Math.round(item.areaRect.height) });
  }
  if (item.selectedText) return item.selectedText.slice(0, 80);
  if (item.target) {
    const name = item.target.ariaName || item.target.text || "";
    return name ? name.slice(0, 80) : item.target.selector || item.target.tag;
  }
  return item.pageTitle || item.pageUrl || "";
}
function itemGroupKey(item, sessionId) {
  if (isReplyItem(item)) return "reply:" + (item.replyText?.messageId ?? "");
  if (item.artifact) {
    const id = item.artifact.resourceAddress || item.artifact.filePath || item.artifact.kind;
    const scope = item.artifact.kind === "html" ? item.artifact.viewKey || "legacy" : item.artifact.kind === "excel" ? item.artifact.sheetName || "" : item.artifact.kind === "pdf" || item.artifact.kind === "office" ? String(item.artifact.pageNumber || "") : "";
    return "artifact:" + id + (scope ? ":" + scope : "");
  }
  return "browser:" + urlWithoutHash(item.pageUrl || "") + ":" + (item.documentId || "");
}
function groupItems(items, sessionId, t) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    const key = itemGroupKey(item, sessionId);
    let group = groups.get(key);
    if (!group) {
      let kind = "browser";
      let label = "";
      if (isReplyItem(item)) {
        kind = "reply";
        label = t("attachment.groupReply");
      } else if (item.artifact) {
        kind = "artifact";
        const name = item.artifact.filePath ? item.artifact.filePath.split(/[\\/]/).pop() || "" : item.artifact.resourceAddress || t("attachment.groupArtifact");
        let scope = "";
        if (item.artifact.kind === "html") scope = item.artifact.viewLabel || "";
        else if (item.artifact.kind === "excel") scope = item.artifact.sheetName || "";
        else if ((item.artifact.kind === "pdf" || item.artifact.kind === "office") && item.artifact.pageNumber) scope = t("artifacts.page", { n: item.artifact.pageNumber });
        label = scope ? name + " \xB7 " + scope : name;
      } else {
        label = item.pageTitle || item.pageUrl || t("attachment.groupBrowser");
      }
      group = { key, kind, label, items: [] };
      groups.set(key, group);
    }
    group.items.push(item);
  }
  return Array.from(groups.values());
}
function itemTypeChip(item) {
  if (item.kind === "element") return (item.target?.tag || "element").toLowerCase();
  if (item.kind === "region") return item.surfaceKind === "image-region" || item.artifact?.kind === "image" ? "image" : "region";
  if (item.kind === "text") {
    const artifactKind = item.artifact?.kind;
    if (artifactKind === "pdf" || artifactKind === "office") {
      const clean = (item.artifact?.filePath || "").split(/[\\/]/).pop() || "";
      const ext = clean.includes(".") ? clean.split(".").pop().toLowerCase() : "";
      return ext || artifactKind;
    }
    return "text";
  }
  if (item.kind === "cell-range") return "range";
  if (item.kind === "reply-text") return "reply";
  return item.kind;
}
function draftTypeChip(draft) {
  return itemTypeChip({ kind: draft.targetKind, target: draft.target, artifact: draft.artifact, surfaceKind: draft.surfaceKind });
}

// src/client/build-item.ts
function buildSurfaceKey(sessionId, draft) {
  if (draft.surfaceKind === "reply-text" && draft.replyText) {
    return replySurfaceKey(sessionId, draft.replyText.messageId, draft.replyText.blockIndex);
  }
  if (draft.artifact) {
    return artifactSurfaceKey(sessionId, draft.artifact.resourceAddress, draft.artifact.filePath, draft.artifact.kind, draft.artifact.viewKey);
  }
  return browserSurfaceKey(sessionId, draft.pageUrl || "", draft.documentId || "");
}
function buildAnnotationItem(input) {
  const { draft, sessionId, now } = input;
  const surfaceKey = input.existing?.surfaceKey ?? buildSurfaceKey(sessionId, draft);
  const item = {
    id: input.existing?.id ?? input.id,
    seq: input.index + 1,
    surfaceKind: draft.surfaceKind,
    surfaceKey,
    kind: draft.targetKind,
    comment: cleanString(input.comment, 4e3),
    createdAt: input.existing?.createdAt ?? now,
    updatedAt: now,
    anchorState: "ok"
  };
  if (draft.pageUrl) item.pageUrl = draft.pageUrl;
  if (draft.pageTitle) item.pageTitle = draft.pageTitle;
  if (draft.documentId) item.documentId = draft.documentId;
  if (draft.theme) item.theme = draft.theme;
  if (typeof draft.dpr === "number") item.dpr = draft.dpr;
  if (draft.viewport) item.viewport = draft.viewport;
  if (draft.target) item.target = draft.target;
  if (draft.areaRect) item.areaRect = draft.areaRect;
  if (draft.includedElements && draft.includedElements.length > 0) item.includedElements = draft.includedElements;
  if (draft.selectedText) item.selectedText = draft.selectedText;
  if (draft.textAnchor) item.textAnchor = draft.textAnchor;
  if (draft.artifact) {
    const artifact = { ...draft.artifact };
    if (draft.strokes && draft.strokes.length > 0 && artifact.kind === "image") artifact.strokes = draft.strokes;
    item.artifact = artifact;
  }
  if (draft.replyText) item.replyText = draft.replyText;
  if (draft.siteExtension) {
    item.siteExtension = {
      siteOrigin: draft.siteExtension.siteOrigin,
      extensionId: draft.siteExtension.extensionId,
      ...draft.siteExtension.label ? { label: draft.siteExtension.label } : {},
      ...draft.siteExtension.objectId ? { objectId: draft.siteExtension.objectId } : {},
      ...draft.siteExtension.modeId ? { modeId: draft.siteExtension.modeId } : {}
    };
  }
  const tweaks = input.tweaks ?? [];
  if (tweaks.length > 0) item.tweaks = tweaks;
  if (input.existing?.screenshot && !input.screenshot) item.screenshot = input.existing.screenshot;
  if (input.screenshot) item.screenshot = input.screenshot;
  if (input.screenshotError) item.screenshotError = cleanString(input.screenshotError, 240);
  else if (input.existing?.screenshotError && !input.screenshot) item.screenshotError = input.existing.screenshotError;
  return item;
}

// src/client/browser/probe-source.ts
var PROBE_VERSION = 2;
var PROBE_GLOBAL = "__dshPinpointProbe";
var PROBE_SOURCE = [
  "(function () {",
  "  'use strict';",
  '  var G = "__dshPinpointProbe";',
  "  var VERSION = 2;",
  "  var existing = window[G];",
  "  if (existing && existing.version === VERSION) return true;",
  "  var BS = String.fromCharCode(92);",
  "  var state = { picking: false, documentId: (function () { try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {} return 'doc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); })(), preview: null, history: [], historyIndex: -1, siteDecl: null, viewObserver: null, viewCleanup: [] };",
  "  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, META: 1, LINK: 1, HEAD: 1, TITLE: 1, BASE: 1, TEMPLATE: 1 };",
  "  var SEMANTIC = { P: 1, LI: 1, BUTTON: 1, A: 1, TD: 1, TH: 1, LABEL: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, SUMMARY: 1, FIGCAPTION: 1, BLOCKQUOTE: 1, PRE: 1, CODE: 1, IMG: 1, SVG: 1 };",
  "  var INLINE = { SPAN: 1, EM: 1, STRONG: 1, B: 1, I: 1, SMALL: 1, CODE: 1, MARK: 1, BR: 1, SUB: 1, SUP: 1, U: 1, S: 1, ABBR: 1, TIME: 1 };",
  "  function r2(n) { return Math.round(n * 100) / 100; }",
  "  function rectOf(el) {",
  "    try {",
  "      var r = el.getBoundingClientRect();",
  "      return { x: r2(r.left), y: r2(r.top), width: r2(r.width), height: r2(r.height) };",
  "    } catch (e) { return { x: 0, y: 0, width: 0, height: 0 }; }",
  "  }",
  "  function escapeIdent(v) {",
  "    try { if (window.CSS && CSS.escape) return CSS.escape(v); } catch (e) {}",
  "    return String(v).replace(/[^a-zA-Z0-9_-]/g, function (c) { return BS + c; });",
  "  }",
  "  function escapeAttr(v) {",
  `    return String(v).replace(/[\\r\\n]/g, ' ').replace(/"/g, BS + '"');`,
  "  }",
  "  function isStableClass(c) {",
  "    if (!c || c.length > 40) return false;",
  "    if (/^(is-|has-|js-|css-)/.test(c)) return true;",
  "    if (/[0-9a-f]{6,}/i.test(c) && !/^[a-z]+[-_][a-z]+$/i.test(c)) return false;",
  "    if (/_/.test(c) && c.length > 24) return false;",
  "    return /^[a-zA-Z_][a-zA-Z0-9_-]+$/.test(c);",
  "  }",
  "  function stableClasses(el, max) {",
  "    var out = [];",
  "    try {",
  "      var list = el.classList || [];",
  "      for (var i = 0; i < list.length && out.length < (max || 2); i++) { if (isStableClass(list[i])) out.push(list[i]); }",
  "    } catch (e) {}",
  "    return out;",
  "  }",
  "  function tagOf(el) { return el && el.tagName ? el.tagName.toLowerCase() : 'el'; }",
  "  function uniqueIn(root, selector, el) {",
  "    try {",
  "      var list = root.querySelectorAll(selector);",
  "      return list.length === 1 && list[0] === el;",
  "    } catch (e) { return false; }",
  "  }",
  "  function cssPathFor(el, root) {",
  "    var parts = [];",
  "    var cur = el;",
  "    while (cur && cur.nodeType === 1) {",
  "      var part = tagOf(cur);",
  "      var cls = stableClasses(cur, 2);",
  "      if (cls.length) part += '.' + cls.map(escapeIdent).join('.');",
  "      var parent = cur.parentElement;",
  "      if (parent) {",
  "        var same = [];",
  "        for (var i = 0; i < parent.children.length; i++) { if (parent.children[i].tagName === cur.tagName) same.push(parent.children[i]); }",
  "        if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(cur) + 1) + ')';",
  "      }",
  "      parts.unshift(part);",
  "      var joined = parts.join(' > ');",
  "      if (uniqueIn(root, joined, el)) return joined;",
  "      if (cur.getRootNode && cur.getRootNode() !== root) break;",
  "      cur = parent;",
  "    }",
  "    return parts.join(' > ');",
  "  }",
  "  function selectorInRoot(el, root) {",
  "    if (el.id) {",
  "      var idSel = '#' + escapeIdent(el.id);",
  "      if (uniqueIn(root, idSel, el)) return idSel;",
  "    }",
  "    var attrs = ['data-testid', 'data-test', 'aria-label', 'name', 'placeholder'];",
  "    for (var i = 0; i < attrs.length; i++) {",
  "      var v = el.getAttribute && el.getAttribute(attrs[i]);",
  "      if (v && v.length <= 120) {",
  `        var s = tagOf(el) + '[' + attrs[i] + '="' + escapeAttr(v) + '"]';`,
  "        if (uniqueIn(root, s, el)) return s;",
  "      }",
  "    }",
  "    var tag = tagOf(el);",
  "    var cls = stableClasses(el, 2);",
  "    if (cls.length) {",
  "      var cs = tag + '.' + cls.map(escapeIdent).join('.');",
  "      if (uniqueIn(root, cs, el)) return cs;",
  "    }",
  "    return cssPathFor(el, root);",
  "  }",
  "  function scopeOf(el) {",
  "    var guard = 0;",
  "    var node = el;",
  "    while (node && node.nodeType === 1 && guard++ < 12) {",
  "      var root;",
  "      try { root = node.getRootNode ? node.getRootNode() : document; } catch (e) { root = document; }",
  "      var local = selectorInRoot(node, root);",
  "      if (root && root.host) {",
  "        var hostSel = scopeOf(root.host);",
  "        return 'shadow(' + hostSel + ') >> ' + local;",
  "      }",
  "      if (root && root.defaultView && root.defaultView.frameElement) {",
  "        var frame = root.defaultView.frameElement;",
  "        var frameSel = scopeOf(frame);",
  "        return 'iframe(' + frameSel + ') >> ' + local;",
  "      }",
  "      return local;",
  "    }",
  "    return '';",
  "  }",
  "  function readPath(el) {",
  "    var parts = [];",
  "    var cur = el;",
  "    var guard = 0;",
  "    while (cur && cur.nodeType === 1 && guard++ < 8) {",
  "      if (cur === document.body || cur === document.documentElement) { parts.unshift('body'); break; }",
  "      var part = tagOf(cur);",
  "      if (cur.id) part += '#' + cur.id;",
  "      else { var cls = stableClasses(cur, 2); if (cls.length) part += '.' + cls.join('.'); }",
  "      parts.unshift(part);",
  "      cur = cur.parentElement;",
  "    }",
  "    return parts.join(' > ');",
  "  }",
  "  function roleOf(el) {",
  "    var explicit = el.getAttribute && el.getAttribute('role');",
  "    if (explicit) return explicit;",
  "    var tag = tagOf(el);",
  "    if (tag === 'a') return el.hasAttribute('href') ? 'link' : '';",
  "    if (tag === 'input') { var t = (el.getAttribute('type') || 'text').toLowerCase(); if (t === 'checkbox' || t === 'radio' || t === 'button') return t; if (t === 'submit') return 'button'; return 'textbox'; }",
  "    var map = { button: 'button', select: 'combobox', textarea: 'textbox', img: 'img', h1: 'heading', h2: 'heading', h3: 'heading', h4: 'heading', h5: 'heading', h6: 'heading', ul: 'list', ol: 'list', li: 'listitem', table: 'table', tr: 'row', td: 'cell', th: 'columnheader', nav: 'navigation', main: 'main', header: 'banner', footer: 'contentinfo', form: 'form', dialog: 'dialog', svg: 'img', p: 'paragraph', article: 'article', section: 'region', aside: 'complementary' };",
  "    return map[tag] || '';",
  "  }",
  "  function ariaNameOf(el) {",
  "    var label = el.getAttribute && el.getAttribute('aria-label');",
  "    if (label) return label.trim();",
  "    var ids = el.getAttribute && el.getAttribute('aria-labelledby');",
  "    if (ids) {",
  "      var root = el.getRootNode ? el.getRootNode() : document;",
  "      var txt = [];",
  "      var parts = ids.split(/\\s+/);",
  "      for (var i = 0; i < parts.length; i++) { try { var n = root.getElementById ? root.getElementById(parts[i]) : document.getElementById(parts[i]); if (n) txt.push(n.textContent || ''); } catch (e) {} }",
  "      var joined = txt.join(' ').trim();",
  "      if (joined) return joined.slice(0, 300);",
  "    }",
  "    if (el.tagName === 'IMG') { var alt = el.getAttribute('alt'); if (alt) return alt.trim().slice(0, 300); }",
  "    var tag = tagOf(el);",
  "    if (tag === 'input' || tag === 'textarea' || tag === 'select') {",
  "      var ph = el.getAttribute('placeholder') || el.getAttribute('name') || '';",
  "      return ph ? ph.slice(0, 300) : '';",
  "    }",
  "    if (tag === 'button' || tag === 'a' || tag === 'summary' || tag === 'label') {",
  "      var t = (el.innerText || el.textContent || '').trim();",
  "      if (t) return t.slice(0, 300);",
  "    }",
  "    var title = el.getAttribute && el.getAttribute('title');",
  "    return title ? title.slice(0, 300) : '';",
  "  }",
  "  function visibleTextOf(el) {",
  "    var tag = tagOf(el);",
  "    if (tag === 'input' || tag === 'textarea' || tag === 'select') return '';",
  "    var t = '';",
  "    try { t = el.innerText || ''; } catch (e) { t = ''; }",
  "    if (!t) { try { t = el.textContent || ''; } catch (e) { t = ''; } }",
  "    t = String(t).replace(/\\s+/g, ' ').trim();",
  "    return t.length > 2000 ? t.slice(0, 2000) : t;",
  "  }",
  "  function describeElement(el) {",
  "    var rect = rectOf(el);",
  "    var tag = tagOf(el);",
  "    var out = {",
  "      selector: scopeOf(el),",
  "      path: readPath(el),",
  "      tag: tag,",
  "      role: roleOf(el),",
  "      ariaName: ariaNameOf(el),",
  "      text: visibleTextOf(el),",
  "      rect: rect,",
  "      nodePosition: { x: r2(rect.x + rect.width / 2), y: r2(rect.y + rect.height / 2) }",
  "    };",
  "    try { var html = el.outerHTML || ''; if (html) out.htmlSnippet = html.length > 800 ? html.slice(0, 800) : html; } catch (e) {}",
  "    try { var root = el.getRootNode ? el.getRootNode() : null; if (root && root.host) out.inShadowRoot = true; } catch (e) {}",
  "    return out;",
  "  }",
  "  function resolveSelector(selector, baseRoot) {",
  "    var sel = String(selector || '').trim();",
  "    var root = baseRoot || document;",
  "    if (!sel) return null;",
  "    var m = /^(shadow|iframe)\\(/.exec(sel);",
  "    if (m) {",
  "      var open = sel.indexOf('(');",
  "      var depth = 0;",
  "      var end = -1;",
  "      for (var i = open; i < sel.length; i++) { var c = sel.charAt(i); if (c === '(') depth++; else if (c === ')') { depth--; if (depth === 0) { end = i; break; } } }",
  "      if (end > 0 && sel.substr(end + 1, 4) === ' >> ') {",
  "        var wrapper = sel.slice(open + 1, end);",
  "        var leaf = sel.slice(end + 5);",
  "        var hostCtx = resolveSelector(wrapper, root);",
  "        var host = null;",
  "        try { host = hostCtx ? hostCtx.root.querySelector(hostCtx.local) : null; } catch (e) { host = null; }",
  "        if (!host) return null;",
  "        if (m[1] === 'shadow') {",
  "          if (!host.shadowRoot) return null;",
  "          return { root: host.shadowRoot, local: leaf };",
  "        }",
  "        try {",
  "          var doc = host.contentDocument;",
  "          if (!doc) return null;",
  "          return resolveSelector(leaf, doc);",
  "        } catch (e) { return null; }",
  "      }",
  "    }",
  "    return { root: root, local: sel };",
  "  }",
  "  function queryOne(selector, baseRoot) {",
  "    var ctx = resolveSelector(selector, baseRoot || document);",
  "    if (!ctx) return null;",
  "    try { return ctx.root.querySelector(ctx.local); } catch (e) { return null; }",
  "  }",
  "  function queryClosest(selector, el) {",
  "    var cur = el;",
  "    var guard = 0;",
  "    while (cur && guard++ < 200) {",
  "      try { if (cur.matches && cur.matches(selector)) return cur; } catch (e) {}",
  "      if (cur.parentElement) cur = cur.parentElement;",
  "      else { var root = cur.getRootNode ? cur.getRootNode() : null; cur = root && root.host ? root.host : null; }",
  "    }",
  "    return null;",
  "  }",
  "  function chooseBest(list, hintRect) {",
  "    if (!list || list.length === 0) return null;",
  "    if (list.length === 1 || !hintRect) return list[0];",
  "    var cx = hintRect.x + hintRect.width / 2;",
  "    var cy = hintRect.y + hintRect.height / 2;",
  "    var best = list[0];",
  "    var bestDist = Infinity;",
  "    for (var i = 0; i < list.length; i++) {",
  "      var r = rectOf(list[i]);",
  "      var d = Math.abs(r.x + r.width / 2 - cx) + Math.abs(r.y + r.height / 2 - cy);",
  "      if (d < bestDist) { bestDist = d; best = list[i]; }",
  "    }",
  "    return best;",
  "  }",
  "  function meaningfulElement(el) {",
  "    if (!el) return null;",
  "    try {",
  "      if (el.tagName !== 'svg' && el.ownerSVGElement) return el.ownerSVGElement;",
  "    } catch (e) {}",
  "    var cur = el;",
  "    var guard = 0;",
  "    while (cur && guard++ < 4) {",
  "      var t = cur.tagName;",
  "      if (SEMANTIC[t]) return cur;",
  "      if (cur.getAttribute && cur.getAttribute('role')) return cur;",
  "      if (!INLINE[t]) break;",
  "      var parent = cur.parentElement;",
  "      if (!parent || parent === document.body) break;",
  "      if (SEMANTIC[parent.tagName]) return parent;",
  "      cur = parent;",
  "    }",
  "    return el;",
  "  }",
  "  function descendElement(el, doc, x, y, depth) {",
  "    var tag = el.tagName;",
  "    if (tag === 'IFRAME' || tag === 'FRAME') {",
  "      var r = rectOf(el);",
  "      var innerDoc = null;",
  "      try { innerDoc = el.contentDocument; } catch (e) { innerDoc = null; }",
  "      if (!innerDoc) return { el: el, crossOrigin: true, frame: true };",
  "      try { if (innerDoc.location && innerDoc.location.href === 'about:blank' && !el.getAttribute('src')) return { el: el, frame: true }; } catch (e) {}",
  "      var found = findDeepElement(innerDoc, x - r.x, y - r.y, depth + 1);",
  "      if (found) { found.frameOffsetX = (found.frameOffsetX || 0) + r.x; found.frameOffsetY = (found.frameOffsetY || 0) + r.y; return found; }",
  "      return { el: el, frame: true };",
  "    }",
  "    return { el: el, crossOrigin: false };",
  "  }",
  "  function findDeepElementFrom(el, doc, x, y, depth) {",
  "    if (!el || depth > 8) return { el: el, crossOrigin: false };",
  "    if (el.shadowRoot) {",
  "      var inner = null;",
  "      try { inner = el.shadowRoot.elementFromPoint(x, y); } catch (e) {}",
  "      if (inner && inner !== el) return findDeepElementFrom(inner, el.shadowRoot, x, y, depth + 1);",
  "    }",
  "    return descendElement(el, el.ownerDocument || doc, x, y, depth);",
  "  }",
  "  function findDeepElement(doc, x, y, depth) {",
  "    if (!doc || depth > 8) return null;",
  "    var el = null;",
  "    try { el = doc.elementFromPoint(x, y); } catch (e) { return null; }",
  "    if (!el) return null;",
  "    if (el.shadowRoot) {",
  "      var inner = null;",
  "      try { inner = el.shadowRoot.elementFromPoint(x, y); } catch (e) {}",
  "      if (inner && inner !== el) return findDeepElementFrom(inner, el.shadowRoot, x, y, depth + 1);",
  "    }",
  "    return descendElement(el, doc, x, y, depth + 1);",
  "  }",
  "  function elementInfoFrom(desc) {",
  "    if (!desc || !desc.el) return null;",
  "    var target = describeElement(desc.el);",
  "    if (desc.frameOffsetX || desc.frameOffsetY) {",
  "      target.rect = { x: r2(target.rect.x + (desc.frameOffsetX || 0)), y: r2(target.rect.y + (desc.frameOffsetY || 0)), width: target.rect.width, height: target.rect.height };",
  "      target.nodePosition = { x: r2(target.rect.x + target.rect.width / 2), y: r2(target.rect.y + target.rect.height / 2) };",
  "    }",
  "    return target;",
  "  }",
  "  function normViewText(v) { return String(v || '').replace(/\\s+/g, ' ').trim(); }",
  "  function hash32(v) {",
  "    var h = 2166136261;",
  "    var s = String(v || '');",
  "    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0; }",
  "    return ('0000000' + h.toString(36)).slice(-7);",
  "  }",
  "  function styleVisible(el) {",
  "    if (!el || !el.isConnected) return false;",
  "    var cur = el;",
  "    var guard = 0;",
  "    while (cur && cur.nodeType === 1 && guard++ < 40) {",
  "      try { if (cur.hidden || (cur.getAttribute && (cur.getAttribute('aria-hidden') === 'true' || cur.hasAttribute('inert')))) return false; } catch (e) {}",
  "      try {",
  "        var cs = getComputedStyle(cur);",
  "        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse' || Number(cs.opacity) === 0) return false;",
  "      } catch (e) {}",
  "      cur = cur.parentElement;",
  "    }",
  "    return true;",
  "  }",
  "  function viewElVisible(el) {",
  "    if (!el || !el.isConnected || !styleVisible(el)) return false;",
  "    var r = el.getBoundingClientRect();",
  "    if (r.width < 8 || r.height < 8) return false;",
  "    if (r.bottom <= 0 || r.right <= 0) return false;",
  "    if (r.top >= (window.innerHeight || 1e9) || r.left >= (window.innerWidth || 1e9)) return false;",
  "    return true;",
  "  }",
  "  function isVisibleTarget(el) {",
  "    if (!el || !el.isConnected || !styleVisible(el)) return false;",
  "    var r = el.getBoundingClientRect();",
  "    return r.width > 0.5 && r.height > 0.5;",
  "  }",
  "  function viewRootSignature(el) {",
  "    var tag = tagOf(el);",
  "    var id = el.id ? '#' + el.id : '';",
  "    var classes = [];",
  "    try {",
  "      var list = el.classList || [];",
  "      for (var i = 0; i < list.length && classes.length < 2; i++) {",
  "        var c = list[i];",
  "        if (!isStableClass(c) || /^(is-|has-)/.test(c) || c === 'active' || c === 'show' || c === 'visible' || c === 'hidden') continue;",
  "        classes.push(c);",
  "      }",
  "    } catch (e) {}",
  "    var cls = classes.join('.');",
  "    var data = '';",
  "    var attrs = ['data-page', 'data-view', 'data-screen', 'data-route', 'data-step'];",
  "    for (var j = 0; j < attrs.length; j++) {",
  "      var av = el.getAttribute && el.getAttribute(attrs[j]);",
  "      if (av) data += '[' + attrs[j] + '=' + String(av).slice(0, 80) + ']';",
  "    }",
  "    var heading = '';",
  "    if (!id && !data) {",
  "      try {",
  "        var h = el.querySelector('h1,h2,h3,[role=heading]');",
  "        if (h && styleVisible(h)) heading = normViewText(h.textContent).slice(0, 60);",
  "        if (!heading) heading = normViewText(el.textContent).slice(0, 60);",
  "      } catch (e) {}",
  "    }",
  "    return tag + id + (cls ? '.' + cls : '') + data + (heading ? '|' + heading : '');",
  "  }",
  "  function computeViewInfo() {",
  "    var route = '';",
  "    try {",
  "      var loc = window.location;",
  "      if (loc.protocol === 'blob:') route = (loc.search || '') + (loc.hash || '');",
  "      else route = (loc.pathname || '') + (loc.search || '') + (loc.hash || '');",
  "    } catch (e) {}",
  "    var explicitRoute = '';",
  "    try {",
  "      var b = document.body;",
  "      var de = document.documentElement;",
  "      explicitRoute = (b && b.getAttribute('data-route')) || (de && de.getAttribute('data-route')) || (b && b.getAttribute('data-pinpoint-route')) || '';",
  "      if (explicitRoute) route = explicitRoute;",
  "    } catch (e) {}",
  "    var explicitView = '';",
  "    var explicitLabel = '';",
  "    try {",
  "      var es = ['[data-pinpoint-view]', '[data-view-key]', '[data-page-key]'];",
  "      for (var ei = 0; ei < es.length && !explicitView; ei++) {",
  "        var els = document.querySelectorAll(es[ei]);",
  "        for (var ej = 0; ej < els.length && ej < 20; ej++) {",
  "          if (!viewElVisible(els[ej])) continue;",
  "          var attr = es[ei].slice(1, -1);",
  "          explicitView = String(els[ej].getAttribute(attr) || '').slice(0, 120);",
  "          explicitLabel = String(els[ej].getAttribute('data-pinpoint-view-label') || els[ej].getAttribute('data-view-label') || '').slice(0, 80);",
  "          if (explicitView) break;",
  "        }",
  "      }",
  "    } catch (e) {}",
  "    var roots = [];",
  "    if (!explicitView) {",
  "      try {",
  `        var rsel = '[data-page],[data-view],[data-screen],[data-route],[role="tabpanel"],main > section,main > div,body > section';`,
  "        var found = document.querySelectorAll(rsel);",
  "        for (var ri = 0; ri < found.length && roots.length < 4; ri++) {",
  "          if (!viewElVisible(found[ri])) continue;",
  "          roots.push(viewRootSignature(found[ri]));",
  "        }",
  "      } catch (e) {}",
  "      if (roots.length === 0) {",
  "        try {",
  "          var main = document.querySelector('main') || document.body;",
  "          if (main) {",
  "            var h2 = main.querySelector('h1,h2,h3,[role=heading]');",
  "            roots.push(tagOf(main) + '|' + (h2 && styleVisible(h2) ? normViewText(h2.textContent).slice(0, 60) : '') + '|' + normViewText(main.textContent).slice(0, 80));",
  "          }",
  "        } catch (e) {}",
  "      }",
  "    }",
  "    var activeNav = '';",
  "    try {",
  `      var nsel = ['[aria-current="page"]', '[aria-current="true"]', 'nav [aria-selected="true"]', '[role="tab"][aria-selected="true"]', 'nav .active', 'nav .is-active', '.nav .active', '.nav .is-active', '.sidebar .active', '.sidebar .is-active', '.menu .active', '.menu .is-active', 'aside .active', 'aside .is-active', '[role="navigation"] .active', '[role="navigation"] .is-active'];`,
  "      for (var ni = 0; ni < nsel.length && !activeNav; ni++) {",
  "        var navs = document.querySelectorAll(nsel[ni]);",
  "        for (var nj = 0; nj < navs.length && nj < 20; nj++) {",
  "          if (!viewElVisible(navs[nj])) continue;",
  "          var nt = normViewText(navs[nj].textContent || navs[nj].getAttribute('aria-label') || navs[nj].title || '');",
  "          if (nt && nt.length <= 80) { activeNav = nt; break; }",
  "        }",
  "      }",
  "    } catch (e) {}",
  "    var label = explicitLabel || activeNav || '';",
  "    if (!label) {",
  "      try {",
  "        var hs = document.querySelectorAll('h1,h2,[role=heading]');",
  "        for (var hi = 0; hi < hs.length && hi < 30; hi++) {",
  "          if (!viewElVisible(hs[hi])) continue;",
  "          var ht = normViewText(hs[hi].textContent);",
  "          if (ht) { label = ht.slice(0, 80); break; }",
  "        }",
  "      } catch (e) {}",
  "    }",
  "    if (!label) label = normViewText(document.title).slice(0, 80);",
  "    var material = 'route=' + route + '|explicit=' + explicitView + '|roots=' + roots.join(';') + '|nav=' + activeNav;",
  "    return { route: route.slice(0, 300), viewKey: 'v1-' + hash32(material), viewLabel: label.slice(0, 80) };",
  "  }",
  "  function normTextMap(container) {",
  "    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);",
  "    var nodes = [];",
  "    var normalized = '';",
  "    var map = [];",
  "    var node = null;",
  "    var guard = 0;",
  "    while (guard++ < 20000 && (node = walker.nextNode())) {",
  "      var value = node.nodeValue || '';",
  "      if (!value) continue;",
  "      var nodeIndex = nodes.length;",
  "      nodes.push(node);",
  "      for (var i = 0; i < value.length; i++) {",
  "        var ch = value.charAt(i);",
  "        if (/\\s/.test(ch)) {",
  "          if (normalized.length > 0 && normalized.charAt(normalized.length - 1) !== ' ') { normalized += ' '; map.push({ n: nodeIndex, o: i }); }",
  "        } else {",
  "          normalized += ch;",
  "          map.push({ n: nodeIndex, o: i });",
  "        }",
  "      }",
  "    }",
  "    return { nodes: nodes, normalized: normalized, map: map };",
  "  }",
  "  function textRects(containerSelector, selectedText, prefix, suffix) {",
  "    var container = containerSelector ? queryOne(containerSelector, document) : document.body;",
  "    if (!container || !styleVisible(container)) return { found: false, rects: [] };",
  "    var needle = normViewText(selectedText).slice(0, 4000);",
  "    if (!needle) return { found: false, rects: [] };",
  "    var ctx = normTextMap(container);",
  "    var hay = ctx.normalized;",
  "    var idx = -1;",
  "    if (hay) {",
  "      var pre = normViewText(prefix);",
  "      var suf = normViewText(suffix);",
  "      var from = 0;",
  "      var fallback = -1;",
  "      while (true) {",
  "        var at = hay.indexOf(needle, from);",
  "        if (at < 0) break;",
  "        if (fallback < 0) fallback = at;",
  "        var before = pre ? hay.slice(Math.max(0, at - pre.length), at) : '';",
  "        var after = suf ? hay.slice(at + needle.length, at + needle.length + suf.length) : '';",
  "        if ((!pre || before === pre) && (!suf || after === suf)) { idx = at; break; }",
  "        from = at + Math.max(1, needle.length);",
  "      }",
  "      if (idx < 0) idx = fallback;",
  "    }",
  "    if (idx < 0 || !ctx.map.length) return { found: false, rects: [] };",
  "    var first = ctx.map[idx];",
  "    var last = ctx.map[Math.min(ctx.map.length - 1, idx + needle.length - 1)];",
  "    if (!first || !last) return { found: false, rects: [] };",
  "    var startNode = ctx.nodes[first.n];",
  "    var endNode = ctx.nodes[last.n];",
  "    if (!startNode || !endNode) return { found: false, rects: [] };",
  "    try {",
  "      var range = document.createRange();",
  "      range.setStart(startNode, first.o);",
  "      range.setEnd(endNode, Math.min(endNode.nodeValue.length, last.o + 1));",
  "      var list = range.getClientRects();",
  "      var rects = [];",
  "      for (var i = 0; i < list.length && rects.length < 40; i++) {",
  "        var rr = list[i];",
  "        if (rr.width < 0.5 || rr.height < 0.5) continue;",
  "        rects.push({ x: r2(rr.left), y: r2(rr.top), width: r2(rr.width), height: r2(rr.height) });",
  "      }",
  "      return { found: rects.length > 0, rects: rects };",
  "    } catch (e) { return { found: false, rects: [] }; }",
  "  }",
  "  var viewWatchInstalled = false;",
  "  var viewLastKey = '';",
  "  var viewTimer = null;",
  "  var geomTimer = null;",
  "  function postFrameEvent(kind, info) {",
  "    try {",
  "      if (window.parent && window.parent !== window) {",
  "        window.parent.postMessage({ __dshPinpointFrameEvent: 1, kind: kind, viewKey: info && info.viewKey ? info.viewKey : '', route: info && info.route ? info.route : '' }, '*');",
  "      }",
  "    } catch (e) {}",
  "  }",
  "  function checkViewChange() {",
  "    try {",
  "      var info = computeViewInfo();",
  "      if (!viewLastKey) { viewLastKey = info.viewKey; return; }",
  "      if (info.viewKey !== viewLastKey) { viewLastKey = info.viewKey; postFrameEvent('view', info); }",
  "    } catch (e) {}",
  "  }",
  "  function scheduleViewCheck() {",
  "    if (viewTimer) return;",
  "    viewTimer = setTimeout(function () { viewTimer = null; checkViewChange(); }, 80);",
  "  }",
  "  function scheduleGeometryEvent() {",
  "    if (geomTimer) return;",
  "    geomTimer = setTimeout(function () { geomTimer = null; postFrameEvent('geometry', null); }, 40);",
  "  }",
  "  function installViewWatch() {",
  "    if (viewWatchInstalled) return;",
  "    viewWatchInstalled = true;",
  "    try { viewLastKey = computeViewInfo().viewKey; } catch (e) { viewLastKey = ''; }",
  "    try {",
  "      var addWatch = function (type, fn, capture) {",
  "        window.addEventListener(type, fn, capture);",
  "        state.viewCleanup.push(function () { try { window.removeEventListener(type, fn, capture); } catch (e) {} });",
  "      };",
  "      addWatch('hashchange', scheduleViewCheck, false);",
  "      addWatch('popstate', scheduleViewCheck, false);",
  "      addWatch('pageshow', scheduleViewCheck, false);",
  "      addWatch('scroll', scheduleGeometryEvent, true);",
  "      addWatch('resize', scheduleGeometryEvent, false);",
  "    } catch (e) {}",
  "    try {",
  "      var hist = window.history;",
  "      if (hist && typeof hist.pushState === 'function') {",
  "        var origPush = hist.pushState;",
  "        var origReplace = hist.replaceState;",
  "        var wrappedPush = function () { var res = origPush.apply(this, arguments); scheduleViewCheck(); return res; };",
  "        var wrappedReplace = function () { var res = origReplace.apply(this, arguments); scheduleViewCheck(); return res; };",
  "        hist.pushState = wrappedPush;",
  "        hist.replaceState = wrappedReplace;",
  "        state.viewCleanup.push(function () { try { if (hist.pushState === wrappedPush) hist.pushState = origPush; if (hist.replaceState === wrappedReplace) hist.replaceState = origReplace; } catch (e) {} });",
  "      }",
  "    } catch (e) {}",
  "    try {",
  "      if (typeof MutationObserver === 'function') {",
  "        var mo = new MutationObserver(function () { scheduleViewCheck(); });",
  "        mo.observe(document.documentElement || document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'aria-selected', 'aria-current', 'data-page', 'data-view', 'data-screen', 'data-route', 'data-active', 'data-pinpoint-view', 'open'] });",
  "        state.viewObserver = mo;",
  "        state.viewCleanup.push(function () { try { mo.disconnect(); } catch (e) {} });",
  "      }",
  "    } catch (e) {}",
  "  }",
  "  function getPageInfo() {",
  "    var theme = 'light';",
  "    try {",
  "      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';",
  "      var html = document.documentElement;",
  "      if (html) {",
  "        var cls = (html.className || '') + ' ' + (html.getAttribute('data-theme') || '') + ' ' + (html.getAttribute('data-color-scheme') || '');",
  "        if (/dark/i.test(cls)) theme = 'dark';",
  "      }",
  "    } catch (e) {}",
  "    var view = { route: '', viewKey: '', viewLabel: '' };",
  "    try { view = computeViewInfo(); } catch (e) {}",
  "    return { url: String(location.href || ''), title: String(document.title || ''), documentId: state.documentId, viewport: { width: window.innerWidth || 0, height: window.innerHeight || 0, scrollX: window.scrollX || 0, scrollY: window.scrollY || 0 }, dpr: window.devicePixelRatio || 1, theme: theme, readyState: document.readyState, route: view.route, viewKey: view.viewKey, viewLabel: view.viewLabel };",
  "  }",
  "  function hitTest(x, y) {",
  "    var desc = findDeepElement(document, x, y, 0);",
  "    if (!desc || !desc.el) return { found: false };",
  "    if (desc.crossOrigin) {",
  "      return { found: true, crossOrigin: true, inIframe: true, target: describeElement(desc.el) };",
  "    }",
  "    var el = meaningfulElement(desc.el);",
  "    var target = elementInfoFrom({ el: el, frameOffsetX: desc.frameOffsetX, frameOffsetY: desc.frameOffsetY });",
  "    return { found: true, target: target, inIframe: !!desc.frameOffsetX || !!desc.frameOffsetY, rawTag: tagOf(desc.el) };",
  "  }",
  "  function hitTestMode(selectors, x, y) {",
  "    var list = Array.isArray(selectors) ? selectors : [];",
  "    var desc = findDeepElement(document, x, y, 0);",
  "    if (!desc || !desc.el || desc.crossOrigin) return { matched: false };",
  "    for (var i = 0; i < list.length; i++) {",
  "      var sel = list[i];",
  "      if (typeof sel !== 'string' || !sel) continue;",
  "      var hit = queryClosest(sel, desc.el);",
  "      if (hit) return { matched: true, selector: sel, target: elementInfoFrom({ el: hit }) };",
  "    }",
  "    return { matched: false };",
  "  }",
  "  function collectInRoot(root, dx, dy, out, depth) {",
  "    if (!root || depth > 6) return;",
  "    var all = [];",
  "    try { all = root.querySelectorAll('*'); } catch (e) { return; }",
  "    for (var i = 0; i < all.length; i++) {",
  "      var el = all[i];",
  "      if (SKIP_TAGS[el.tagName]) continue;",
  "      if (el.hasAttribute && el.hasAttribute('data-pinpoint-ui')) continue;",
  "      var r = rectOf(el);",
  "      if (r.width < 1 || r.height < 1) continue;",
  "      if (el.tagName === 'IFRAME' || el.tagName === 'FRAME') {",
  "        var idoc = null;",
  "        try { idoc = el.contentDocument; } catch (e) {}",
  "        if (idoc) { try { if (!(idoc.location && idoc.location.href === 'about:blank' && !el.getAttribute('src'))) collectInRoot(idoc, dx + r.x, dy + r.y, out, depth + 1); } catch (e) {} }",
  "        continue;",
  "      }",
  "      if (el.shadowRoot) { try { collectInRoot(el.shadowRoot, dx, dy, out, depth + 1); } catch (e) {} }",
  "      out.push({ el: el, box: { x: r.x + dx, y: r.y + dy, width: r.width, height: r.height } });",
  "    }",
  "  }",
  "  function elementsInRect(rect) {",
  "    if (!rect || !(rect.width > 0) || !(rect.height > 0)) return { elements: [] };",
  "    var target = { x: rect.x, y: rect.y, width: rect.width, height: rect.height };",
  "    var collected = [];",
  "    collectInRoot(document, 0, 0, collected, 0);",
  "    var area = target.width * target.height;",
  "    var hits = [];",
  "    for (var i = 0; i < collected.length; i++) {",
  "      var b = collected[i].box;",
  "      var ix1 = Math.max(b.x, target.x);",
  "      var iy1 = Math.max(b.y, target.y);",
  "      var ix2 = Math.min(b.x + b.width, target.x + target.width);",
  "      var iy2 = Math.min(b.y + b.height, target.y + target.height);",
  "      if (ix2 <= ix1 || iy2 <= iy1) continue;",
  "      var own = b.width * b.height;",
  "      if (((ix2 - ix1) * (iy2 - iy1)) / own < 0.35) continue;",
  "      if (own > area * 4) continue;",
  "      var el = collected[i].el;",
  "      var cs = null;",
  "      try { cs = (el.ownerDocument && el.ownerDocument.defaultView ? el.ownerDocument.defaultView : window).getComputedStyle(el); } catch (e) { cs = null; }",
  "      if (cs && (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0)) continue;",
  "      hits.push({ el: el, own: own });",
  "    }",
  "    hits.sort(function (a, b) {",
  "      var aSelf = a.own <= area * 1.5 ? 0 : 1;",
  "      var bSelf = b.own <= area * 1.5 ? 0 : 1;",
  "      if (aSelf !== bSelf) return aSelf - bSelf;",
  "      return b.own - a.own;",
  "    });",
  "    var seen = {};",
  "    var out = [];",
  "    for (var j = 0; j < hits.length && out.length < 12; j++) {",
  "      if (hits[j].el.tagName === 'HTML' || hits[j].el.tagName === 'BODY') continue;",
  "      var t = describeElement(hits[j].el);",
  "      if (!t.selector || seen[t.selector]) continue;",
  "      seen[t.selector] = 1;",
  "      out.push(t);",
  "    }",
  "    return { elements: out };",
  "  }",
  "  function scrollBy(dx, dy) {",
  "    try { window.scrollBy({ left: Number(dx) || 0, top: Number(dy) || 0, behavior: 'instant' }); } catch (e) { window.scrollBy(Number(dx) || 0, Number(dy) || 0); }",
  "    return { scrollX: window.scrollX || 0, scrollY: window.scrollY || 0 };",
  "  }",
  "  function nearestBlock(el) {",
  "    var cur = el && el.nodeType === 1 ? el : el && el.parentElement ? el.parentElement : null;",
  "    var guard = 0;",
  "    while (cur && guard++ < 12) {",
  "      if (SEMANTIC[cur.tagName] || /^(P|DIV|SECTION|ARTICLE|MAIN|LI|TD|TH|BLOCKQUOTE|PRE|H[1-6]|UL|OL|TABLE|FIGURE|FIGCAPTION)$/.test(cur.tagName)) return cur;",
  "      cur = cur.parentElement;",
  "    }",
  "    return cur || document.body;",
  "  }",
  "  function selectionInfo(win, doc, dx, dy) {",
  "    var sel = null;",
  "    try { sel = win.getSelection ? win.getSelection() : null; } catch (e) { return null; }",
  "    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;",
  "    var range;",
  "    try { range = sel.getRangeAt(0); } catch (e) { return null; }",
  "    var text = '';",
  "    try { text = String(sel.toString() || ''); } catch (e) { text = ''; }",
  "    if (!text || !text.trim()) return null;",
  "    var tooLong = text.length > 4000;",
  "    if (tooLong) text = text.slice(0, 4000);",
  "    var container = nearestBlock(range.commonAncestorContainer);",
  "    var containerSelector = container ? scopeOf(container) : '';",
  "    var full = '';",
  "    try { full = (container && (container.innerText || container.textContent)) || ''; } catch (e) { full = ''; }",
  "    full = String(full);",
  "    var idx = full.indexOf(text.length > 80 ? text.slice(0, 80) : text);",
  "    var prefix = '';",
  "    var suffix = '';",
  "    if (idx >= 0) { prefix = full.slice(Math.max(0, idx - 120), idx); suffix = full.slice(idx + text.length, idx + text.length + 120); }",
  "    var rects = [];",
  "    try {",
  "      var list = range.getClientRects();",
  "      for (var i = 0; i < list.length && rects.length < 40; i++) {",
  "        var rr = list[i];",
  "        if (rr.width < 1 || rr.height < 1) continue;",
  "        rects.push({ x: r2(rr.left + (dx || 0)), y: r2(rr.top + (dy || 0)), width: r2(rr.width), height: r2(rr.height) });",
  "      }",
  "    } catch (e) {}",
  "    return { selectedText: text, prefix: prefix, suffix: suffix, containerSelector: containerSelector, rects: rects, tooLong: tooLong };",
  "  }",
  "  function getSelection() {",
  "    var info = selectionInfo(window, document, 0, 0);",
  "    if (info) return info;",
  "    var frames = [];",
  "    try { frames = document.querySelectorAll('iframe'); } catch (e) {}",
  "    for (var i = 0; i < frames.length; i++) {",
  "      try {",
  "        var idoc = frames[i].contentDocument;",
  "        if (!idoc || !idoc.defaultView) continue;",
  "        var r = rectOf(frames[i]);",
  "        var nested = selectionInfo(idoc.defaultView, idoc, r.x, r.y);",
  "        if (nested) return nested;",
  "      } catch (e) {}",
  "    }",
  "    return null;",
  "  }",
  "  function caretAt(doc, x, y, depth) {",
  "    if (!doc || depth > 6) return null;",
  "    var el = null;",
  "    try { el = doc.elementFromPoint(x, y); } catch (e) { return null; }",
  "    if (el && (el.tagName === 'IFRAME' || el.tagName === 'FRAME')) {",
  "      try {",
  "        var idoc = el.contentDocument;",
  "        if (idoc) {",
  "          var r = rectOf(el);",
  "          var inner = caretAt(idoc, x - r.x, y - r.y, depth + 1);",
  "          if (inner) return inner;",
  "        }",
  "      } catch (e) {}",
  "      return null;",
  "    }",
  "    if (el && el.shadowRoot) {",
  "      try {",
  "        if (el.shadowRoot.caretPositionFromPoint) { var sp = el.shadowRoot.caretPositionFromPoint(x, y); if (sp) return { win: doc.defaultView, doc: doc, node: sp.offsetNode, offset: sp.offset }; }",
  "      } catch (e) {}",
  "    }",
  "    try {",
  "      if (doc.caretPositionFromPoint) { var p = doc.caretPositionFromPoint(x, y); if (p) return { win: doc.defaultView, doc: doc, node: p.offsetNode, offset: p.offset }; }",
  "      if (doc.caretRangeFromPoint) { var cr = doc.caretRangeFromPoint(x, y); if (cr) return { win: doc.defaultView, doc: doc, node: cr.startContainer, offset: cr.startOffset }; }",
  "    } catch (e) {}",
  "    return null;",
  "  }",
  "  function selectTextBetweenPoints(start, end) {",
  "    if (!start || !end) return null;",
  "    var a = caretAt(document, Number(start.x), Number(start.y), 0);",
  "    var b = caretAt(document, Number(end.x), Number(end.y), 0);",
  "    if (!a || !b) return null;",
  "    try {",
  "      var range = a.doc.createRange();",
  "      var ok = false;",
  "      try { range.setStart(a.node, a.offset); range.setEnd(b.node, b.offset); ok = true; } catch (e) { ok = false; }",
  "      if (!ok || range.collapsed) {",
  "        try { range = a.doc.createRange(); range.setStart(b.node, b.offset); range.setEnd(a.node, a.offset); } catch (e2) { return null; }",
  "      }",
  "      var sel = a.win.getSelection();",
  "      if (!sel) return null;",
  "      sel.removeAllRanges();",
  "      sel.addRange(range);",
  "    } catch (e) { return null; }",
  "    return getSelection();",
  "  }",
  "  function findProvenance(el, props) {",
  "    var out = {};",
  "    try {",
  "      var sheets = document.styleSheets || [];",
  "      for (var s = 0; s < sheets.length; s++) {",
  "        var sheet = sheets[s];",
  "        var rules = null;",
  "        try { rules = sheet.cssRules; } catch (e) { rules = null; }",
  "        if (!rules) continue;",
  "        for (var r = 0; r < rules.length; r++) {",
  "          var rule = rules[r];",
  "          if (!rule || !rule.selectorText || !rule.style) continue;",
  "          var matched = false;",
  "          try { matched = el.matches(rule.selectorText); } catch (e) { matched = false; }",
  "          if (!matched) continue;",
  "          for (var pp = 0; pp < props.length; pp++) {",
  "            var prop = props[pp];",
  "            if (prop === 'text' || out[prop] !== undefined) continue;",
  "            var val = rule.style.getPropertyValue(prop);",
  "            if (val) out[prop] = { selectorText: String(rule.selectorText).slice(0, 600), sourceUrl: sheet.href ? String(sheet.href).slice(0, 2048) : '' };",
  "          }",
  "        }",
  "      }",
  "    } catch (e) {}",
  "    return out;",
  "  }",
  "  function getComputedStyles(selector, props) {",
  "    var el = queryOne(selector, document);",
  "    if (!el) return { found: false };",
  "    var list = Array.isArray(props) ? props : [];",
  "    var styles = {};",
  "    var cs = window.getComputedStyle(el);",
  "    for (var i = 0; i < list.length; i++) {",
  "      var prop = String(list[i]);",
  "      if (prop === 'text') continue;",
  "      var value = cs.getPropertyValue(prop);",
  "      styles[prop] = value == null ? '' : String(value);",
  "    }",
  "    var text = '';",
  "    try { text = String(el.textContent || ''); } catch (e) {}",
  "    return { found: true, styles: styles, text: text, tag: tagOf(el), provenance: findProvenance(el, list) };",
  "  }",
  "  function captureChildren(el) {",
  "    var frag = document.createDocumentFragment();",
  "    while (el.firstChild) frag.appendChild(el.firstChild);",
  "    return frag;",
  "  }",
  "  function restoreCss(el, prop, orig) {",
  "    try {",
  "      if (!orig || (!orig.value && !orig.priority)) el.style.removeProperty(prop);",
  "      else el.style.setProperty(prop, orig.value, orig.priority || '');",
  "    } catch (e) {}",
  "  }",
  "  function applyDesired(el, desired, pv) {",
  "    var prop;",
  "    for (prop in pv.origCss) {",
  "      if (!pv.appliedCss[prop] || !Object.prototype.hasOwnProperty.call(desired, prop)) { restoreCss(el, prop, pv.origCss[prop]); delete pv.appliedCss[prop]; }",
  "    }",
  "    for (prop in desired) {",
  "      if (prop === 'text') continue;",
  "      if (!/^[a-z-]+$/.test(prop) || prop === 'cssText') continue;",
  "      var value = desired[prop];",
  "      if (typeof value !== 'string') continue;",
  "      if (!Object.prototype.hasOwnProperty.call(pv.origCss, prop)) pv.origCss[prop] = { value: el.style.getPropertyValue(prop), priority: el.style.getPropertyPriority(prop) };",
  "      try { if (value === '') el.style.removeProperty(prop); else el.style.setProperty(prop, value); } catch (e) {}",
  "      pv.appliedCss[prop] = 1;",
  "    }",
  "    if (typeof desired.text === 'string') {",
  "      if (!pv.textCaptured) { pv.children = captureChildren(el); pv.textCaptured = true; }",
  "      try { el.textContent = desired.text; } catch (e) {}",
  "      pv.appliedText = true;",
  "    } else if (pv.appliedText) {",
  "      try { el.textContent = ''; if (pv.children) el.appendChild(pv.children); } catch (e) {}",
  "      pv.children = null; pv.textCaptured = false; pv.appliedText = false;",
  "    }",
  "  }",
  "  function restorePreviewTarget(pv) {",
  "    if (!pv) return;",
  "    for (var prop in pv.origCss) restoreCss(pv.el, prop, pv.origCss[prop]);",
  "    if (pv.appliedText) { try { pv.el.textContent = ''; if (pv.children) pv.el.appendChild(pv.children); } catch (e) {} }",
  "  }",
  "  function ensurePreview(el) {",
  "    if (state.preview && state.preview.el === el) return state.preview;",
  "    if (state.preview) restorePreviewTarget(state.preview);",
  "    state.preview = { el: el, origCss: {}, appliedCss: {}, textCaptured: false, appliedText: false, children: null };",
  "    state.history = []; state.historyIndex = -1;",
  "    return state.preview;",
  "  }",
  "  function applyPreview(selector, changes) {",
  "    var el = queryOne(selector, document);",
  "    if (!el) return { ok: false, error: 'detached' };",
  "    var pv = ensurePreview(el);",
  "    var desired = {};",
  "    var list = Array.isArray(changes) ? changes : [];",
  "    for (var i = 0; i < list.length; i++) {",
  "      if (!list[i] || typeof list[i].property !== 'string') continue;",
  "      if (typeof list[i].value !== 'string') continue;",
  "      desired[list[i].property] = list[i].value;",
  "    }",
  "    applyDesired(el, desired, pv);",
  "    var key = JSON.stringify(list);",
  "    if (state.history[state.historyIndex] !== key) {",
  "      state.history = state.history.slice(0, state.historyIndex + 1);",
  "      state.history.push(key);",
  "      if (state.history.length > 200) state.history.shift();",
  "      state.historyIndex = state.history.length - 1;",
  "    }",
  "    return { ok: true, applied: Object.keys(desired) };",
  "  }",
  "  function replayHistory() {",
  "    if (!state.preview) return { ok: true, preview: null };",
  "    var key = state.history[state.historyIndex];",
  "    var list = [];",
  "    try { list = JSON.parse(key || '[]'); } catch (e) { list = []; }",
  "    var desired = {};",
  "    for (var i = 0; i < list.length; i++) if (list[i] && typeof list[i].property === 'string' && typeof list[i].value === 'string') desired[list[i].property] = list[i].value;",
  "    applyDesired(state.preview.el, desired, state.preview);",
  "    return { ok: true, applied: Object.keys(desired), index: state.historyIndex };",
  "  }",
  "  function undoPreview() { if (state.historyIndex > 0) { state.historyIndex--; replayHistory(); } return { ok: true, index: state.historyIndex }; }",
  "  function redoPreview() { if (state.historyIndex < state.history.length - 1) { state.historyIndex++; replayHistory(); } return { ok: true, index: state.historyIndex }; }",
  "  function resetPreview() { if (state.preview) applyDesired(state.preview.el, {}, state.preview); return { ok: true }; }",
  "  function clearPreview() {",
  "    if (state.preview) restorePreviewTarget(state.preview);",
  "    state.preview = null; state.history = []; state.historyIndex = -1;",
  "    return { ok: true };",
  "  }",
  "  function getPreviewState() {",
  "    if (!state.preview) return { active: false, applied: [] };",
  "    var applied = Object.keys(state.preview.appliedCss);",
  "    if (state.preview.appliedText) applied.push('text');",
  "    return { active: true, applied: applied };",
  "  }",
  "  var SITE_GLOBAL = '__dshPinpointSiteExtension';",
  "  var MAX_SITE_DECL = 65536;",
  "  function validSiteDeclaration(decl) {",
  "    if (!decl || typeof decl !== 'object' || Array.isArray(decl)) return false;",
  "    if (decl.version !== 1 || typeof decl.id !== 'string' || !decl.id || decl.id.length > 100) return false;",
  "    if (decl.prompt !== undefined && (typeof decl.prompt !== 'string' || decl.prompt.length > 4000)) return false;",
  "    if (decl.objects !== undefined) { if (!Array.isArray(decl.objects) || decl.objects.length > 100) return false; }",
  "    if (decl.modes !== undefined) { if (!Array.isArray(decl.modes) || decl.modes.length > 20) return false; }",
  "    return true;",
  "  }",
  "  function installSiteBridge() {",
  "    if (window[SITE_GLOBAL]) return true;",
  "    var bridge = Object.freeze({",
  "      version: 1,",
  "      register: function (decl) {",
  "        try {",
  "          if (!validSiteDeclaration(decl)) return null;",
  "          var json = JSON.stringify(decl);",
  "          if (!json || json.length > MAX_SITE_DECL) return null;",
  "          state.siteDecl = JSON.parse(json);",
  "          try { window.dispatchEvent(new CustomEvent('dsh-pinpoint:site-ready', { detail: { id: state.siteDecl.id } })); } catch (e) {}",
  "          return JSON.parse(json);",
  "        } catch (e) { return null; }",
  "      },",
  "      getDeclaration: function () { return state.siteDecl ? JSON.parse(JSON.stringify(state.siteDecl)) : null; }",
  "    });",
  "    try { Object.defineProperty(window, SITE_GLOBAL, { value: bridge, configurable: true, enumerable: false, writable: false }); } catch (e) { return false; }",
  "    try { window.dispatchEvent(new CustomEvent('dsh-pinpoint:site-ready', { detail: { id: null } })); } catch (e) {}",
  "    return true;",
  "  }",
  "  function removeSiteBridge() {",
  "    try { delete window[SITE_GLOBAL]; } catch (e) { try { window[SITE_GLOBAL] = undefined; } catch (e2) {} }",
  "    state.siteDecl = null;",
  "    return true;",
  "  }",
  "  function getSiteDeclaration() { return state.siteDecl ? JSON.parse(JSON.stringify(state.siteDecl)) : null; }",
  "  function setPickingActive(active) { state.picking = !!active; return { picking: state.picking }; }",
  "  function reveal(selector) {",
  "    var el = queryOne(selector, document);",
  "    if (!el) return { found: false };",
  "    try { el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) {} }",
  "    return { found: true, target: describeElement(el) };",
  "  }",
  "  function getVersion() { return VERSION; }",
  "  function teardown() {",
  "    try { if (state.viewCleanup && state.viewCleanup.length) { for (var ci = 0; ci < state.viewCleanup.length; ci++) { try { state.viewCleanup[ci](); } catch (e2) {} } state.viewCleanup = []; } } catch (e) {}",
  "    try { if (state.viewObserver && state.viewObserver.disconnect) state.viewObserver.disconnect(); } catch (e) {}",
  "    try { if (viewTimer) clearTimeout(viewTimer); if (geomTimer) clearTimeout(geomTimer); } catch (e) {}",
  "    try { clearPreview(); } catch (e) {}",
  "    try { removeSiteBridge(); } catch (e) {}",
  "    try { delete window[G]; } catch (e) {}",
  "    return true;",
  "  }",
  "  installViewWatch();",
  "  var api = {",
  "    version: VERSION,",
  "    getVersion: getVersion,",
  "    getPageInfo: getPageInfo,",
  "    hitTest: hitTest,",
  "    hitTestMode: hitTestMode,",
  "    describe: function (selector, hintRect, visibleOnly) {",
  "      var ctx = resolveSelector(selector, document);",
  "      if (!ctx) return { found: false, detached: true };",
  "      var list = [];",
  "      try { list = Array.prototype.slice.call(ctx.root.querySelectorAll(ctx.local)); } catch (e) { list = []; }",
  "      if (visibleOnly) list = list.filter(isVisibleTarget);",
  "      var el = chooseBest(list, hintRect);",
  "      if (!el) return { found: false, detached: true };",
  "      return { found: true, detached: false, target: describeElement(el), matches: list.length, visible: isVisibleTarget(el) };",
  "    },",
  "    elementsInRect: elementsInRect,",
  "    scrollBy: scrollBy,",
  "    getSelection: getSelection,",
  "    textRects: textRects,",
  "    selectTextBetweenPoints: selectTextBetweenPoints,",
  "    getComputedStyles: getComputedStyles,",
  "    reveal: reveal,",
  "    applyPreview: applyPreview,",
  "    undoPreview: undoPreview,",
  "    redoPreview: redoPreview,",
  "    resetPreview: resetPreview,",
  "    clearPreview: clearPreview,",
  "    getPreviewState: getPreviewState,",
  "    installSiteBridge: installSiteBridge,",
  "    removeSiteBridge: removeSiteBridge,",
  "    getSiteDeclaration: getSiteDeclaration,",
  "    setPickingActive: setPickingActive,",
  "    getDocumentId: function () { return state.documentId; },",
  "    teardown: teardown",
  "  };",
  "  try { Object.defineProperty(window, G, { value: api, configurable: true, enumerable: false, writable: false }); } catch (e) { window[G] = api; }",
  "  return true;",
  "})()"
].join("\n");

// src/client/artifacts/dom.ts
var PREVIEW_SELECTORS = {
  session: "[data-sidebar-right-session]",
  tabBody: "[data-sidebar-right-tab]",
  tabState: "[data-textpreview-state]",
  tabUrl: "[data-textpreview-url]",
  tabPath: "[data-textpreview-path]",
  body: "[data-textpreview-body]",
  failed: "[data-textpreview-failed]",
  plain: "[data-textpreview-plain]",
  htmlFrame: "iframe[data-html-preview]",
  pdfHost: "[data-pdf-preview]",
  pdfPage: ".page",
  pdfTextLayer: ".textLayer",
  excelHost: "[data-excel-preview]",
  excelNameBox: ".fortune-name-box",
  excelActiveSheet: ".luckysheet-sheets-item-active",
  imageHost: "[data-image-preview]",
  image: "[data-image-preview] img"
};
function fileExtensionOf(path) {
  if (!path) return "";
  const clean = path.split(/[?#]/)[0] ?? "";
  const idx = clean.lastIndexOf(".");
  return idx >= 0 ? clean.slice(idx + 1).toLowerCase() : "";
}
function parseFilePathFromAddress(address) {
  if (!address || typeof address !== "string") return void 0;
  const clean = address.split(/[?#]/)[0] ?? "";
  const sessionPrefix = "dsh-resource://file/session/";
  const absolutePrefix = "dsh-resource://file/absolute/";
  let encoded;
  if (clean.startsWith(sessionPrefix)) {
    const rest = clean.slice(sessionPrefix.length);
    const slash = rest.indexOf("/");
    if (slash <= 0) return void 0;
    encoded = rest.slice(slash + 1);
  } else if (clean.startsWith(absolutePrefix)) {
    encoded = clean.slice(absolutePrefix.length);
  } else {
    return void 0;
  }
  if (!encoded) return void 0;
  try {
    return decodeURIComponent(encoded);
  } catch {
    return encoded;
  }
}
function basenameOf(path) {
  if (!path) return "";
  const clean = path.replace(/\\/g, "/");
  const idx = clean.lastIndexOf("/");
  return idx >= 0 ? clean.slice(idx + 1) : clean;
}
function visible(el, min = 12) {
  if (!el.isConnected) return false;
  const r = el.getBoundingClientRect();
  if (r.width < min || r.height < min) return false;
  let cur = el;
  let guard = 0;
  while (cur && guard++ < 40) {
    if (cur instanceof HTMLElement && cur.hidden) return false;
    if (cur.getAttribute("aria-hidden") === "true" || cur.hasAttribute("inert")) return false;
    const cs = getComputedStyle(cur);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || Number(cs.opacity) === 0) return false;
    cur = cur.parentElement;
  }
  return true;
}
function findVisibleSessionPanel(sessionId) {
  let panels = [];
  try {
    panels = Array.from(document.querySelectorAll(PREVIEW_SELECTORS.session));
  } catch {
    return null;
  }
  const matching = panels.filter((el) => !sessionId || el.getAttribute("data-sidebar-right-session") === sessionId);
  for (const el of matching) {
    if (el.hidden || el.getAttribute("aria-hidden") === "true" || el.hasAttribute("inert")) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 80 || r.height < 80) continue;
    return el;
  }
  return null;
}
function classifyPreview(container) {
  const htmlFrame = container.querySelector(PREVIEW_SELECTORS.htmlFrame);
  if (htmlFrame && visible(htmlFrame, 20)) {
    return { info: { kind: "html", container, previewEl: htmlFrame, html: inspectHtmlFrame(htmlFrame) } };
  }
  const failedEl = container.querySelector(PREVIEW_SELECTORS.failed);
  const stateEl = container.querySelector(PREVIEW_SELECTORS.tabState);
  const failedState = failedEl !== null && failedEl.getAttribute("data-textpreview-failed") !== null;
  if (failedState) return { unsupported: "artifacts.officeFailed" };
  const pdfHost = container.querySelector(PREVIEW_SELECTORS.pdfHost);
  if (pdfHost && visible(pdfHost, 20)) {
    return { info: { kind: "pdf", container, previewEl: pdfHost } };
  }
  const excelHost = container.querySelector(PREVIEW_SELECTORS.excelHost);
  if (excelHost && visible(excelHost, 20)) {
    return { info: { kind: "excel", container, previewEl: excelHost } };
  }
  const imageHost = container.querySelector(PREVIEW_SELECTORS.imageHost);
  if (imageHost && visible(imageHost, 20)) {
    const img = imageHost.querySelector("img");
    return { info: { kind: "image", container, previewEl: img ?? imageHost } };
  }
  if (stateEl && stateEl.getAttribute("data-textpreview-state") === "loading") return { unsupported: "artifacts.previewLoading" };
  if (container.querySelector(PREVIEW_SELECTORS.plain)) return { unsupported: "artifacts.unsupported" };
  if (failedState) return { unsupported: "artifacts.unsupported" };
  return {};
}
function inspectHtmlFrame(iframe) {
  const sandbox = iframe.getAttribute("sandbox");
  const allowsScripts = sandbox === null || /allow-scripts/.test(sandbox);
  let accessible = false;
  try {
    const doc = iframe.contentDocument;
    if (doc && doc.documentElement) accessible = true;
  } catch {
    accessible = false;
  }
  if (!allowsScripts) return { iframe, mode: "static" };
  if (accessible) return { iframe, mode: "interactive" };
  let src = "";
  try {
    src = iframe.getAttribute("src") || iframe.src || "";
  } catch {
    src = "";
  }
  if (/^blob:/i.test(src)) return { iframe, mode: "interactive" };
  return { iframe, mode: "opaque" };
}
function readPathLabel(container) {
  const el = container.querySelector(PREVIEW_SELECTORS.tabPath);
  if (!el) return void 0;
  const title = el.getAttribute("title");
  const text = (title || el.textContent || "").trim();
  return text || void 0;
}
function readExcelSheetName(container) {
  const el = container.querySelector(PREVIEW_SELECTORS.excelActiveSheet);
  if (!el) return void 0;
  const raw = (el.textContent || "").trim().split(/\n/)[0]?.trim();
  return raw || void 0;
}
function kindFromPath(path, fallback) {
  const ext = fileExtensionOf(path);
  if (ext === "docx" || ext === "pptx") return "office";
  if (ext === "pdf") return "pdf";
  if (ext === "xlsx" || ext === "xls" || ext === "csv") return "excel";
  if (ext === "html" || ext === "htm") return "html";
  if (["png", "jpg", "jpeg", "gif", "webp", "bmp", "ico", "svg"].includes(ext)) return "image";
  return fallback;
}
function discoverArtifact(sidebarRight, sessionId) {
  let mounted;
  try {
    mounted = sidebarRight?.mounted?.getSnapshot?.();
  } catch {
    mounted = void 0;
  }
  if (mounted !== void 0 && sessionId && mounted !== sessionId) return { info: null };
  const panel = findVisibleSessionPanel(sessionId ?? mounted ?? null);
  if (!panel) return { info: null };
  let tab;
  try {
    tab = sidebarRight?.active?.();
  } catch {
    tab = void 0;
  }
  let bodies = [];
  if (tab) {
    try {
      bodies = Array.from(panel.querySelectorAll(PREVIEW_SELECTORS.tabBody)).filter((el) => el.tagName === "DIV" && el.getAttribute("data-sidebar-right-tab") === tab.id);
    } catch {
      bodies = [];
    }
    if (bodies.length === 0) return { info: null };
  } else {
    try {
      bodies = Array.from(panel.querySelectorAll(PREVIEW_SELECTORS.tabBody)).filter((el) => el.tagName === "DIV");
    } catch {
      bodies = [];
    }
    if (bodies.length > 1) {
      const focused = bodies.filter((el) => Boolean(el.closest("[data-dockkit-pane-active], [data-dockkit-float-active]")));
      if (focused.length > 0) bodies = focused;
    }
  }
  bodies = bodies.filter((el) => visible(el, 40));
  for (const container of bodies) {
    const stateRoot = container.querySelector(PREVIEW_SELECTORS.tabState);
    const classified = classifyPreview(container);
    if (!classified.info && !classified.unsupported) continue;
    const urlAttr = stateRoot?.getAttribute("data-textpreview-url") ?? container.getAttribute("data-textpreview-url") ?? void 0;
    const activeTabId = container.getAttribute("data-sidebar-right-tab") ?? tab?.id;
    const activeTab = tab && activeTabId === tab.id ? tab : void 0;
    const resourceAddress = (urlAttr && urlAttr.startsWith("dsh-resource://") ? urlAttr : void 0) ?? activeTab?.contentId ?? void 0;
    const pathLabel = readPathLabel(container);
    const filePath = parseFilePathFromAddress(resourceAddress) ?? (pathLabel && (pathLabel.includes("/") || pathLabel.includes("\\")) ? pathLabel : void 0);
    const title = activeTab?.title || basenameOf(filePath) || pathLabel || resourceAddress || "preview";
    if (classified.unsupported) {
      const previewEl = container.querySelector(PREVIEW_SELECTORS.body) ?? container;
      const unsupported = { reasonKey: classified.unsupported, rect: rectOfElement(previewEl), title };
      return { info: null, unsupported };
    }
    const base2 = classified.info;
    const extDerived = kindFromPath(filePath ?? pathLabel ?? resourceAddress, base2.kind);
    const kind = base2.kind === "pdf" && extDerived === "office" ? "office" : base2.kind;
    const info = {
      kind,
      container,
      previewEl: base2.previewEl,
      html: base2.html,
      title
    };
    if (filePath) info.filePath = filePath;
    if (resourceAddress) info.resourceAddress = resourceAddress;
    if (activeTabId) info.tabId = activeTabId;
    if (kind === "html") info.mimeType = "text/html";
    if (kind === "excel") {
      const sheetName = readExcelSheetName(container);
      if (sheetName) info.sheetName = sheetName;
    }
    return { info };
  }
  return { info: null };
}
function rectOfElement(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}
function visibleRectOf(el, viewport) {
  let rect = intersectRect(rectOfElement(el), viewport);
  let cur = el.parentElement;
  while (rect && cur && cur !== document.documentElement && cur !== document.body) {
    const style = getComputedStyle(cur);
    const clipX = /(auto|scroll|hidden|clip)/.test(style.overflowX || style.overflow);
    const clipY = /(auto|scroll|hidden|clip)/.test(style.overflowY || style.overflow);
    if (clipX || clipY) {
      const box = cur.getBoundingClientRect();
      rect = intersectRect(rect, {
        x: box.left + cur.clientLeft,
        y: box.top + cur.clientTop,
        width: cur.clientWidth,
        height: cur.clientHeight
      });
    }
    cur = cur.parentElement;
  }
  return rect;
}
function getArtifactRect(info) {
  if (info.kind === "image") {
    const img = info.container.querySelector(PREVIEW_SELECTORS.image);
    if (img && visible(img, 8)) return rectOfElement(img);
  }
  if (info.kind === "pdf" || info.kind === "office") {
    const host = info.container.querySelector(PREVIEW_SELECTORS.pdfHost);
    if (host && visible(host, 20)) return rectOfElement(host);
  }
  if (info.kind === "excel") {
    const host = info.container.querySelector(PREVIEW_SELECTORS.excelHost);
    if (host && visible(host, 20)) return rectOfElement(host);
  }
  return rectOfElement(info.previewEl);
}
function getImageGeometry(info) {
  const img = info.container.querySelector(PREVIEW_SELECTORS.image);
  if (!img || !img.isConnected) return null;
  const box = rectOfElement(img);
  const naturalWidth = img.naturalWidth || Number(img.getAttribute("width")) || 0;
  const naturalHeight = img.naturalHeight || Number(img.getAttribute("height")) || 0;
  if (!(naturalWidth > 0) || !(naturalHeight > 0) || box.width < 1 || box.height < 1) return null;
  let contentBox = box;
  try {
    const cs = getComputedStyle(img);
    const pos = parseObjectPosition(cs.objectPosition || "50% 50%", { width: box.width, height: box.height });
    contentBox = imageContentRect(box, naturalWidth, naturalHeight, cs.objectFit || "fill", pos.x, pos.y);
  } catch {
  }
  return { img, box, contentBox, naturalWidth, naturalHeight };
}
function pageElements(info) {
  return Array.from(info.container.querySelectorAll(PREVIEW_SELECTORS.pdfPage));
}
function pageNumberFor(info, node) {
  const pages = pageElements(info);
  const el = node.nodeType === 1 ? node : node.parentElement;
  let cur = el;
  while (cur && cur !== info.container) {
    if (cur.classList && cur.classList.contains("page")) {
      const attr = Number(cur.getAttribute("data-page-number") || "0");
      const idx = pages.indexOf(cur);
      return { pageNumber: attr > 0 ? attr : idx + 1, pageCount: pages.length, page: cur };
    }
    cur = cur.parentElement;
  }
  return { pageNumber: 1, pageCount: Math.max(1, pages.length), page: pages[0] ?? null };
}
function normalizeSpace(text) {
  return text.replace(/\s+/g, " ").trim();
}
function readPdfSelection(info) {
  let sel = null;
  try {
    sel = window.getSelection();
  } catch {
    return { ok: false, errorKey: "artifacts.pdfNoText" };
  }
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return { ok: false, errorKey: "artifacts.needSelection" };
  const range = sel.getRangeAt(0);
  const anchorNode = sel.anchorNode;
  const focusNode = sel.focusNode;
  const inside = (node) => Boolean(node && (info.container.contains(node) || info.container === node));
  if (!inside(anchorNode) && !inside(focusNode)) return { ok: false, errorKey: "artifacts.needSelection" };
  const page = pageNumberFor(info, range.commonAncestorContainer);
  if (!page.page) return { ok: false, errorKey: "artifacts.pdfNoText" };
  const text = sel.toString();
  if (!text || !text.trim()) return { ok: false, errorKey: "artifacts.needSelection" };
  if (text.length > 4e3) return { ok: true, data: { selectedText: text.slice(0, 4e3), pageNumber: page.pageNumber, pageCount: page.pageCount, rects: [], tooLong: true } };
  const pageText = normalizeSpace(page.page.textContent || "");
  const normalizedSel = normalizeSpace(text);
  const idx = pageText.indexOf(normalizedSel);
  let prefix;
  let suffix;
  if (idx >= 0) {
    prefix = pageText.slice(Math.max(0, idx - 120), idx);
    suffix = pageText.slice(idx + normalizedSel.length, idx + normalizedSel.length + 120);
  }
  const rects = [];
  try {
    const list = range.getClientRects();
    for (let i = 0; i < list.length && rects.length < 40; i++) {
      const r = list[i];
      if (r.width < 1 || r.height < 1) continue;
      rects.push({ x: Math.round(r.left * 100) / 100, y: Math.round(r.top * 100) / 100, width: Math.round(r.width * 100) / 100, height: Math.round(r.height * 100) / 100 });
    }
  } catch {
  }
  const data = {
    selectedText: text,
    pageNumber: page.pageNumber,
    pageCount: page.pageCount,
    rects
  };
  if (prefix) data.prefix = prefix;
  if (suffix) data.suffix = suffix;
  return { ok: true, data };
}
function readExcelSelection(info) {
  const nameBox = info.container.querySelector(PREVIEW_SELECTORS.excelNameBox);
  const sheetEl = info.container.querySelector(PREVIEW_SELECTORS.excelActiveSheet);
  const rawRange = (nameBox?.textContent || "").trim();
  let rawSheet = (sheetEl?.textContent || "").trim();
  if (!rawRange || !rawSheet) return { ok: false, errorKey: "artifacts.excelNoSelection" };
  rawSheet = rawSheet.split(/\n/)[0].trim();
  if (!rawRange || /[^A-Za-z0-9$: ]/.test(rawRange)) return { ok: false, errorKey: "artifacts.excelNoSelection" };
  try {
    const normalized = normalizeSheetRange(rawSheet, rawRange);
    const parts = splitSheetRange(normalized);
    if (!parts) return { ok: false, errorKey: "artifacts.excelNoSelection" };
    return { ok: true, data: { sheetName: parts.sheetName, range: parts.range, address: normalized } };
  } catch {
    return { ok: false, errorKey: "artifacts.excelNoSelection" };
  }
}
function readExcelSelectionRect(info) {
  try {
    const el = info.container.querySelector(".luckysheet-cell-selected");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    return { x: r.left, y: r.top, width: r.width, height: r.height };
  } catch {
    return null;
  }
}
function readPdfTextRects(info, pageNumber, selectedText) {
  try {
    if (!selectedText) return [];
    const pages = Array.from(info.container.querySelectorAll(".page"));
    const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
    const layer = page?.querySelector(".textLayer");
    if (!layer) return [];
    const walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT);
    const nodes = [];
    const rawStarts = [];
    let raw = "";
    let normalized = "";
    const normPos = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.nodeValue || "";
      if (!value) continue;
      const nodeIndex = nodes.length;
      nodes.push(node);
      rawStarts.push(raw.length);
      raw += value;
      for (let i = 0; i < value.length; i++) {
        const ch = value[i];
        if (/\s/.test(ch)) {
          if (normalized.length > 0 && !normalized.endsWith(" ")) {
            normalized += " ";
            normPos.push({ nodeIndex, offset: i });
          }
        } else {
          normalized += ch;
          normPos.push({ nodeIndex, offset: i });
        }
      }
    }
    if (nodes.length === 0) return [];
    let start = null;
    let end = null;
    const rawIdx = raw.indexOf(selectedText);
    if (rawIdx >= 0) {
      const rawEnd = rawIdx + selectedText.length;
      let si = 0;
      while (si + 1 < nodes.length && rawStarts[si + 1] <= rawIdx) si++;
      let ei = si;
      while (ei + 1 < nodes.length && rawStarts[ei + 1] < rawEnd) ei++;
      start = { nodeIndex: si, offset: rawIdx - rawStarts[si] };
      end = { nodeIndex: ei, offset: Math.max(0, rawEnd - rawStarts[ei]) };
    } else {
      const needle = selectedText.replace(/\s+/g, " ").trim();
      const idx = normalized.indexOf(needle);
      if (!needle || idx < 0) return [];
      const first = normPos[idx];
      const last = normPos[idx + needle.length - 1];
      if (!first || !last) return [];
      start = first;
      end = { nodeIndex: last.nodeIndex, offset: last.offset + 1 };
    }
    const range = document.createRange();
    try {
      range.setStart(nodes[start.nodeIndex], start.offset);
      range.setEnd(nodes[end.nodeIndex], end.offset);
    } catch {
      return [];
    }
    const list = range.getClientRects();
    const rects = [];
    for (let i = 0; i < list.length && rects.length < 40; i++) {
      const r = list[i];
      if (r.width < 1 || r.height < 1) continue;
      rects.push({ x: Math.round(r.left * 100) / 100, y: Math.round(r.top * 100) / 100, width: Math.round(r.width * 100) / 100, height: Math.round(r.height * 100) / 100 });
    }
    return rects;
  } catch {
    return [];
  }
}
function selectedTextInPreview(info) {
  try {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
    const node = sel.anchorNode;
    return Boolean(node && info.container.contains(node));
  } catch {
    return false;
  }
}
function isPreviewElementVisible(info) {
  if (!visible(info.container, 40) || !visible(info.previewEl, 12)) return false;
  const viewport = { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight };
  const clipped = visibleRectOf(info.previewEl, viewport);
  return Boolean(clipped && clipped.width >= 12 && clipped.height >= 12);
}

// src/client/artifacts/html-bridge.ts
var HTML_BRIDGE_FLAG = "__dshPinpointBridge";
var HTML_BOOTSTRAP_WRITE_CALL = "document.open();document.write(html);document.close();";
var HTML_BRIDGE_ALLOWED_METHODS = [
  "getVersion",
  "getPageInfo",
  "hitTest",
  "hitTestMode",
  "describe",
  "elementsInRect",
  "scrollBy",
  "getSelection",
  "textRects",
  "selectTextBetweenPoints",
  "getComputedStyles",
  "reveal",
  "applyPreview",
  "undoPreview",
  "redoPreview",
  "resetPreview",
  "clearPreview",
  "getPreviewState",
  "setPickingActive",
  "installSiteBridge",
  "removeSiteBridge",
  "getSiteDeclaration",
  "getDocumentId"
];
function buildHtmlBridgeScript(token) {
  if (!/^[A-Za-z0-9_-]{16,128}$/.test(token)) return null;
  if (PROBE_SOURCE.includes("<\/script")) return null;
  return [
    ";try{",
    PROBE_SOURCE + ";",
    "(function(){",
    "var T=" + JSON.stringify(token) + ";",
    "var A=" + JSON.stringify(HTML_BRIDGE_ALLOWED_METHODS) + ";",
    'window.addEventListener("message",function(ev){',
    "var d=ev.data;",
    "if(!d||d.__dshPinpointBridge!==1||d.token!==T||ev.source!==window.parent)return;",
    "var id=d.id;",
    "try{",
    'if(A.indexOf(d.method)<0)throw new Error("unsupported-method");',
    "var p=window[" + JSON.stringify(PROBE_GLOBAL) + "];",
    'if(!p||typeof p[d.method]!=="function")throw new Error("probe-missing");',
    "var args=Array.isArray(d.args)?d.args:[];",
    "var value=p[d.method].apply(p,args);",
    "value=value===undefined?null:JSON.parse(JSON.stringify(value));",
    'window.parent.postMessage({__dshPinpointBridge:1,token:T,id:id,result:value},"*");',
    '}catch(e){window.parent.postMessage({__dshPinpointBridge:1,token:T,id:id,error:String(e&&e.message||e)},"*");}',
    "});",
    "})();",
    "}catch(e){}"
  ].join("\n");
}
function injectHtmlProbeBridge(html, token) {
  if (typeof html !== "string" || !html.includes(HTML_BOOTSTRAP_WRITE_CALL)) return null;
  const bridge = buildHtmlBridgeScript(token);
  if (!bridge) return null;
  const index = html.indexOf(HTML_BOOTSTRAP_WRITE_CALL);
  return html.slice(0, index + HTML_BOOTSTRAP_WRITE_CALL.length) + "\n" + bridge + html.slice(index + HTML_BOOTSTRAP_WRITE_CALL.length);
}
function createBridgeToken() {
  const bytes = new Uint8Array(18);
  try {
    if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") crypto.getRandomValues(bytes);
    else throw new Error("no-crypto");
  } catch {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let out = "";
  for (const b of bytes) out += b.toString(36).padStart(2, "0");
  return out.replace(/[^A-Za-z0-9_-]/g, "x").padEnd(24, "0").slice(0, 32);
}

// src/client/artifacts/manager.ts
var ArtifactManager = class {
  constructor(sidebarRight) {
    __publicField(this, "sidebarRight");
    __publicField(this, "handlers", {});
    __publicField(this, "htmlBridges", /* @__PURE__ */ new WeakMap());
    __publicField(this, "bridgeSet", /* @__PURE__ */ new Set());
    __publicField(this, "watchedFrames", /* @__PURE__ */ new Map());
    __publicField(this, "rpcSeq", 0);
    __publicField(this, "messageListenerAttached", false);
    __publicField(this, "disposed", false);
    __publicField(this, "onWindowMessage", (event) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;
      if (data.__dshPinpointFrameEvent === 1) {
        const kind = data.kind === "view" ? "view" : data.kind === "geometry" ? "geometry" : null;
        if (!kind) return;
        for (const iframe of this.watchedFrames.keys()) {
          let win = null;
          try {
            win = iframe.contentWindow;
          } catch {
            continue;
          }
          if (win && win === event.source) {
            this.emitFrameEvent(iframe, kind);
            return;
          }
        }
        return;
      }
      if (data[HTML_BRIDGE_FLAG] !== 1) return;
      for (const entry of [...this.bridgeSet]) {
        let win = null;
        try {
          win = entry.iframe.contentWindow;
        } catch {
          continue;
        }
        if (!win || win !== event.source || data.token !== entry.token) continue;
        const id = typeof data.id === "number" ? data.id : Number(data.id);
        const pending = entry.pending.get(id);
        if (!pending) return;
        entry.pending.delete(id);
        clearTimeout(pending.timer);
        if (typeof data.error === "string" && data.error) pending.reject(new Error(data.error));
        else pending.resolve(data.result);
        return;
      }
    });
    this.sidebarRight = sidebarRight;
  }
  setSidebarRight(sidebarRight) {
    this.sidebarRight = sidebarRight;
  }
  setHandlers(handlers) {
    this.handlers = handlers;
  }
  emitFrameEvent(iframe, kind) {
    if (this.disposed) return;
    try {
      this.handlers.onFrameEvent?.(iframe, kind);
    } catch {
    }
  }
  watchFrame(iframe) {
    this.installMessageListener();
    for (const [frame, off] of [...this.watchedFrames]) {
      if (frame.isConnected) continue;
      off();
      this.watchedFrames.delete(frame);
      const stale = this.htmlBridges.get(frame);
      if (stale) this.retireBridge(stale);
    }
    if (this.watchedFrames.has(iframe)) return;
    const onLoad = () => {
      const entry = this.htmlBridges.get(iframe);
      if (entry?.installing) return;
      if (entry) {
        entry.loaded = false;
        for (const pending of entry.pending.values()) {
          clearTimeout(pending.timer);
          pending.reject(new Error("bridge-reloaded"));
        }
        entry.pending.clear();
      }
      this.emitFrameEvent(iframe, "load");
    };
    try {
      iframe.addEventListener("load", onLoad);
    } catch {
    }
    this.watchedFrames.set(iframe, () => {
      try {
        iframe.removeEventListener("load", onLoad);
      } catch {
      }
    });
  }
  discover(sessionId) {
    const found = discoverArtifact(this.sidebarRight, sessionId);
    if (found.info && !isPreviewElementVisible(found.info)) return { info: null };
    return found;
  }
  rectOf(info) {
    return getArtifactRect(info);
  }
  imageGeometry(info) {
    return getImageGeometry(info);
  }
  readPdf(info) {
    return readPdfSelection(info);
  }
  pdfTextRects(info, pageNumber, selectedText) {
    return readPdfTextRects(info, pageNumber, selectedText);
  }
  readExcel(info) {
    return readExcelSelection(info);
  }
  excelSelectionRect(info) {
    return readExcelSelectionRect(info);
  }
  hasSelection(info) {
    return selectedTextInPreview(info);
  }
  /** The HTML iframe effective mode; re-reads the live sandbox attribute/DOM access. */
  htmlMode(info) {
    const iframe = info.container.querySelector("iframe[data-html-preview]");
    if (!iframe) return "static";
    const inspected = inspectHtmlFrame(iframe);
    info.html = inspected;
    return inspected.mode;
  }
  htmlFrame(info) {
    return info.container.querySelector("iframe[data-html-preview]");
  }
  installMessageListener() {
    if (this.messageListenerAttached || this.disposed || typeof window === "undefined") return;
    window.addEventListener("message", this.onWindowMessage);
    this.messageListenerAttached = true;
  }
  rpcToBridge(entry, method, args, timeoutMs = 6e3) {
    this.installMessageListener();
    let win = null;
    try {
      win = entry.iframe.contentWindow;
    } catch {
      win = null;
    }
    if (!win) return Promise.reject(new Error("no-html-frame"));
    const id = ++this.rpcSeq;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        entry.pending.delete(id);
        reject(new Error("bridge-timeout"));
      }, timeoutMs);
      entry.pending.set(id, {
        resolve: (value) => resolve(value),
        reject,
        timer
      });
      try {
        win.postMessage({ [HTML_BRIDGE_FLAG]: 1, token: entry.token, id, method, args }, "*");
      } catch {
        entry.pending.delete(id);
        clearTimeout(timer);
        reject(new Error("bridge-post-failed"));
      }
    });
  }
  retireBridge(entry) {
    if (!this.bridgeSet.delete(entry)) return;
    entry.loaded = false;
    for (const pending of entry.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(new Error("bridge-disposed"));
    }
    entry.pending.clear();
    if (entry.generatedUrl) {
      try {
        URL.revokeObjectURL(entry.generatedUrl);
      } catch {
      }
    }
    if (this.htmlBridges.get(entry.iframe) === entry) this.htmlBridges.delete(entry.iframe);
  }
  async runBridgeInstall(entry, originalSrc) {
    let html;
    try {
      const response = await fetch(originalSrc, { cache: "no-store", credentials: "omit" });
      if (!response.ok) return false;
      html = await response.text();
    } catch {
      return false;
    }
    if (this.disposed) return false;
    const patched = injectHtmlProbeBridge(html, entry.token);
    if (!patched) return false;
    let patchedSrc;
    try {
      patchedSrc = URL.createObjectURL(new Blob([patched], { type: "text/html" }));
    } catch {
      return false;
    }
    entry.generatedUrl = patchedSrc;
    entry.patchedSrc = patchedSrc;
    const loaded = await new Promise((resolve) => {
      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          entry.iframe.removeEventListener("load", onLoad);
        } catch {
        }
        resolve(ok);
      };
      const onLoad = () => finish(true);
      const timer = setTimeout(() => finish(false), 5e3);
      try {
        entry.iframe.addEventListener("load", onLoad, { once: true });
        entry.iframe.src = patchedSrc;
      } catch {
        finish(false);
      }
    });
    if (!loaded || this.disposed) return false;
    try {
      const version = await this.rpcToBridge(entry, "getVersion", [], 4e3);
      entry.loaded = version === PROBE_VERSION;
      return entry.loaded;
    } catch {
      return false;
    }
  }
  startHtmlBridge(iframe, originalSrc) {
    if (this.disposed) return Promise.resolve(false);
    this.installMessageListener();
    const entry = {
      iframe,
      token: createBridgeToken(),
      originalSrc,
      patchedSrc: "",
      generatedUrl: null,
      loaded: false,
      installing: true,
      ready: Promise.resolve(false),
      pending: /* @__PURE__ */ new Map()
    };
    this.htmlBridges.set(iframe, entry);
    this.bridgeSet.add(entry);
    entry.ready = this.runBridgeInstall(entry, originalSrc).finally(() => {
      entry.installing = false;
    });
    return entry.ready;
  }
  /** Install the probe inside either an accessible HTML frame or a script-enabled opaque blob frame. */
  async ensureHtmlProbe(info, force = false) {
    const iframe = this.htmlFrame(info);
    if (!iframe) return false;
    this.watchFrame(iframe);
    if (inspectHtmlFrame(iframe).mode === "static") return false;
    let win = null;
    let doc = null;
    try {
      doc = iframe.contentDocument;
      win = iframe.contentWindow;
    } catch {
      doc = null;
      win = null;
    }
    if (doc && win && doc.documentElement) {
      try {
        const existing = win[PROBE_GLOBAL];
        if (!force && existing && existing.version === PROBE_VERSION) return true;
      } catch {
      }
      try {
        const script = doc.createElement("script");
        script.textContent = PROBE_SOURCE;
        script.setAttribute("data-pinpoint-probe", "");
        (doc.head ?? doc.documentElement).appendChild(script);
        script.remove();
      } catch {
      }
      try {
        const installed = win[PROBE_GLOBAL];
        return Boolean(installed && installed.version === PROBE_VERSION);
      } catch {
        return false;
      }
    }
    let src = "";
    try {
      src = iframe.getAttribute("src") || iframe.src || "";
    } catch {
      src = "";
    }
    let entry0 = this.htmlBridges.get(iframe);
    if (entry0?.installing) {
      try {
        return await entry0.ready;
      } catch {
        return false;
      }
    }
    if (!/^blob:/i.test(src)) return false;
    let entry = entry0;
    if (entry && (force || src !== entry.originalSrc && src !== entry.patchedSrc)) {
      const original = entry.originalSrc;
      this.retireBridge(entry);
      entry = void 0;
      src = original;
    }
    if (!entry) return await this.startHtmlBridge(iframe, src);
    if (!entry.loaded) {
      const original = entry.originalSrc;
      this.retireBridge(entry);
      return await this.startHtmlBridge(iframe, original);
    }
    if (src === entry.patchedSrc) return true;
    try {
      return await entry.ready;
    } catch {
      return false;
    }
  }
  /** Call a probe method inside an HTML frame (direct same-origin or slow-path postMessage RPC). */
  async execHtml(info, method, ...args) {
    const iframe = this.htmlFrame(info);
    if (!iframe) throw new Error("no-html-frame");
    let win = null;
    try {
      win = iframe.contentWindow;
    } catch {
      win = null;
    }
    try {
      const probe = win?.[PROBE_GLOBAL];
      if (probe && typeof probe[method] === "function") {
        const fn = probe[method];
        const raw = fn.apply(probe, args);
        return JSON.parse(JSON.stringify(raw === void 0 ? null : raw));
      }
    } catch {
    }
    const entry = this.htmlBridges.get(iframe);
    if (entry && entry.loaded) return await this.rpcToBridge(entry, method, args);
    throw new Error("probe-missing");
  }
  async injectHtmlProbeForce(info) {
    return this.ensureHtmlProbe(info);
  }
  /** Best-effort scroll of an element into view inside an HTML preview. */
  async revealHtmlSelector(info, selector) {
    try {
      const result = await this.execHtml(info, "reveal", selector);
      return Boolean(result && result.found);
    } catch {
      return false;
    }
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    if (this.messageListenerAttached && typeof window !== "undefined") {
      try {
        window.removeEventListener("message", this.onWindowMessage);
      } catch {
      }
    }
    this.messageListenerAttached = false;
    for (const off of this.watchedFrames.values()) {
      try {
        off();
      } catch {
      }
    }
    this.watchedFrames.clear();
    for (const entry of [...this.bridgeSet]) this.retireBridge(entry);
    this.bridgeSet.clear();
    this.htmlBridges = /* @__PURE__ */ new WeakMap();
  }
};

// src/client/browser/webview-adapter.ts
var BROWSER_SELECTORS = {
  webview: 'webview[data-sidebar-browser-frame="webview"]',
  webIframe: "iframe[data-sidebar-browser-frame]",
  rightSession: "[data-sidebar-right-session]",
  rightTab: "[data-sidebar-right-tab]",
  composerSession: "[data-composer-session]"
};
function cssEscape(value) {
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") return CSS.escape(value);
  return value.replace(/[^a-zA-Z0-9_-]/g, (c) => "\\" + c);
}
function elementVisible(el, minSize = 24) {
  if (!el || !el.isConnected) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < minSize || rect.height < minSize) return false;
  if (typeof window !== "undefined") {
    if (rect.right <= 0 || rect.bottom <= 0 || rect.left >= window.innerWidth || rect.top >= window.innerHeight) return false;
  }
  let cur = el;
  let guard = 0;
  while (cur && guard++ < 40) {
    if (cur instanceof HTMLElement) {
      if (cur.hidden) return false;
      if (cur.hasAttribute("inert")) return false;
    }
    if (cur.getAttribute("aria-hidden") === "true") return false;
    const style = getComputedStyle(cur);
    if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse") return false;
    if (Number(style.opacity) === 0) return false;
    cur = cur.parentElement;
  }
  return true;
}
function isWebviewSupported(doc = document) {
  try {
    if (doc.querySelector(BROWSER_SELECTORS.webview)) return true;
    const probe = doc.createElement("webview");
    if (typeof probe.executeJavaScript === "function") return true;
  } catch {
  }
  try {
    return typeof customElements !== "undefined" && Boolean(customElements.get("webview"));
  } catch {
    return false;
  }
}
function hasLoadedPage(el) {
  let url = "";
  try {
    url = typeof el.getURL === "function" ? String(el.getURL() || "") : "";
  } catch {
    url = "";
  }
  if (!url) {
    try {
      url = String(el.getAttribute("src") || "");
    } catch {
      url = "";
    }
  }
  return Boolean(url) && url !== "about:blank" && !url.startsWith("about:blank#") && !url.startsWith("chrome://") && !url.startsWith("devtools://");
}
function discoverWebview(sessionId, doc = document) {
  let candidates = [];
  try {
    candidates = Array.from(doc.querySelectorAll(BROWSER_SELECTORS.webview));
  } catch {
    return null;
  }
  if (candidates.length === 0) return null;
  let scoped = candidates;
  if (sessionId) {
    const inSession = candidates.filter((el) => Boolean(el.closest(BROWSER_SELECTORS.rightSession + '[data-sidebar-right-session="' + cssEscape(sessionId) + '"]')));
    if (inSession.length > 0) scoped = inSession;
  }
  let best = null;
  let bestArea = 0;
  for (const el of scoped) {
    if (!el.isConnected || !elementVisible(el, 80)) continue;
    if (!hasLoadedPage(el)) continue;
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area > bestArea) {
      best = el;
      bestArea = area;
    }
  }
  return best;
}
function discoverWebIframe(doc = document) {
  try {
    const list = Array.from(doc.querySelectorAll(BROWSER_SELECTORS.webIframe));
    return list.find((el) => elementVisible(el, 80)) ?? null;
  } catch {
    return null;
  }
}
function webviewRect(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}
function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(label + " timed out"));
    }, ms);
    promise.then(
      (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}
var BrowserWebview = class {
  constructor(handlers) {
    __publicField(this, "el", null);
    __publicField(this, "handlers");
    __publicField(this, "cleanup", []);
    __publicField(this, "resizeObserver", null);
    __publicField(this, "probeReady", false);
    __publicField(this, "injecting", null);
    __publicField(this, "lastUrl", "");
    __publicField(this, "lastDocumentId", "");
    this.handlers = handlers;
  }
  get connected() {
    return Boolean(this.el && this.el.isConnected);
  }
  attach(el) {
    if (this.el === el) return;
    this.detach();
    this.el = el;
    this.probeReady = false;
    const on = (name, fn) => {
      el.addEventListener(name, fn);
      this.cleanup.push(() => {
        try {
          el.removeEventListener(name, fn);
        } catch {
        }
      });
    };
    on("dom-ready", () => {
      this.probeReady = false;
      this.lastDocumentId = "";
      this.handlers.onReady();
      void this.injectProbe();
    });
    on("did-navigate", () => {
      this.probeReady = false;
      this.lastDocumentId = "";
      this.handlers.onPageChanged();
    });
    on("did-navigate-in-page", (event) => {
      const e = event;
      if (e.isMainFrame === false) return;
      this.probeReady = false;
      this.handlers.onPageChanged();
    });
    on("did-start-loading", () => {
      this.probeReady = false;
    });
    on("did-stop-loading", () => {
      this.handlers.onGeometryChanged();
    });
    on("page-title-updated", () => {
      this.handlers.onGeometryChanged();
    });
    on("destroyed", () => {
      this.handlers.onDetached();
    });
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => {
        this.handlers.onGeometryChanged();
      });
      try {
        this.resizeObserver.observe(el);
      } catch {
      }
    }
  }
  detach() {
    for (const off of this.cleanup.splice(0)) {
      try {
        off();
      } catch {
      }
    }
    try {
      this.resizeObserver?.disconnect();
    } catch {
    }
    this.resizeObserver = null;
    this.el = null;
    this.probeReady = false;
    this.injecting = null;
  }
  get url() {
    try {
      return this.el && typeof this.el.getURL === "function" ? String(this.el.getURL() || "") : "";
    } catch {
      return "";
    }
  }
  async run(code) {
    const el = this.el;
    if (!el || !el.isConnected || typeof el.executeJavaScript !== "function") throw new Error("no-execute-javascript");
    return withTimeout(el.executeJavaScript(code, true), 8e3, "executeJavaScript");
  }
  /** Call one probe method and decode its JSON result. */
  async exec(method, ...args) {
    const serialized = JSON.stringify(args).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    const code = "(function(){try{var p=window[" + JSON.stringify(PROBE_GLOBAL) + "];if(!p)return JSON.stringify({__missing:true});var r=p[" + JSON.stringify(method) + "].apply(p," + serialized + ");return JSON.stringify({v:(r===undefined?null:r)});}catch(e){return JSON.stringify({e:String(e&&e.message||e)});}})()";
    const raw = await this.run(code);
    const text = typeof raw === "string" ? raw : raw === null || raw === void 0 ? "" : JSON.stringify(raw);
    if (!text) throw new Error("empty-probe-result");
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new Error("invalid-probe-result");
    }
    if (parsed.__missing) {
      this.probeReady = false;
      throw new Error("probe-missing");
    }
    if (parsed.e) throw new Error(parsed.e);
    return parsed.v;
  }
  async isReachable() {
    try {
      await this.exec("getVersion");
      this.probeReady = true;
      return true;
    } catch {
      return false;
    }
  }
  async injectProbe() {
    if (this.probeReady && this.el?.isConnected) return true;
    if (this.injecting) return this.injecting;
    this.injecting = (async () => {
      const el = this.el;
      if (!el || !el.isConnected || typeof el.executeJavaScript !== "function") return false;
      try {
        const version = await this.exec("getVersion");
        if (version === PROBE_VERSION) {
          this.probeReady = true;
          return true;
        }
      } catch {
      }
      try {
        const result = await withTimeout(el.executeJavaScript(PROBE_SOURCE, true), 8e3, "injectProbe");
        if (result === false) return false;
        this.probeReady = await this.isReachable();
        return this.probeReady;
      } catch {
        return false;
      }
    })().finally(() => {
      this.injecting = null;
    });
    return this.injecting;
  }
  /** Track document/url changes so the controller can exit mode and refresh pins. */
  async readPageIdentity() {
    try {
      const info = await this.exec("getPageInfo");
      this.lastUrl = String(info.url || "");
      this.lastDocumentId = String(info.documentId || "");
      return { url: this.lastUrl, documentId: this.lastDocumentId };
    } catch {
      return null;
    }
  }
  get identity() {
    return { url: this.lastUrl, documentId: this.lastDocumentId };
  }
  /** Capture a page-relative rect; handles Promise and callback Electron signatures, Image and JPEG fallback. */
  async capture(rect) {
    const el = this.el;
    if (!el || !el.isConnected || typeof el.capturePage !== "function") return null;
    const attempt = async (r) => {
      try {
        const api = el.capturePage;
        let image;
        if (api.length >= 2) {
          image = await new Promise((resolve) => {
            try {
              const ret = r ? api.call(el, r, (img) => resolve(img)) : api.call(el, (img) => resolve(img));
              if (ret && typeof ret.then === "function") ret.then(resolve, () => resolve(null));
            } catch {
              resolve(null);
            }
          });
        } else {
          const ret = r ? api.call(el, r) : api.call(el);
          image = await withTimeout(Promise.resolve(ret), 6e3, "capturePage");
        }
        const dataUrl = nativeImageToDataUrl(image);
        if (!dataUrl) return null;
        return dataUrl;
      } catch {
        return null;
      }
    };
    let shot = await attempt(rect);
    if (shot) return shot;
    shot = await attempt(void 0);
    return shot;
  }
  async teardown() {
    try {
      if (this.el && this.el.isConnected) await this.exec("teardown");
    } catch {
    }
  }
};
function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunk)));
  }
  try {
    return btoa(binary);
  } catch {
    return "";
  }
}
function nativeImageToDataUrl(image) {
  if (!image || typeof image !== "object") return null;
  const img = image;
  try {
    if (typeof img.isEmpty === "function" && img.isEmpty()) return null;
  } catch {
  }
  try {
    if (typeof img.toDataURL === "function") {
      const url = img.toDataURL();
      if (typeof url === "string" && url.startsWith("data:image/")) return url;
    }
  } catch {
  }
  try {
    if (typeof img.toJPEG === "function") {
      const bytes = img.toJPEG(85);
      if (bytes && bytes.length > 0) {
        const b64 = bytesToBase64(bytes);
        if (b64) return "data:image/jpeg;base64," + b64;
      }
    }
  } catch {
  }
  try {
    if (typeof img.toPNG === "function") {
      const bytes = img.toPNG();
      if (bytes && bytes.length > 0) {
        const b64 = bytesToBase64(bytes);
        if (b64) return "data:image/png;base64," + b64;
      }
    }
  } catch {
  }
  return null;
}

// src/client/browser/toolbar-adapter.ts
var TOOLBAR_SELECTORS = {
  form: "form",
  input: "input",
  button: "button",
  addressBox: "[class*='addressBox']"
};
var ToolbarAdapter = class {
  constructor() {
    __publicField(this, "button", null);
    __publicField(this, "placement", "none");
    __publicField(this, "form", null);
    __publicField(this, "anchorEl", null);
    __publicField(this, "disabled", false);
  }
  get current() {
    return this.placement;
  }
  makeButton(labels) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pin-toolbar-btn";
    btn.setAttribute("data-pinpoint-annotate", "");
    btn.setAttribute("data-pinpoint-ui", "");
    btn.setAttribute("aria-pressed", "false");
    const icon = document.createElement("span");
    icon.className = "pin-toolbar-icon";
    icon.setAttribute("aria-hidden", "true");
    try {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("width", "17");
      svg.setAttribute("height", "17");
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("fill", "none");
      svg.setAttribute("focusable", "false");
      const bubble = document.createElementNS(ns, "path");
      bubble.setAttribute("d", "M3 3.4h10a1 1 0 0 1 1 1v6.2a1 1 0 0 1-1 1H7.6L4.8 13.7v-2.1H3a1 1 0 0 1-1-1V4.4a1 1 0 0 1 1-1Z");
      bubble.setAttribute("stroke", "currentColor");
      bubble.setAttribute("stroke-width", "1.35");
      bubble.setAttribute("stroke-linejoin", "round");
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", "8");
      dot.setAttribute("cy", "7.5");
      dot.setAttribute("r", "1.6");
      dot.setAttribute("fill", "currentColor");
      svg.append(bubble, dot);
      icon.appendChild(svg);
    } catch {
    }
    const label = document.createElement("span");
    label.className = "pin-toolbar-label";
    btn.append(icon, label);
    this.applyLabels(btn, labels);
    return btn;
  }
  applyLabels(btn, labels) {
    const text = btn.querySelector(".pin-toolbar-label");
    if (text) text.textContent = labels.label;
    else btn.textContent = labels.label;
    btn.title = labels.title;
    btn.setAttribute("aria-label", labels.title);
    if (labels.disabled) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    } else {
      btn.disabled = false;
      btn.removeAttribute("aria-disabled");
    }
  }
  findToolbarForm(webview) {
    const wr = webview.getBoundingClientRect();
    let cur = webview.parentElement;
    for (let depth = 0; cur && depth < 8; depth++, cur = cur.parentElement) {
      if (cur.matches && cur.matches(BROWSER_SELECTORS.rightSession)) break;
      const forms = Array.from(cur.querySelectorAll(TOOLBAR_SELECTORS.form));
      const candidates = forms.filter((form) => {
        if (!form.querySelector(TOOLBAR_SELECTORS.input)) return false;
        const r = form.getBoundingClientRect();
        if (r.width < 120 || r.height < 18) return false;
        if (r.bottom > wr.top + 90 || r.top < wr.top - 160) return false;
        return r.left < wr.right && r.right > wr.left;
      });
      if (candidates.length > 0) {
        candidates.sort((a, b) => Math.abs(a.getBoundingClientRect().bottom - wr.top) - Math.abs(b.getBoundingClientRect().bottom - wr.top));
        return candidates[0] ?? null;
      }
      if (cur === document.body) break;
    }
    return null;
  }
  insertButton(form, btn) {
    const input = form.querySelector(TOOLBAR_SELECTORS.input);
    const addressBox = input?.closest(TOOLBAR_SELECTORS.addressBox) ?? (input && input.parentElement && input.parentElement !== form ? input.parentElement : null);
    try {
      if (addressBox && addressBox.parentElement === form) form.insertBefore(btn, addressBox);
      else {
        const buttons = Array.from(form.querySelectorAll(TOOLBAR_SELECTORS.button));
        const reloadLike = buttons.find((b) => (b.getAttribute("aria-label") || "").length > 0 && b !== buttons[0] && b !== buttons[1]) ?? null;
        if (reloadLike && reloadLike.parentElement === form) form.insertBefore(btn, reloadLike);
        else form.appendChild(btn);
      }
    } catch {
      return false;
    }
    const r = btn.getBoundingClientRect();
    return btn.isConnected && form.contains(btn) && r.width > 0 && r.height > 0;
  }
  /** Insert into the official toolbar; if that fails, attach a floating button to <body>. */
  attach(webview, labels, onToggle) {
    this.detachButton();
    this.disabled = labels.disabled === true;
    const btn = this.makeButton(labels);
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (this.disabled) return;
      onToggle();
    });
    const form = this.disabled ? this.findToolbarForm(webview) : this.findToolbarForm(webview) ?? null;
    if (form && this.insertButton(form, btn)) {
      this.button = btn;
      this.form = form;
      this.placement = this.disabled ? "disabled-toolbar" : "toolbar";
      return this.placement;
    }
    if (this.disabled) {
      this.placement = "none";
      return this.placement;
    }
    document.body.appendChild(btn);
    btn.classList.add("pin-floating-annotate");
    this.button = btn;
    this.placement = "floating";
    this.positionFloating(webview);
    return this.placement;
  }
  positionFloating(webview) {
    if (this.placement !== "floating" || !this.button || !this.button.isConnected) return;
    const r = webviewRect(webview);
    const bw = this.button.offsetWidth || 84;
    const bh = this.button.offsetHeight || 30;
    const left = Math.max(8, Math.min(window.innerWidth - bw - 8, r.x + r.width - bw - 14));
    const top = Math.max(8, Math.min(window.innerHeight - bh - 8, r.y + r.height - bh - 14));
    this.button.style.left = Math.round(left) + "px";
    this.button.style.top = Math.round(top) + "px";
  }
  update(labels, pressed, webview) {
    const btn = this.button;
    if (!btn) return;
    this.applyLabels(btn, labels);
    this.disabled = labels.disabled === true;
    btn.setAttribute("aria-pressed", pressed ? "true" : "false");
    if (this.placement === "floating" && webview && webview.isConnected) this.positionFloating(webview);
    if (this.placement === "toolbar" && (!btn.isConnected || !this.form || !this.form.contains(btn))) {
      this.placement = "none";
    }
  }
  detachButton() {
    try {
      this.button?.remove();
    } catch {
    }
    this.button = null;
    this.form = null;
    this.anchorEl = null;
  }
  detach() {
    this.detachButton();
    this.placement = "none";
  }
};

// src/client/screenshot.ts
var SCREENSHOT_MAX_EDGE = 1600;
var SCREENSHOT_MAX_BYTES = 2 * 1024 * 1024;
function dataUrlBytes(dataUrl) {
  const idx = dataUrl.indexOf(",");
  if (idx < 0) return 0;
  const b64 = dataUrl.slice(idx + 1);
  const padding = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  return Math.max(0, Math.floor(b64.length * 3 / 4) - padding);
}
function fitWithin(width, height, maxEdge) {
  if (!(width > 0) || !(height > 0)) return { width: 1, height: 1 };
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image-decode-failed"));
    img.src = dataUrl;
  });
}
async function compressScreenshot(dataUrl, maxEdge = SCREENSHOT_MAX_EDGE, maxBytes = SCREENSHOT_MAX_BYTES) {
  if (!dataUrl || !dataUrl.startsWith("data:image/")) return null;
  let img;
  try {
    img = await loadImage(dataUrl);
  } catch {
    return null;
  }
  const base2 = fitWithin(img.naturalWidth || img.width, img.naturalHeight || img.height, maxEdge);
  const attempts = [
    { scale: 1, quality: 0.8, type: "image/jpeg" },
    { scale: 1, quality: 0.65, type: "image/jpeg" },
    { scale: 0.75, quality: 0.7, type: "image/jpeg" },
    { scale: 0.5, quality: 0.65, type: "image/jpeg" },
    { scale: 0.35, quality: 0.6, type: "image/jpeg" }
  ];
  for (const attempt of attempts) {
    const width = Math.max(1, Math.round(base2.width * attempt.scale));
    const height = Math.max(1, Math.round(base2.height * attempt.scale));
    let out;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      ctx.drawImage(img, 0, 0, width, height);
      out = canvas.toDataURL(attempt.type, attempt.quality);
    } catch {
      continue;
    }
    if (!out.startsWith("data:image/")) continue;
    const bytes = dataUrlBytes(out);
    if (bytes > 0 && bytes <= maxBytes) {
      return { dataUrl: out, mediaType: attempt.type, width, height, bytes };
    }
  }
  return null;
}
async function captureAndUploadScreenshot(browser, cropRect, upload) {
  if (!browser || !browser.connected || !cropRect) return { error: "no-capture-api" };
  const raw = await browser.capture(cropRect);
  if (!raw) return { error: "capture-failed" };
  const compressed = await compressScreenshot(raw);
  if (!compressed) return { error: "compress-failed" };
  try {
    const screenshot = await upload({
      dataUrl: compressed.dataUrl,
      width: compressed.width,
      height: compressed.height,
      suggestedName: "pinpoint-shot." + (compressed.mediaType === "image/png" ? "png" : "jpg")
    });
    return { screenshot };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "upload-failed" };
  }
}

// src/client/site/site-helpers.ts
function matchSite(sites, origin) {
  if (!origin || !Array.isArray(sites)) return null;
  let normalized;
  try {
    normalized = normalizeOrigin(origin);
  } catch {
    return null;
  }
  const auth = sites.find((site) => site.origin === normalized);
  if (!auth || !auth.enabled) return { origin: normalized, authorized: false, declaration: null, ...auth ? { authorization: auth } : {} };
  const declaration = auth.declaration ? safeDeclaration(auth.declaration) : null;
  return { origin: normalized, authorized: true, declaration, authorization: auth };
}
function safeDeclaration(value) {
  try {
    return sanitizeSiteDeclaration(value);
  } catch {
    return null;
  }
}
function siteObjects(declaration) {
  return Array.isArray(declaration?.objects) ? declaration.objects : [];
}
function siteModes(declaration) {
  return Array.isArray(declaration?.modes) ? declaration.modes : [];
}
function modeSelectors(declaration, modeId) {
  if (!declaration || !modeId) return null;
  const mode = siteModes(declaration).find((m) => m.id === modeId);
  if (!mode) return null;
  return mode.selectors.filter((s) => typeof s === "string" && s.trim().length > 0);
}
function findSiteObject(declaration, objectId) {
  if (!declaration || !objectId) return null;
  return siteObjects(declaration).find((o) => o.id === objectId) ?? null;
}

// src/shared/reply.ts
function parseReplyAnnotations(text, validNumbers) {
  if (typeof text !== "string" || !text) return [];
  const refs = [];
  const lineRe = /(^|\r?\n)([ \t]*(?:>[ \t]?)?(?:[-*+][ \t]+)?)((?:批注|Annotation)[ \t]*([0-9]{1,4})[ \t]*[:：])/gi;
  let match;
  let line = 1;
  let cursor = 0;
  const countLines = (from, to) => {
    for (let i = from; i < to; i++) if (text.charCodeAt(i) === 10) line++;
  };
  while ((match = lineRe.exec(text)) !== null) {
    const fullStart = match.index + (match[1] ?? "").length;
    const raw = match[3] ?? "";
    const prefix = match[2] ?? "";
    const number = Number(match[4] ?? "0");
    countLines(cursor, fullStart);
    cursor = fullStart;
    if (!Number.isSafeInteger(number) || number < 1) continue;
    if (validNumbers && !validNumbers.has(number)) continue;
    refs.push({ number, start: fullStart + prefix.length, end: fullStart + prefix.length + raw.length, line, raw });
  }
  return refs;
}

// src/client/reply/chip-pure.ts
function segmentReplyChips(text, validSeqs) {
  if (typeof text !== "string" || text.length === 0) return [];
  const valid = validSeqs === void 0 ? void 0 : validSeqs instanceof Set ? validSeqs : new Set(validSeqs);
  const refs = parseReplyAnnotations(text, valid);
  if (refs.length === 0) return [{ type: "text", text }];
  const segments = [];
  let cursor = 0;
  for (const ref of refs) {
    if (ref.start < cursor || ref.end > text.length) continue;
    if (ref.start > cursor) segments.push({ type: "text", text: text.slice(cursor, ref.start) });
    segments.push({ type: "chip", seq: ref.number, raw: text.slice(ref.start, ref.end) });
    cursor = ref.end;
  }
  if (cursor < text.length) segments.push({ type: "text", text: text.slice(cursor) });
  return segments;
}
function mayContainReplyChip(text) {
  return /(?:批注|Annotation)[ \t]*[0-9]{1,4}[ \t]*[:：]/.test(text);
}
function chipAriaLabel(seq, label) {
  return label + " " + seq;
}

// src/client/reply/reply-chip-enhancer.ts
var CHIP_SELECTORS = {
  flow: "[data-chat-flow]",
  assistantNode: '[data-chat-flow-kind="assistant"], [data-chat-flow-kind="assistant-step"]',
  streaming: "[data-streaming]",
  skipAncestors: "pre, code, a, button, textarea, input, script, style, [data-pinpoint-ui], [data-pinpoint-chat-card]",
  chip: ".pin-reply-chip"
};
var ReplyChipEnhancer = class {
  constructor(options) {
    __publicField(this, "root", null);
    __publicField(this, "observer", null);
    __publicField(this, "scheduled", false);
    __publicField(this, "raf", 0);
    __publicField(this, "getValidSeqs");
    __publicField(this, "t");
    __publicField(this, "onClick");
    __publicField(this, "onRefreshRequested");
    __publicField(this, "disposed", false);
    __publicField(this, "onLocate");
    this.getValidSeqs = options.getValidSeqs;
    this.t = options.t;
    this.onLocate = options.onLocate;
    this.onClick = (event) => {
      const target = event.target;
      const chip = target?.closest?.(".pin-reply-chip");
      if (!chip || !chip.hasAttribute("data-pinpoint-chip-seq")) return;
      const seq = Number(chip.getAttribute("data-pinpoint-chip-seq"));
      if (!Number.isFinite(seq) || seq < 1) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        window.dispatchEvent(new CustomEvent("pinpoint:locate", { detail: { seq } }));
      } catch {
        this.onLocate(seq);
      }
    };
    this.onRefreshRequested = () => this.scanSoon();
  }
  start() {
    if (typeof document === "undefined" || this.disposed) return;
    document.addEventListener("click", this.onClick, true);
    if (typeof MutationObserver !== "undefined") {
      this.observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          const target2 = mutation.target;
          const el = target2.nodeType === 1 ? target2 : target2.parentElement;
          if (mutation.type === "attributes") {
            this.scanSoon();
            break;
          }
          if (el && !el.closest(CHIP_SELECTORS.streaming)) {
            this.scanSoon();
            break;
          }
        }
      });
      const target = document.body ?? document.documentElement;
      if (target) this.observer.observe(target, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-streaming"] });
    }
    this.scan();
  }
  stop() {
    this.disposed = true;
    if (typeof document !== "undefined") document.removeEventListener("click", this.onClick, true);
    this.observer?.disconnect();
    this.observer = null;
    if (this.raf) {
      try {
        cancelAnimationFrame(this.raf);
      } catch {
      }
      this.raf = 0;
    }
    this.unwrapAll();
  }
  /** Called when locale or valid seqs change; rebuilds chips from plain text. */
  refresh() {
    if (this.disposed) return;
    this.unwrapAll();
    this.scan();
  }
  scanSoon() {
    if (this.scheduled || this.disposed) return;
    this.scheduled = true;
    try {
      this.raf = requestAnimationFrame(() => {
        this.scheduled = false;
        this.raf = 0;
        this.scan();
      });
    } catch {
      this.scheduled = false;
      this.scan();
    }
  }
  unwrapAll() {
    if (typeof document === "undefined") return;
    const chips = Array.from(document.querySelectorAll(CHIP_SELECTORS.chip));
    for (const chip of chips) {
      const parent = chip.parentNode;
      if (!parent) continue;
      const text = document.createTextNode(chip.textContent || "");
      parent.replaceChild(text, chip);
      try {
        parent.normalize();
      } catch {
      }
    }
  }
  scan() {
    if (this.disposed || typeof document === "undefined") return;
    const flows = Array.from(document.querySelectorAll(CHIP_SELECTORS.flow));
    if (flows.length === 0) return;
    const valid = new Set(this.getValidSeqs());
    const labelText = this.t("chat.locate");
    for (const flow of flows) {
      const assistants = Array.from(flow.querySelectorAll(CHIP_SELECTORS.assistantNode));
      for (const node of assistants) {
        if (node.closest(CHIP_SELECTORS.streaming)) continue;
        this.wrapNode(node, valid, labelText);
      }
    }
  }
  wrapNode(node, valid, labelText) {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current = walker.nextNode();
    while (current) {
      const textNode = current;
      const value = textNode.nodeValue || "";
      if (value && mayContainReplyChip(value)) {
        const parent = textNode.parentElement;
        if (parent && !parent.closest(CHIP_SELECTORS.skipAncestors) && !parent.closest(CHIP_SELECTORS.streaming)) textNodes.push(textNode);
      }
      current = walker.nextNode();
    }
    for (const textNode of textNodes) {
      if (!textNode.isConnected) continue;
      const value = textNode.nodeValue || "";
      const segments = segmentReplyChips(value, valid);
      if (!segments.some((s) => s.type === "chip")) continue;
      const frag = document.createDocumentFragment();
      for (const segment of segments) {
        if (segment.type === "text") {
          frag.appendChild(document.createTextNode(segment.text));
        } else {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "pin-reply-chip";
          button.setAttribute("data-pinpoint-ui", "");
          button.setAttribute("data-pinpoint-chip-seq", String(segment.seq));
          button.setAttribute("aria-label", chipAriaLabel(segment.seq, labelText));
          button.title = labelText;
          button.textContent = segment.raw;
          frag.appendChild(button);
        }
      }
      const parent = textNode.parentNode;
      if (!parent) continue;
      parent.replaceChild(frag, textNode);
    }
  }
};

// src/client/reply/reply-text.ts
var REPLY_TEXT_SELECTORS = {
  flow: "[data-chat-flow]",
  assistantNode: '[data-chat-flow-kind="assistant"], [data-chat-flow-kind="assistant-step"]',
  nodeKeyAttrs: ["data-chat-node-key", "data-chat-anchor-key"],
  blockSelector: "p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th, pre, div",
  highlightClass: "pin-reply-text-highlight"
};
function blockOf(node, root) {
  let cur = node;
  while (cur && cur !== root) {
    if (cur.nodeType === 1) {
      const el = cur;
      const tag = el.tagName;
      if (/^(P|LI|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|TD|TH|PRE)$/.test(tag)) return el;
    }
    cur = cur.parentNode;
  }
  return null;
}
function assistantNodeOf(node) {
  let cur = node;
  while (cur) {
    if (cur.nodeType === 1) {
      const el = cur;
      if (el.matches && el.matches(REPLY_TEXT_SELECTORS.assistantNode)) return el;
    }
    cur = cur.parentNode;
  }
  return null;
}
function messageKeyOf(node) {
  for (const attr of REPLY_TEXT_SELECTORS.nodeKeyAttrs) {
    const value = node.getAttribute(attr);
    if (value) return value.slice(0, 200);
  }
  return "";
}
function readReplySelection(sessionId) {
  let sel = null;
  try {
    sel = window.getSelection();
  } catch {
    return null;
  }
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const assistant = assistantNodeOf(range.commonAncestorContainer) ?? assistantNodeOf(sel.anchorNode);
  if (!assistant) return null;
  const messageId = messageKeyOf(assistant);
  if (!messageId) return null;
  const selectedText = sel.toString();
  if (!selectedText || !selectedText.trim()) return null;
  if (selectedText.length > 4e3) return null;
  const blocks = Array.from(assistant.querySelectorAll(REPLY_TEXT_SELECTORS.blockSelector));
  const block = blockOf(range.commonAncestorContainer, assistant) ?? blockOf(range.startContainer, assistant);
  const blockIndex = block ? Math.max(0, blocks.indexOf(block)) : 0;
  const blockText = block?.textContent || assistant.textContent || "";
  const idx = blockText.indexOf(selectedText);
  let prefix;
  let suffix;
  if (idx >= 0) {
    prefix = blockText.slice(Math.max(0, idx - 120), idx);
    suffix = blockText.slice(idx + selectedText.length, idx + selectedText.length + 120);
  }
  let rect = null;
  try {
    const r = range.getBoundingClientRect();
    if (r.width > 0 || r.height > 0) rect = { x: r.left, y: r.top, width: r.width, height: r.height };
  } catch {
  }
  const anchor = { sessionId, messageId, blockIndex, selectedText };
  if (prefix) anchor.prefix = prefix;
  if (suffix) anchor.suffix = suffix;
  return { anchor, rect };
}
function isReplySelectionInAssistant() {
  try {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
    const range = sel.getRangeAt(0);
    const assistant = assistantNodeOf(range.commonAncestorContainer) ?? assistantNodeOf(sel.anchorNode);
    if (!assistant) return false;
    return !assistant.closest("[data-streaming]");
  } catch {
    return false;
  }
}
function findReplyAnchorElement(anchor) {
  if (typeof document === "undefined") return { node: null, block: null, matchedByText: false };
  const nodes = Array.from(document.querySelectorAll(REPLY_TEXT_SELECTORS.assistantNode));
  let node = null;
  for (const candidate of nodes) {
    for (const attr of REPLY_TEXT_SELECTORS.nodeKeyAttrs) {
      if (candidate.getAttribute(attr) === anchor.messageId) {
        node = candidate;
        break;
      }
    }
    if (node) break;
  }
  if (!node) {
    for (const candidate of nodes) {
      if ((candidate.textContent || "").includes(anchor.selectedText)) {
        node = candidate;
        break;
      }
    }
  }
  if (!node) return { node: null, block: null, matchedByText: false };
  const blocks = Array.from(node.querySelectorAll(REPLY_TEXT_SELECTORS.blockSelector));
  let block = blocks[anchor.blockIndex] ?? null;
  if (!block || !(block.textContent || "").includes(anchor.selectedText)) {
    block = blocks.find((b) => (b.textContent || "").includes(anchor.selectedText)) ?? block;
  }
  return { node, block, matchedByText: true };
}
function locateReplyText(anchor) {
  const found = findReplyAnchorElement(anchor);
  if (!found.node || !found.block) return false;
  try {
    found.block.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
  } catch {
  }
  const block = found.block;
  block.classList.add(REPLY_TEXT_SELECTORS.highlightClass);
  setTimeout(() => {
    try {
      block.classList.remove(REPLY_TEXT_SELECTORS.highlightClass);
    } catch {
    }
  }, 1800);
  return true;
}
function clearReplyHighlights() {
  if (typeof document === "undefined") return;
  for (const el of document.querySelectorAll("." + REPLY_TEXT_SELECTORS.highlightClass)) el.classList.remove(REPLY_TEXT_SELECTORS.highlightClass);
}

// src/client/controller.ts
function isEditableTarget(target) {
  const el = target;
  if (!el || typeof el.tagName !== "string") return false;
  const tag = el.tagName.toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  return Boolean(el.closest && el.closest('[contenteditable="true"], [role="textbox"]'));
}
function sameSite(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.origin === b.origin && a.authorized === b.authorized && a.activeModeId === b.activeModeId && a.activeObjectId === b.activeObjectId && JSON.stringify(a.declaration) === JSON.stringify(b.declaration);
}
function unionRects(rects) {
  if (!rects || rects.length === 0) return null;
  let x1 = Infinity;
  let y1 = Infinity;
  let x2 = -Infinity;
  let y2 = -Infinity;
  for (const r of rects) {
    x1 = Math.min(x1, r.x);
    y1 = Math.min(y1, r.y);
    x2 = Math.max(x2, r.x + r.width);
    y2 = Math.max(y2, r.y + r.height);
  }
  if (!Number.isFinite(x1) || !Number.isFinite(y1) || x2 <= x1 || y2 <= y1) return null;
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}
function syntheticTarget(rect, kind = "region") {
  return {
    selector: "",
    path: kind,
    tag: kind,
    role: kind,
    ariaName: "",
    text: "",
    rect,
    nodePosition: { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
  };
}
function sameSurfaceIdentity(a, b) {
  if (a === b) return true;
  if (!a || !b || a.kind !== b.kind) return false;
  if (a.kind === "browser" && b.kind === "browser") {
    return a.page?.url === b.page?.url && a.page?.documentId === b.page?.documentId;
  }
  if (a.kind === "artifact" && b.kind === "artifact") {
    return a.info.kind === b.info.kind && a.info.resourceAddress === b.info.resourceAddress && a.info.filePath === b.info.filePath && a.info.tabId === b.info.tabId && a.info.container === b.info.container && a.info.previewEl === b.info.previewEl && a.info.viewKey === b.info.viewKey && a.info.sheetName === b.info.sheetName;
  }
  return false;
}
function sameSurface(a, b) {
  if (!sameSurfaceIdentity(a, b)) return false;
  if (!a || !b) return a === b;
  if (!rectsEqual(a.visibleRect ?? null, b.visibleRect ?? null)) return false;
  if (a.kind === "browser" && b.kind === "browser") {
    return a.available === b.available && a.probeReady === b.probeReady && a.page?.title === b.page?.title && a.unavailableReason === b.unavailableReason;
  }
  if (a.kind === "artifact" && b.kind === "artifact") {
    return a.available === b.available && a.unavailableReason === b.unavailableReason && a.info.title === b.info.title && a.info.htmlMode === b.info.htmlMode && a.info.viewLabel === b.info.viewLabel && a.info.pageUrl === b.info.pageUrl && a.info.documentId === b.info.documentId;
  }
  return false;
}
function surfaceDefaultSubMode(surface) {
  if (surface.kind === "artifact") {
    if (surface.info.kind === "pdf" || surface.info.kind === "office" || surface.info.kind === "excel") return "text";
    return "element";
  }
  return "element";
}
function isPointerCaptureSurface(surface) {
  if (surface.kind === "browser") return surface.available;
  if (surface.info.kind === "html") return surface.available;
  if (surface.info.kind === "image") return surface.available;
  return false;
}
function draftFromItem(item, anchorRect, t) {
  const draft = {
    targetKind: item.kind,
    surfaceKind: item.surfaceKind,
    label: t("chat.itemLabel", { n: item.seq }),
    summary: itemTargetSummary(item, t),
    anchorRect
  };
  if (item.target) draft.target = item.target;
  if ("areaRect" in item && item.areaRect) draft.areaRect = item.areaRect;
  if ("includedElements" in item && item.includedElements) draft.includedElements = item.includedElements;
  if ("selectedText" in item && item.selectedText) draft.selectedText = item.selectedText;
  if ("textAnchor" in item && item.textAnchor) draft.textAnchor = item.textAnchor;
  if ("artifact" in item && item.artifact) draft.artifact = { ...item.artifact };
  if ("replyText" in item && item.replyText) draft.replyText = item.replyText;
  if (item.pageUrl) draft.pageUrl = item.pageUrl;
  if (item.pageTitle) draft.pageTitle = item.pageTitle;
  if ("documentId" in item && item.documentId) draft.documentId = item.documentId;
  if ("theme" in item && item.theme) draft.theme = item.theme;
  if ("dpr" in item && item.dpr) draft.dpr = item.dpr;
  if ("viewport" in item && item.viewport) draft.viewport = item.viewport;
  if ("siteExtension" in item && item.siteExtension) {
    const se = item.siteExtension;
    draft.siteExtension = {
      siteOrigin: se.siteOrigin,
      extensionId: se.extensionId,
      ...se.label ? { label: se.label } : {},
      ...se.objectId ? { objectId: se.objectId } : {},
      ...se.modeId ? { modeId: se.modeId } : {}
    };
  }
  return draft;
}
var PinpointController = class {
  constructor(deps) {
    __publicField(this, "store", new ExternalStore(emptyPinpointState(defaultSettings())));
    __publicField(this, "api");
    __publicField(this, "t");
    __publicField(this, "browser");
    __publicField(this, "artifacts");
    __publicField(this, "toolbar", new ToolbarAdapter());
    __publicField(this, "deps");
    __publicField(this, "ctx");
    __publicField(this, "sidebarRight");
    __publicField(this, "now");
    __publicField(this, "makeId");
    __publicField(this, "inflight", /* @__PURE__ */ new Map());
    __publicField(this, "surfaceSeq", 0);
    __publicField(this, "pageSeq", 0);
    __publicField(this, "hoverSeq", 0);
    __publicField(this, "pinSeq", 0);
    __publicField(this, "pinTimer", null);
    __publicField(this, "refreshRaf", 0);
    __publicField(this, "hoverRaf", 0);
    __publicField(this, "pendingHover", null);
    __publicField(this, "lastPointer", null);
    __publicField(this, "selectionTimer", null);
    __publicField(this, "highlightTimer", null);
    __publicField(this, "rectHighlightTimer", null);
    __publicField(this, "toastTimer", null);
    __publicField(this, "toastSeq", 0);
    __publicField(this, "domCleanup", []);
    __publicField(this, "mutationObserver", null);
    __publicField(this, "surfaceResizeObserver", null);
    __publicField(this, "observedSurfaceEl", null);
    __publicField(this, "observedSurfaceContainer", null);
    __publicField(this, "htmlPageMeta", /* @__PURE__ */ new WeakMap());
    __publicField(this, "htmlProbeFailedFrame", null);
    __publicField(this, "htmlProbeRetryAt", 0);
    __publicField(this, "surfaceEpoch", 0);
    __publicField(this, "geometryPumpRaf", 0);
    __publicField(this, "geometryPumpUntil", 0);
    __publicField(this, "pinsRefreshTimer", null);
    __publicField(this, "chipEnhancer", null);
    __publicField(this, "sentItems", /* @__PURE__ */ new Map());
    __publicField(this, "toolbarHostEl", null);
    __publicField(this, "siteBridgeInstalled", false);
    __publicField(this, "siteBridgeBusy", false);
    __publicField(this, "browserProbeReady", false);
    __publicField(this, "htmlProbeReady", false);
    __publicField(this, "browserSupportedFlag", true);
    __publicField(this, "disposed", false);
    __publicField(this, "domInstalled", false);
    __publicField(this, "editorSeq", 0);
    // ------------------------------------------------------------------ DOM events
    __publicField(this, "handleKeyDown", (event) => {
      if (event.defaultPrevented) return;
      if (event.isComposing) return;
      const key = event.key;
      if (key === "Escape") {
        if (this.state.editor) {
          event.preventDefault();
          event.stopPropagation();
          void this.closeEditor();
          return;
        }
        if (this.state.drag) {
          event.preventDefault();
          this.cancelDrag();
          return;
        }
        if (this.state.mode === "annotate") {
          event.preventDefault();
          void this.exitMode();
          return;
        }
        return;
      }
      if (key === " " || key === "Spacebar") {
        if (this.state.mode !== "annotate" || this.state.editor || isEditableTarget(event.target)) return;
        event.preventDefault();
        if (!event.repeat && !this.state.paused) this.setPaused(true);
        return;
      }
      if (key === "Home" && this.state.mode === "annotate" && !this.state.editor && !isEditableTarget(event.target)) {
        if (this.state.modeBarPos) {
          event.preventDefault();
          this.patch({ modeBarPos: null });
        }
      }
    });
    __publicField(this, "handleKeyUp", (event) => {
      if (event.isComposing) return;
      if ((event.key === " " || event.key === "Spacebar") && this.state.paused && !this.state.editor) {
        this.setPaused(false);
      }
    });
    __publicField(this, "handleBlur", () => {
      if (this.state.paused) this.setPaused(false);
      if (this.state.drag) this.cancelDrag();
    });
    __publicField(this, "handleResize", () => {
      this.scheduleSurfaceRefresh();
      this.schedulePinsRefresh(40);
      this.toolbar.positionFloating(this.toolbarHostEl ?? document.createElement("div"));
    });
    __publicField(this, "handleTransitionEvent", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const surface = this.state.surface;
      const currentEl = surface?.kind === "artifact" ? surface.info.previewEl : surface?.kind === "browser" ? this.browser.el : null;
      const insideSidebar = Boolean(target.closest?.("[data-sidebar-right-session]"));
      const touchesSurface = Boolean(currentEl && (target === currentEl || target.contains(currentEl) || currentEl.contains(target)));
      if (!insideSidebar && !touchesSurface) return;
      if (event.type === "transitionrun" || event.type === "transitionstart" || event.type === "animationstart") {
        this.scheduleGeometryPump(1e3);
      }
      this.scheduleSurfaceRefresh();
      if (event.type === "transitionend" || event.type === "transitioncancel" || event.type === "animationend" || event.type === "animationcancel") {
        this.schedulePinsRefresh(0);
      }
    });
    __publicField(this, "handleDocumentScroll", (event) => {
      const target = event.target;
      const surface = this.state.surface;
      if (!surface) return;
      const container = surface.kind === "artifact" ? surface.info.container : this.browser.el;
      const isDocument = target === document || target === document.documentElement || target === document.body;
      const inside = Boolean(container && target instanceof Node && (target === container || container.contains(target)));
      const insideSidebar = target instanceof Element && Boolean(target.closest?.("[data-sidebar-right-session]"));
      if (!isDocument && !inside && !insideSidebar) return;
      this.scheduleSurfaceRefresh();
      if (inside || insideSidebar) this.schedulePinsRefresh(40);
    });
    __publicField(this, "handleLocateEvent", (event) => {
      const detail = event.detail;
      if (detail && typeof detail.seq === "number") void this.locateBySeq(detail.seq);
      else if (detail?.item) void this.locateItem(detail.item);
    });
    __publicField(this, "handleMouseUp", (event) => {
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      const surface = this.state.surface;
      if (!surface || surface.kind !== "artifact") return;
      const info = surface.info;
      const target = event.target;
      if (!target || !info.container.contains(target)) return;
      if (info.kind === "excel") this.scheduleExcelRead(info);
      else if (info.kind === "pdf" || info.kind === "office") this.schedulePdfRead(info);
    });
    __publicField(this, "handleSelectionChange", () => {
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      const surface = this.state.surface;
      if (!surface || surface.kind !== "artifact") return;
      const info = surface.info;
      if (info.kind === "pdf" || info.kind === "office") this.schedulePdfRead(info);
    });
    this.deps = deps;
    this.ctx = deps.ctx;
    this.sidebarRight = deps.sidebarRight;
    this.api = deps.api ?? createApi();
    this.t = deps.t;
    this.now = deps.now ?? (() => Date.now());
    this.makeId = deps.makeId ?? (() => createId("ann"));
    this.artifacts = new ArtifactManager(this.sidebarRight);
    this.artifacts.setHandlers({
      onFrameEvent: (iframe, kind) => {
        this.handleArtifactFrameEvent(iframe, kind);
      }
    });
    this.browser = new BrowserWebview({
      onPageChanged: () => this.handleBrowserPageChanged(),
      onReady: () => this.handleBrowserReady(),
      onGeometryChanged: () => this.scheduleSurfaceRefresh(),
      onDetached: () => this.scheduleSurfaceRefresh()
    });
  }
  // ------------------------------------------------------------------ surface runtime helpers
  clippedVisibleRect(el) {
    if (!el || typeof window === "undefined") return void 0;
    const rect = visibleRectOf(el, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });
    if (!rect || rect.width < 4 || rect.height < 4) return void 0;
    return rect;
  }
  sidebarAllows(el) {
    if (!el) return false;
    let expanded;
    try {
      expanded = this.sidebarRight?.isExpanded?.();
    } catch {
      expanded = void 0;
    }
    if (expanded === false) {
      try {
        if (el.closest("[data-dockkit-float]")) return true;
      } catch {
      }
      return false;
    }
    return true;
  }
  clearPinsRefreshTimer() {
    if (this.pinsRefreshTimer) {
      clearTimeout(this.pinsRefreshTimer);
      this.pinsRefreshTimer = null;
    }
  }
  schedulePinsRefresh(delay = 40) {
    if (this.disposed || this.pinsRefreshTimer) return;
    const epoch = this.surfaceEpoch;
    this.pinsRefreshTimer = setTimeout(() => {
      this.pinsRefreshTimer = null;
      if (epoch !== this.surfaceEpoch) return;
      void this.refreshPins();
    }, delay);
  }
  hasActiveSurfaceTransition() {
    if (typeof document === "undefined" || typeof document.getAnimations !== "function") return false;
    try {
      const surface = this.state.surface;
      const target = surface?.kind === "artifact" ? surface.info.previewEl : this.browser.el;
      if (!target) return false;
      const session = target.closest("[data-sidebar-right-session]");
      for (const anim of document.getAnimations()) {
        const playState = anim.playState;
        if (playState !== "running" && playState !== "pending") continue;
        const effect = anim.effect;
        const el = effect?.target;
        if (!el) continue;
        if (el === session || el.contains(target) || target.contains(el) || el.closest?.("[data-sidebar-right-session]")) return true;
      }
    } catch {
    }
    return false;
  }
  /** Keep overlay geometry in lockstep with DSH's sidebar slide/fullscreen transitions. */
  scheduleGeometryPump(durationMs = 900) {
    if (this.disposed || typeof requestAnimationFrame !== "function" || typeof performance === "undefined") return;
    const now = performance.now();
    this.geometryPumpUntil = Math.max(this.geometryPumpUntil, now + durationMs);
    if (this.geometryPumpRaf) return;
    const tick = () => {
      this.geometryPumpRaf = 0;
      if (this.disposed) return;
      this.refreshSurface();
      if (performance.now() < this.geometryPumpUntil || this.hasActiveSurfaceTransition()) {
        this.geometryPumpRaf = requestAnimationFrame(tick);
      }
    };
    this.geometryPumpRaf = requestAnimationFrame(tick);
  }
  /** Synchronously drop every transient overlay/editor tied to the old surface and clean it up. */
  beginSurfaceInvalidation(oldSurface, clearPins = true) {
    this.surfaceEpoch++;
    this.pinSeq++;
    this.hoverSeq++;
    this.editorSeq++;
    this.clearPinsRefreshTimer();
    const s = this.state;
    const patch = { hover: null, drag: null, highlightPinId: null, highlightRect: null };
    if (clearPins && Object.keys(s.pins).length > 0) patch.pins = {};
    if (s.editor && s.editor.draft.surfaceKind !== "reply-text") {
      patch.editor = null;
      patch.replyDraft = null;
    }
    if (s.mode === "annotate") {
      patch.mode = "off";
      patch.paused = false;
      patch.subMode = "element";
      patch.surfaceNotice = null;
    }
    if (Object.keys(patch).length > 0) this.patch(patch);
    this.observeSurface(null);
    if (oldSurface) {
      void this.clearPreviewOn(oldSurface);
      if (oldSurface.kind === "browser") {
        void this.browser.exec("setPickingActive", false).catch(() => void 0);
      }
    }
    this.updateToolbar(this.toolbarHostEl);
    this.updateChipSeqs();
  }
  applyHtmlMeta(info, meta) {
    if (!meta) return;
    if (meta.viewKey) info.viewKey = meta.viewKey;
    else delete info.viewKey;
    if (meta.viewLabel) info.viewLabel = meta.viewLabel;
    else delete info.viewLabel;
    if (meta.pageUrl) info.pageUrl = meta.pageUrl;
    else delete info.pageUrl;
    if (meta.documentId) info.documentId = meta.documentId;
    else delete info.documentId;
    if (meta.viewport) info.viewport = { ...meta.viewport };
    else delete info.viewport;
  }
  async readHtmlPageMeta(info) {
    try {
      const raw = await this.artifacts.execHtml(info, "getPageInfo");
      if (!raw || typeof raw !== "object") return null;
      const meta = {};
      if (typeof raw.viewKey === "string" && raw.viewKey) meta.viewKey = raw.viewKey.slice(0, 200);
      if (typeof raw.viewLabel === "string" && raw.viewLabel) meta.viewLabel = raw.viewLabel.slice(0, 200);
      if (typeof raw.route === "string") meta.route = raw.route.slice(0, 300);
      if (meta.route) meta.pageUrl = meta.route;
      if (typeof raw.documentId === "string" && raw.documentId) meta.documentId = raw.documentId.slice(0, 120);
      if (raw.viewport) {
        const width = Number(raw.viewport.width);
        const height = Number(raw.viewport.height);
        const scrollX = Number(raw.viewport.scrollX) || 0;
        const scrollY = Number(raw.viewport.scrollY) || 0;
        if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
          meta.viewport = { width, height, scrollX, scrollY };
        }
      }
      const iframe = info.html?.iframe ?? (info.previewEl instanceof HTMLIFrameElement ? info.previewEl : null);
      if (iframe) this.htmlPageMeta.set(iframe, meta);
      return meta;
    } catch {
      return null;
    }
  }
  /** Ensure the HTML probe is alive, read its page meta, and re-key the active surface by view. */
  async prepareHtmlSurface(info, force = false) {
    const previewEl = info.html?.iframe ?? info.previewEl;
    const epoch = this.surfaceEpoch;
    this.htmlProbeFailedFrame = null;
    const ok = await this.artifacts.ensureHtmlProbe(info, force);
    const currentAfter = this.state.surface;
    const stillCurrent = Boolean(currentAfter && currentAfter.kind === "artifact" && currentAfter.info.kind === "html" && currentAfter.info.previewEl === previewEl);
    if (!ok) {
      this.htmlProbeReady = false;
      this.htmlProbeFailedFrame = previewEl;
      this.htmlProbeRetryAt = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 1200;
      if (stillCurrent && currentAfter && currentAfter.kind === "artifact") {
        this.patch({ surface: { ...currentAfter, available: false, unavailableReason: "artifacts.probeLost" } });
        this.syncPinTimer();
      }
      if (typeof setTimeout === "function") {
        setTimeout(() => {
          if (!this.disposed && this.htmlProbeFailedFrame === previewEl) this.scheduleSurfaceRefresh();
        }, 1250);
      }
      return false;
    }
    if (!stillCurrent) return false;
    if (epoch !== this.surfaceEpoch) return false;
    this.htmlProbeReady = true;
    this.htmlProbeFailedFrame = null;
    const meta = await this.readHtmlPageMeta(info);
    if (this.disposed || epoch !== this.surfaceEpoch) return false;
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.kind !== "html" || latest.info.previewEl !== previewEl) return false;
    if (!meta) {
      this.patch({ surface: { ...latest, available: false, unavailableReason: "artifacts.probeLost" } });
      this.syncPinTimer();
      return false;
    }
    const nextInfo = { ...latest.info };
    this.applyHtmlMeta(nextInfo, meta);
    const nextKey = artifactSurfaceKey(this.state.activeSessionId ?? "", nextInfo.resourceAddress, nextInfo.filePath, nextInfo.tabId || nextInfo.title, nextInfo.viewKey);
    const viewChanged = Boolean(latest.info.viewKey && latest.info.viewKey !== nextInfo.viewKey) || !latest.info.viewKey && Boolean(nextInfo.viewKey) && (this.state.mode === "annotate" || Boolean(this.state.editor));
    if (viewChanged) {
      this.beginSurfaceInvalidation(latest, true);
      const current = this.state.surface;
      if (!current || current.kind !== "artifact" || current.info.previewEl !== previewEl) return false;
      const nextSurface2 = { ...current, info: nextInfo, available: true, unavailableReason: void 0 };
      this.patch({ surface: nextSurface2, surfaceKey: nextKey, unsupportedPreview: null });
      this.observeSurface(nextSurface2);
      this.updateToolbar(this.toolbarHostEl);
      this.syncPinTimer();
      this.refreshPinsSoon();
      return true;
    }
    const nextSurface = { ...latest, info: nextInfo, available: true, unavailableReason: void 0 };
    this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: null });
    this.observeSurface(nextSurface);
    this.updateToolbar(this.toolbarHostEl);
    this.syncPinTimer();
    this.refreshPinsSoon();
    return true;
  }
  async handleHtmlViewChanged(iframe) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "html" || surface.info.previewEl !== iframe) return;
    const epoch = this.surfaceEpoch;
    let meta = null;
    try {
      if (!this.htmlProbeReady) {
        const ok = await this.artifacts.ensureHtmlProbe(surface.info);
        if (!ok) {
          await this.handleHtmlFrameLoad(iframe);
          return;
        }
        this.htmlProbeReady = true;
      }
      meta = await this.readHtmlPageMeta(surface.info);
    } catch {
      meta = null;
    }
    if (this.disposed || epoch !== this.surfaceEpoch) return;
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.kind !== "html" || latest.info.previewEl !== iframe) return;
    if (!meta) {
      await this.handleHtmlFrameLoad(iframe);
      return;
    }
    const nextInfo = { ...latest.info };
    this.applyHtmlMeta(nextInfo, meta);
    const nextKey = artifactSurfaceKey(this.state.activeSessionId ?? "", nextInfo.resourceAddress, nextInfo.filePath, nextInfo.tabId || nextInfo.title, nextInfo.viewKey);
    if (latest.info.viewKey === nextInfo.viewKey) {
      const nextSurface2 = { ...latest, info: nextInfo, available: true, unavailableReason: void 0 };
      this.patch({ surface: nextSurface2, surfaceKey: nextKey });
      this.schedulePinsRefresh(0);
      return;
    }
    this.beginSurfaceInvalidation(latest, true);
    const cur = this.state.surface;
    if (!cur || cur.kind !== "artifact" || cur.info.previewEl !== iframe) return;
    const nextSurface = { ...cur, info: nextInfo, available: true, unavailableReason: void 0 };
    this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: null });
    this.observeSurface(nextSurface);
    this.updateToolbar(this.toolbarHostEl);
    this.syncPinTimer();
    this.refreshPinsSoon();
  }
  async handleHtmlFrameLoad(iframe) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "html" || surface.info.previewEl !== iframe) return;
    this.beginSurfaceInvalidation(surface, true);
    this.htmlProbeReady = false;
    this.htmlPageMeta.delete(iframe);
    const latest = this.state.surface;
    if (!latest || latest.kind !== "artifact" || latest.info.previewEl !== iframe) return;
    const clearedInfo = { ...latest.info };
    delete clearedInfo.viewKey;
    delete clearedInfo.viewLabel;
    delete clearedInfo.pageUrl;
    delete clearedInfo.documentId;
    delete clearedInfo.viewport;
    const cleared = { ...latest, info: clearedInfo, available: false, unavailableReason: "artifacts.probeLost" };
    const clearedKey = artifactSurfaceKey(this.state.activeSessionId ?? "", clearedInfo.resourceAddress, clearedInfo.filePath, clearedInfo.tabId || clearedInfo.title);
    this.patch({ surface: cleared, surfaceKey: clearedKey });
    this.syncPinTimer();
    const ok = await this.prepareHtmlSurface(clearedInfo, true);
    if (!ok && !this.disposed) {
      const cur = this.state.surface;
      if (cur && cur.kind === "artifact" && cur.info.previewEl === iframe && !cur.available) {
        this.toast("info", this.t("artifacts.probeLost"));
      }
    }
  }
  handleArtifactFrameEvent(iframe, kind) {
    if (this.disposed) return;
    const surface = this.state.surface;
    const matches = Boolean(surface && surface.kind === "artifact" && surface.info.kind === "html" && (surface.info.html?.iframe === iframe || surface.info.previewEl === iframe));
    if (kind === "geometry") {
      if (matches) this.schedulePinsRefresh(24);
      return;
    }
    if (!matches) return;
    if (kind === "view") {
      void this.handleHtmlViewChanged(iframe);
      return;
    }
    if (kind === "load") void this.handleHtmlFrameLoad(iframe);
  }
  // ------------------------------------------------------------------ store helpers
  get state() {
    return this.store.getSnapshot();
  }
  patch(partial) {
    this.store.update((s) => ({ ...s, ...partial }));
  }
  patchSession(sessionId, updater) {
    this.store.update((s) => {
      const current = s.sessions[sessionId] ?? createEmptySession(sessionId);
      const next = updater(current);
      if (next === current) return s;
      return { ...s, sessions: { ...s.sessions, [sessionId]: next } };
    });
    this.afterSessionChanged(sessionId);
  }
  afterSessionChanged(sessionId) {
    if (sessionId === this.state.activeSessionId) {
      this.syncPinTimer();
    }
    this.updateChipSeqs();
  }
  patchEditor(partial) {
    const editor = this.state.editor;
    if (!editor) return;
    this.patch({ editor: { ...editor, ...partial } });
  }
  toast(kind, text, ms = 3600) {
    const id = ++this.toastSeq;
    this.patch({ toast: { id, kind, text } });
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastTimer = null;
      if (this.state.toast?.id === id) this.patch({ toast: null });
    }, ms);
  }
  // ------------------------------------------------------------------ sessions
  setActiveSession(sessionId) {
    if (this.state.activeSessionId === sessionId) return;
    const oldSurface = this.state.surface;
    this.surfaceEpoch++;
    this.pinSeq++;
    this.hoverSeq++;
    this.editorSeq++;
    this.clearPinsRefreshTimer();
    if (this.geometryPumpRaf) {
      try {
        cancelAnimationFrame(this.geometryPumpRaf);
      } catch {
      }
      this.geometryPumpRaf = 0;
    }
    if (oldSurface && (this.state.editor || this.state.mode === "annotate")) {
      void this.clearPreviewOn(oldSurface);
    }
    this.browser.detach();
    this.toolbarHostEl = null;
    this.browserProbeReady = false;
    this.htmlProbeReady = false;
    this.htmlProbeFailedFrame = null;
    this.htmlPageMeta = /* @__PURE__ */ new WeakMap();
    this.siteBridgeInstalled = false;
    this.observeSurface(null);
    this.patch({
      activeSessionId: sessionId,
      mode: "off",
      paused: false,
      hover: null,
      drag: null,
      editor: null,
      replyDraft: null,
      site: null,
      pins: {},
      highlightPinId: null,
      highlightRect: null,
      surface: null,
      surfaceKey: null,
      unsupportedPreview: null,
      surfaceNotice: null,
      injectFailed: false
    });
    if (sessionId) void this.ensureSessionLoaded(sessionId);
    this.refreshSurface();
    this.updateChipSeqs();
  }
  async ensureSessionLoaded(sessionId) {
    const existing = this.state.sessions[sessionId];
    if (existing?.loaded || existing?.loading) return;
    this.patchSession(sessionId, (s) => ({ ...s, loading: true, error: null }));
    try {
      const batch = await this.api.getPending(sessionId);
      this.patchSession(sessionId, (s) => {
        const loaded = reduceLoaded(s, batch);
        return { ...loaded, loading: false };
      });
      if (sessionId === this.state.activeSessionId) this.refreshPinsSoon();
    } catch (error) {
      const message = describeError(error, this.t);
      this.patchSession(sessionId, (s) => ({ ...reduceLoadFailure(s, message), loading: false }));
      if (sessionId === this.state.activeSessionId) this.toast("error", this.t("attachment.loadFailed", { reason: message }));
    }
  }
  /** Refresh pending state for a session (e.g. after the composer sent a message). Remembers a sent snapshot. */
  async refreshSession(sessionId) {
    const session = this.state.sessions[sessionId];
    if (!session || session.loading || session.syncing || session.dirty) return;
    try {
      const batch = await this.api.getPending(sessionId);
      this.patchSession(sessionId, (s) => reduceLoaded(s, batch));
      if (sessionId === this.state.activeSessionId) {
        this.refreshPinsSoon();
        this.updateChipSeqs();
        if (this.state.editor && !batch && session.batch && session.batch.items.length > 0) {
          this.patch({ editor: null });
        }
      }
    } catch {
    }
  }
  /** Serialized per-session optimistic sync (PUT with CAS / DELETE on empty). */
  async syncNow(sessionId) {
    while (this.inflight.has(sessionId)) {
      try {
        await this.inflight.get(sessionId);
      } catch {
      }
    }
    const session = this.state.sessions[sessionId];
    if (!session) return true;
    if (!session.dirty) return !session.error;
    if (!session.batch && !session.confirmed) {
      this.patchSession(sessionId, (s) => ({ ...s, dirty: false, error: null }));
      return true;
    }
    const snapshotView = this.state.sessions[sessionId];
    const request = buildSaveRequest(snapshotView);
    this.patchSession(sessionId, (s) => ({ ...s, syncing: true }));
    const run = (async () => {
      try {
        let response;
        if (request.items.length === 0) {
          if (!snapshotView.confirmed) response = { ok: true, batch: null, revision: 0 };
          else response = await this.api.deletePending({ sessionId, expectedRevision: request.expectedRevision, ...request.id ? { id: request.id } : {} });
        } else {
          response = await this.api.savePending(request);
        }
        this.patchSession(sessionId, (s) => reduceSaveSuccess({ ...s, syncing: false }, response, request.items));
        return true;
      } catch (error) {
        if (error instanceof ConflictError) {
          this.patchSession(sessionId, (s) => ({ ...reduceConflict(s, error.latest), syncing: false }));
          this.toast("error", this.t("toast.conflict"));
        } else {
          const kind = request.items.length === 0 ? "clear" : "save";
          const message = describeError(error, this.t);
          this.patchSession(sessionId, (s) => ({ ...reduceSyncFailure({ ...s, syncing: false }, { kind, message }), syncing: false }));
          this.toast("error", this.t("toast.saveFailed", { reason: message }));
        }
        return false;
      }
    })();
    this.inflight.set(sessionId, run);
    let ok = false;
    try {
      ok = await run;
    } finally {
      this.inflight.delete(sessionId);
    }
    if (ok) {
      const latest = this.state.sessions[sessionId];
      if (latest?.dirty && !latest.error) return await this.syncNow(sessionId);
    }
    return ok;
  }
  lastSessionError(sessionId) {
    const err = this.state.sessions[sessionId]?.error;
    return err?.message || this.t("errors.unknown");
  }
  // ------------------------------------------------------------------ pending mutations
  commitItems(sessionId, items) {
    this.patchSession(sessionId, (s) => reduceLocalItems(s, items, { now: this.now(), makeBatchId: this.makeId }));
  }
  async deleteItem(itemId) {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const session = this.state.sessions[sessionId];
    const items = pendingItems(session);
    if (!items.some((i) => i.id === itemId)) return false;
    const editor = this.state.editor;
    if (editor?.itemId === itemId) await this.clearPreview();
    this.commitItems(sessionId, items.filter((i) => i.id !== itemId));
    const ok = await this.syncNow(sessionId);
    if (ok) {
      if (this.state.editor?.itemId === itemId) this.patch({ editor: null, replyDraft: null });
      if (this.state.highlightPinId === itemId) this.patch({ highlightPinId: null });
      this.refreshPinsSoon();
      this.updateChipSeqs();
    } else if (this.state.editor && this.state.editor.adjust && hasAdjustChanges(this.state.editor.adjust)) {
      void this.applyAdjustPreview();
    }
    return ok;
  }
  async clearPending(sessionId) {
    const session = this.state.sessions[sessionId];
    if (!session || !session.batch) return true;
    if (this.state.editor && this.state.activeSessionId === sessionId) await this.clearPreview();
    this.patch({ editor: null, replyDraft: null, hover: null, drag: null });
    this.commitItems(sessionId, []);
    const ok = await this.syncNow(sessionId);
    if (ok) {
      this.patch({ pins: {}, highlightPinId: null, highlightRect: null });
      this.toast("info", this.t("attachment.cleared"));
    } else {
      this.toast("error", this.t("toast.clearFailed", { reason: this.lastSessionError(sessionId) }));
    }
    this.updateChipSeqs();
    return ok;
  }
  async discardAll() {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return;
    const ok = await this.clearPending(sessionId);
    if (ok) this.toast("info", this.t("toast.discardDone"));
  }
  // ------------------------------------------------------------------ settings / health / sites
  async loadSettings() {
    this.patch({ settingsLoading: true });
    try {
      const settings = normalizeSettings(await this.api.getSettings());
      this.patch({ settings, settingsLoading: false, settingsError: null });
    } catch (error) {
      this.patch({ settingsLoading: false, settingsError: describeError(error, this.t) });
    }
  }
  async updateSettings(patch) {
    const previous = this.state.settings;
    const optimistic = normalizeSettings({ ...previous, ...patch });
    this.patch({ settings: optimistic, settingsError: null });
    try {
      const next = normalizeSettings(await this.api.putSettings(patch));
      this.patch({ settings: next, settingsError: null });
      return true;
    } catch (error) {
      this.patch({ settings: previous, settingsError: this.t("settings.saveFailed") });
      this.toast("error", this.t("settings.saveFailed"));
      void error;
      return false;
    }
  }
  async loadSites() {
    this.patch({ sitesLoading: true, sitesError: null });
    try {
      const sites = await this.api.getSites(this.state.activeSessionId ?? void 0);
      this.patch({ sites, sitesLoading: false });
      this.refreshSiteState();
    } catch (error) {
      this.patch({ sitesLoading: false, sitesError: describeError(error, this.t) });
    }
  }
  async loadHealth() {
    try {
      const health = await this.api.getHealth();
      this.patch({ health: { storage: health.storage, version: health.version } });
    } catch (error) {
      this.patch({ health: { error: describeError(error, this.t) } });
    }
  }
  updateSitesList(site) {
    this.store.update((s) => {
      const idx = s.sites.findIndex((x) => x.origin === site.origin);
      const sites = idx >= 0 ? s.sites.map((x, i) => i === idx ? site : x) : [...s.sites, site];
      return { ...s, sites };
    });
    this.refreshSiteState();
  }
  async setSiteEnabled(originInput, enabled) {
    let origin;
    try {
      origin = normalizeOrigin(originInput);
    } catch {
      return false;
    }
    const prev = this.state.site;
    if (prev && prev.origin === origin) this.patch({ site: { ...prev, busy: true } });
    try {
      const site = await this.api.putSite({ origin, enabled });
      const currentSite = this.state.site;
      if (currentSite && currentSite.origin === origin) this.patch({ site: { ...currentSite, busy: false } });
      this.updateSitesList(site);
      if (!enabled) {
        await this.removeSiteBridgeFromPage();
        this.toast("info", this.t("toast.siteRevoked"));
      } else {
        await this.installSiteBridgeAndRead();
      }
      return true;
    } catch (error) {
      if (prev) this.patch({ site: { ...prev, busy: false } });
      this.toast("error", this.t("settings.siteSaveFailed") + ": " + describeError(error, this.t));
      return false;
    }
  }
  siteDeclaration() {
    const site = this.state.site;
    if (!site?.authorized) return null;
    return site.declaration;
  }
  refreshSiteState() {
    const surface = this.state.surface;
    let origin = null;
    if (surface?.kind === "browser" && surface.page) origin = originOfUrl(surface.page.url);
    if (!origin) {
      if (this.state.site) this.patch({ site: null });
      return;
    }
    const match = matchSite(this.state.sites, origin);
    const declaration = match?.authorized ? match.declaration ?? null : null;
    const prev = this.state.site;
    const prevMode = prev && prev.origin === origin ? prev.activeModeId : null;
    const activeModeId = prevMode && declaration && siteModes(declaration).some((m) => m.id === prevMode) ? prevMode : null;
    const next = {
      origin,
      authorized: Boolean(match?.authorized),
      declaration,
      activeModeId,
      activeObjectId: null,
      busy: prev && prev.origin === origin ? Boolean(prev.busy) : false
    };
    if (!sameSite(prev, next)) this.patch({ site: next });
  }
  async installSiteBridgeAndRead() {
    if (this.siteBridgeBusy) return;
    const surface = this.state.surface;
    const site = this.state.site;
    if (!site?.authorized || surface?.kind !== "browser" || !this.browser.connected) return;
    this.siteBridgeBusy = true;
    try {
      const installed = await this.browser.exec("installSiteBridge");
      if (!installed) return;
      this.siteBridgeInstalled = true;
      let raw = null;
      try {
        raw = await this.browser.exec("getSiteDeclaration");
      } catch {
        raw = null;
      }
      if (raw) {
        const declaration = sanitizeSiteDeclaration(raw);
        const auth = this.state.sites.find((s) => s.origin === site.origin);
        if (JSON.stringify(auth?.declaration ?? null) !== JSON.stringify(declaration)) {
          try {
            const saved = await this.api.putSiteDeclaration({ origin: site.origin, declaration });
            this.updateSitesList(saved);
            return;
          } catch (error) {
            this.toast("error", this.t("settings.siteSaveFailed") + ": " + describeError(error, this.t));
          }
        }
      }
      this.refreshSiteState();
    } catch (error) {
      if (!(error instanceof Error && /missing|execute/i.test(error.message))) {
      }
    } finally {
      this.siteBridgeBusy = false;
    }
  }
  async removeSiteBridgeFromPage() {
    if (this.state.surface?.kind !== "browser" || !this.browser.connected) return;
    try {
      await this.browser.exec("removeSiteBridge");
    } catch {
    }
    this.siteBridgeInstalled = false;
  }
  selectSiteMode(modeId) {
    const site = this.state.site;
    const declaration = this.siteDeclaration();
    if (!site?.authorized || !declaration) return;
    if (modeId !== null && !siteModes(declaration).some((m) => m.id === modeId)) return;
    this.patch({ site: { ...site, activeModeId: modeId }, hover: null });
  }
  async selectSiteObject(objectId) {
    const site = this.state.site;
    const declaration = this.siteDeclaration();
    if (!site?.authorized || !declaration) return;
    const object = findSiteObject(declaration, objectId);
    if (!object) return;
    try {
      const res = await this.callProbe("describe", object.selector);
      if (!res?.found || !res.target) {
        this.toast("error", this.t("mode.siteObjectMissing", { label: object.label || object.id }));
        return;
      }
      await this.openElementEditor(res.target, {
        siteOrigin: site.origin,
        extensionId: declaration.id,
        ...declaration.label ? { label: declaration.label } : {},
        objectId: object.id
      });
    } catch {
      this.toast("error", this.t("mode.siteObjectMissing", { label: object.label || object.id }));
    }
  }
  // ------------------------------------------------------------------ surface discovery
  updateToolbar(host) {
    const mode = this.state.mode;
    if (!host || !host.isConnected) {
      this.toolbar.detach();
      this.toolbarHostEl = null;
      if (this.state.toolbarFallback) this.patch({ toolbarFallback: false });
      return;
    }
    const isWebview = host.tagName.toLowerCase() === "webview";
    const labels = isWebview ? { label: this.t("tool.annotate"), title: this.t(mode === "annotate" ? "tool.exit" : "tool.enter"), disabled: false } : { label: this.t("tool.annotate"), title: this.t("tool.unsupported"), disabled: true };
    if (this.toolbarHostEl !== host || this.toolbar.current === "none") {
      this.toolbarHostEl = host;
      this.toolbar.attach(host, labels, () => {
        void this.toggleMode();
      });
    }
    this.toolbar.update(labels, mode === "annotate", host);
    const fallback = this.toolbar.current === "floating";
    if (fallback !== this.state.toolbarFallback) {
      this.patch({ toolbarFallback: fallback });
      if (fallback) this.toast("info", this.t("tool.toolbarFallback"));
    }
  }
  findToolbarHost(sessionId) {
    const webview = discoverWebview(sessionId);
    if (webview) return webview;
    let candidates = [];
    try {
      candidates = Array.from(document.querySelectorAll('webview[data-sidebar-browser-frame="webview"]'));
    } catch {
      candidates = [];
    }
    const scoped = sessionId ? candidates.filter((el) => Boolean(el.closest('[data-sidebar-right-session="' + sessionId.replace(/"/g, '\\"') + '"]'))) : candidates;
    const visible2 = scoped.find((el) => elementVisible(el, 40)) ?? scoped[0];
    if (visible2) return visible2;
    if (!this.browserSupportedFlag) return discoverWebIframe();
    return null;
  }
  applyGeometryToPins(dx, dy, nextSurface) {
    const current = this.state.pins;
    if (!nextSurface || Object.keys(current).length === 0) return;
    const clip = nextSurface.visibleRect ?? nextSurface.rect;
    let changed = false;
    const pins = {};
    for (const [id, pin] of Object.entries(current)) {
      let rect = pin.rect;
      let rects = pin.rects;
      if (dx !== 0 || dy !== 0) {
        if (rect) {
          rect = { ...rect, x: rect.x + dx, y: rect.y + dy };
          changed = true;
        }
        if (rects) {
          rects = rects.map((r) => ({ ...r, x: r.x + dx, y: r.y + dy }));
          changed = true;
        }
      }
      let visible2 = pin.visible;
      if (pin.anchorState === "ok" && rect) {
        visible2 = Boolean(intersectRect(rect, clip)) || Boolean(rects?.some((r) => Boolean(intersectRect(r, clip))));
      } else {
        visible2 = false;
      }
      if (visible2 !== pin.visible) changed = true;
      const nextPin = { rect, anchorState: pin.anchorState, visible: visible2 };
      if (rects) nextPin.rects = rects;
      pins[id] = nextPin;
    }
    if (changed) this.patch({ pins });
  }
  /** Synchronous surface discovery, throttled by scheduleSurfaceRefresh. */
  refreshSurface() {
    if (this.disposed) return;
    if (typeof document === "undefined") return;
    const seq = ++this.surfaceSeq;
    const sessionId = this.state.activeSessionId;
    const supported = isWebviewSupported();
    this.browserSupportedFlag = supported;
    if (supported !== this.state.browserSupported) this.patch({ browserSupported: supported });
    const prevSurfaceRef = this.state.surface;
    let webviewEl = discoverWebview(sessionId);
    if (webviewEl && !this.sidebarAllows(webviewEl)) webviewEl = null;
    const toolbarHost = this.findToolbarHost(sessionId);
    const discovery = this.artifacts.discover(sessionId);
    let unsupported = discovery.unsupported ?? null;
    let nextSurface = null;
    let nextKey = null;
    if (!supported) {
      const previewRect = discovery.info ? this.artifacts.rectOf(discovery.info) : null;
      if (previewRect) {
        unsupported = { reasonKey: "pins.unsupportedWeb", rect: previewRect, title: discovery.info?.title || "" };
      } else if (discovery.unsupported) {
        unsupported = { reasonKey: "pins.unsupportedWeb", rect: discovery.unsupported.rect, title: discovery.unsupported.title };
      }
    } else if (webviewEl) {
      this.browser.attach(webviewEl);
      const prev = this.state.surface;
      const prevPage = prev?.kind === "browser" && prev.page ? prev.page : null;
      const visibleRect = this.clippedVisibleRect(webviewEl);
      if (visibleRect) {
        nextSurface = { kind: "browser", rect: webviewRect(webviewEl), visibleRect, available: this.browserProbeReady, probeReady: this.browserProbeReady, page: prevPage };
        nextKey = nextSurface.page ? browserSurfaceKey(sessionId ?? "", nextSurface.page.url, nextSurface.page.documentId) : null;
      }
    } else if (discovery.info && this.sidebarAllows(discovery.info.container)) {
      const info = discovery.info;
      if (info.kind === "html") {
        const iframe = info.html?.iframe ?? (info.previewEl instanceof HTMLIFrameElement ? info.previewEl : null);
        if (iframe) {
          const cached = this.htmlPageMeta.get(iframe);
          if (cached) this.applyHtmlMeta(info, cached);
        }
        if (prevSurfaceRef?.kind !== "artifact" || prevSurfaceRef.info.kind !== "html" || prevSurfaceRef.info.previewEl !== info.previewEl) {
          this.htmlProbeReady = false;
          this.htmlProbeFailedFrame = null;
        }
      }
      const rect = this.artifacts.rectOf(info);
      const visibleRect = this.clippedVisibleRect(info.previewEl);
      if (visibleRect) {
        let available = true;
        let reason;
        if (!info.resourceAddress && !info.filePath) {
          available = false;
          reason = "artifacts.noSource";
        }
        if (info.kind === "html") {
          const mode = this.artifacts.htmlMode(info);
          info.htmlMode = mode;
          if (mode === "static") {
            available = false;
            reason = "artifacts.htmlStatic";
          } else if (mode === "opaque") {
            available = false;
            reason = "artifacts.htmlOpaque";
          } else if (this.htmlProbeFailedFrame === info.previewEl && typeof performance !== "undefined" && performance.now() < this.htmlProbeRetryAt) {
            available = false;
            reason = "artifacts.probeLost";
          }
        }
        nextSurface = {
          kind: "artifact",
          info,
          rect,
          visibleRect,
          available,
          ...reason ? { unavailableReason: reason } : {}
        };
        nextKey = artifactSurfaceKey(sessionId ?? "", info.resourceAddress, info.filePath, info.tabId || info.title, info.viewKey);
        unsupported = null;
      }
    }
    if (nextSurface?.kind === "browser" && nextSurface.page === null) {
      const prev = this.state.surface;
      if (prev?.kind === "browser" && prev.page) nextSurface.page = prev.page;
    }
    const prevSurface = this.state.surface;
    const identityChanged = !sameSurfaceIdentity(prevSurface, nextSurface);
    const metaChanged = !sameSurface(prevSurface, nextSurface) || !rectsEqual(prevSurface?.rect ?? null, nextSurface?.rect ?? null);
    if (identityChanged) {
      if (prevSurface) this.beginSurfaceInvalidation(prevSurface, true);
      this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: unsupported });
      this.observeSurface(nextSurface);
      if (nextSurface?.kind === "browser" && this.state.mode === "annotate") this.browserProbeReady = Boolean(nextSurface.probeReady);
      this.updateToolbar(toolbarHost);
      this.syncPinTimer();
      if (nextSurface) this.refreshPinsSoon();
    } else if (metaChanged) {
      const dx = prevSurface && nextSurface ? nextSurface.rect.x - prevSurface.rect.x : 0;
      const dy = prevSurface && nextSurface ? nextSurface.rect.y - prevSurface.rect.y : 0;
      this.patch({ surface: nextSurface, surfaceKey: nextKey, unsupportedPreview: unsupported });
      this.applyGeometryToPins(dx, dy, nextSurface);
      this.observeSurface(nextSurface);
      this.schedulePinsRefresh(60);
      this.updateToolbar(toolbarHost);
      this.syncPinTimer();
    } else {
      if (this.state.unsupportedPreview === null !== (unsupported === null)) {
        this.patch({ unsupportedPreview: unsupported });
      }
      this.updateToolbar(toolbarHost);
    }
    if (seq === this.surfaceSeq) {
      if (nextSurface?.kind === "browser" && webviewEl && (!this.browserProbeReady || !nextSurface.page)) void this.syncBrowserPage(webviewEl);
      if (nextSurface?.kind === "artifact" && nextSurface.info.kind === "html" && nextSurface.info.htmlMode !== "static" && nextSurface.info.htmlMode !== "opaque") {
        const iframe = nextSurface.info.html?.iframe ?? (nextSurface.info.previewEl instanceof HTMLIFrameElement ? nextSurface.info.previewEl : null);
        const metaLoaded = Boolean(nextSurface.info.viewKey) || Boolean(iframe && this.htmlPageMeta.has(iframe));
        const retryReady = this.htmlProbeFailedFrame !== nextSurface.info.previewEl || typeof performance === "undefined" || performance.now() >= this.htmlProbeRetryAt;
        if ((!this.htmlProbeReady || !metaLoaded) && retryReady) void this.prepareHtmlSurface(nextSurface.info);
      }
      this.refreshSiteState();
      this.syncPinTimer();
    }
  }
  observeSurface(surface) {
    const el = surface == null ? null : surface.kind === "browser" ? this.browser.el : surface.info.previewEl;
    const container = surface?.kind === "artifact" ? surface.info.container : null;
    if (this.observedSurfaceEl === el && this.observedSurfaceContainer === container) return;
    try {
      this.surfaceResizeObserver?.disconnect();
    } catch {
    }
    this.observedSurfaceEl = el;
    this.observedSurfaceContainer = container;
    if (el && typeof ResizeObserver !== "undefined") {
      this.surfaceResizeObserver = new ResizeObserver(() => this.scheduleSurfaceRefresh());
      try {
        this.surfaceResizeObserver.observe(el);
      } catch {
      }
      if (container && container !== el) {
        try {
          this.surfaceResizeObserver.observe(container);
        } catch {
        }
      }
    }
  }
  async syncBrowserPage(webviewEl) {
    const seq = ++this.pageSeq;
    const sessionId = this.state.activeSessionId;
    let info = null;
    try {
      if (!this.browserProbeReady) {
        const ok = await this.browser.injectProbe();
        if (seq !== this.pageSeq) return;
        this.browserProbeReady = ok;
        if (!ok) {
          if (this.state.surface?.kind === "browser") this.patch({ surface: { ...this.state.surface, available: false, probeReady: false, unavailableReason: "pins.injectFailed" }, injectFailed: true });
          return;
        }
      }
      const raw = await this.browser.exec("getPageInfo");
      if (seq !== this.pageSeq || sessionId !== this.state.activeSessionId) return;
      if (!raw || !raw.url) return;
      info = {
        url: raw.url,
        title: raw.title || "",
        documentId: raw.documentId || "",
        theme: raw.theme === "dark" ? "dark" : "light",
        dpr: raw.dpr || 1,
        viewport: {
          width: raw.viewport?.width || 0,
          height: raw.viewport?.height || 0,
          scrollX: raw.viewport?.scrollX || 0,
          scrollY: raw.viewport?.scrollY || 0
        }
      };
      const prev = this.state.surface;
      if (!prev || prev.kind !== "browser" || this.browser.el !== webviewEl) return;
      const key = browserSurfaceKey(sessionId ?? "", info.url, info.documentId);
      const prevKey = this.state.surfaceKey;
      const nextSurface = { ...prev, page: info, available: true, probeReady: true, unavailableReason: void 0 };
      const changedIdentity = Boolean(prevKey && prevKey !== key);
      if (changedIdentity) {
        this.beginSurfaceInvalidation(prev, true);
        this.patch({ surface: nextSurface, surfaceKey: key, injectFailed: false, unsupportedPreview: null });
        this.observeSurface(nextSurface);
        this.updateToolbar(this.toolbarHostEl);
      } else {
        this.patch({ surface: nextSurface, surfaceKey: key, injectFailed: false });
      }
      this.refreshSiteState();
      if (this.state.site?.authorized) void this.installSiteBridgeAndRead();
      this.refreshPinsSoon();
    } catch {
      if (seq !== this.pageSeq) return;
      this.browserProbeReady = false;
      if (this.state.surface?.kind === "browser") {
        this.patch({ surface: { ...this.state.surface, available: false, probeReady: false, unavailableReason: "pins.injectFailed" }, injectFailed: true });
      }
    }
  }
  async ensureHtmlProbe(info) {
    await this.prepareHtmlSurface(info);
  }
  handleBrowserReady() {
    this.browserProbeReady = false;
    void (async () => {
      const ok = await this.browser.injectProbe();
      this.browserProbeReady = ok;
      this.scheduleSurfaceRefresh();
      if (ok) {
        this.refreshSurface();
        if (this.state.surface?.kind === "browser") {
          await this.syncBrowserPage(this.browser.el);
        }
      }
    })();
  }
  handleBrowserPageChanged() {
    this.browserProbeReady = false;
    this.htmlProbeReady = false;
    this.siteBridgeInstalled = false;
    if (this.state.mode === "annotate") void this.exitMode();
    else if (this.state.editor) void this.closeEditor();
    this.scheduleSurfaceRefresh();
  }
  scheduleSurfaceRefresh() {
    if (this.disposed || this.refreshRaf) return;
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn) => setTimeout(fn, 16);
    this.refreshRaf = raf(() => {
      this.refreshRaf = 0;
      this.refreshSurface();
    });
  }
  // ------------------------------------------------------------------ mode / submode
  setSubMode(subMode) {
    const surface = this.state.surface;
    if (surface?.kind === "artifact") {
      const k = surface.info.kind;
      if ((k === "pdf" || k === "office" || k === "excel") && subMode !== "text") return;
      if (k === "image") return;
    }
    this.patch({ subMode, hover: null });
  }
  setImageTool(tool) {
    this.patch({ imageTool: tool, hover: null });
  }
  async enterMode() {
    const surface = this.state.surface;
    if (!surface) {
      this.toast("info", this.t("tool.noPage"));
      return false;
    }
    if (surface.kind === "artifact" && !surface.available) {
      this.toast("info", this.t(surface.unavailableReason || "tool.noPage"));
      return false;
    }
    if (surface.kind === "browser") {
      if (!this.browser.connected || !this.browser.el) {
        this.toast("error", this.t("pins.noWebview"));
        return false;
      }
      if (!surface.page) await this.syncBrowserPage(this.browser.el);
      const ok = await this.browser.injectProbe();
      if (!ok) {
        this.browserProbeReady = false;
        this.patch({ injectFailed: true });
        this.toast("error", this.t("toast.injectFailed"));
        return false;
      }
      this.browserProbeReady = true;
      const cur = this.state.surface;
      if (!cur || cur.kind !== "browser" || !cur.page) {
        await this.syncBrowserPage(this.browser.el);
      }
      const latest = this.state.surface;
      if (!latest || latest.kind !== "browser" || !latest.page) {
        this.toast("error", this.t("pins.noWebview"));
        return false;
      }
      this.patch({ surface: { ...latest, available: true, probeReady: true, unavailableReason: void 0 } });
      try {
        await this.browser.exec("setPickingActive", true);
      } catch {
      }
    } else {
      const info = surface.info;
      if (!info.resourceAddress && !info.filePath) {
        this.toast("error", this.t("artifacts.noSource"));
        return false;
      }
      if (info.kind === "html") {
        const ok = await this.prepareHtmlSurface(info);
        if (!ok) {
          this.toast("error", this.t("artifacts.probeLost"));
          return false;
        }
        this.htmlProbeReady = true;
      }
    }
    const finalSurface = this.state.surface;
    if (!finalSurface) return false;
    if (finalSurface.kind === "artifact" && finalSurface.info.kind === "html" && !finalSurface.info.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return false;
    }
    this.patch({
      mode: "annotate",
      subMode: surfaceDefaultSubMode(finalSurface),
      imageTool: "region",
      paused: false,
      hover: null,
      drag: null,
      editor: null,
      replyDraft: null,
      surfaceNotice: null,
      surfaceKey: this.currentSurfaceKey()
    });
    this.afterModeChanged();
    return true;
  }
  async exitMode() {
    if (this.state.mode !== "annotate") return;
    const oldSurface = this.state.surface;
    this.hoverSeq++;
    this.editorSeq++;
    this.patch({ mode: "off", paused: false, hover: null, drag: null, editor: null, replyDraft: null, subMode: "element" });
    await this.clearPreviewOn(oldSurface);
    if (oldSurface?.kind === "browser" && this.browser.connected) {
      try {
        await this.browser.exec("setPickingActive", false);
      } catch {
      }
    }
    this.syncPinTimer();
    this.updateToolbar(this.toolbarHostEl);
    this.refreshPinsSoon();
  }
  async toggleMode() {
    if (this.state.mode === "annotate") await this.exitMode();
    else await this.enterMode();
  }
  setPaused(paused) {
    if (this.state.paused === paused) return;
    this.patch({ paused, ...paused ? { hover: null, drag: null } : {} });
  }
  togglePinsHidden() {
    const nextHidden = !this.state.pinsHidden;
    this.patch({ pinsHidden: nextHidden });
    this.syncPinTimer();
    if (!nextHidden) this.refreshPinsSoon();
  }
  setModeBarPos(pos, size) {
    if (pos === null) {
      this.patch({ modeBarPos: null });
      return;
    }
    if (typeof window === "undefined") return;
    const barSize = size ?? { width: 520, height: 48 };
    this.patch({ modeBarPos: clampFloatingPosition(pos, barSize, { width: window.innerWidth, height: window.innerHeight }, 6) });
  }
  afterModeChanged() {
    this.syncPinTimer();
    this.refreshPinsSoon();
    this.updateToolbar(this.toolbarHostEl);
    if (this.state.site?.authorized) void this.installSiteBridgeAndRead();
  }
  currentSurfaceKey() {
    const s = this.state;
    const sessionId = s.activeSessionId;
    if (!sessionId || !s.surface) return null;
    if (s.surface.kind === "browser") {
      return s.surface.page ? browserSurfaceKey(sessionId, s.surface.page.url, s.surface.page.documentId) : null;
    }
    return artifactSurfaceKey(sessionId, s.surface.info.resourceAddress, s.surface.info.filePath, s.surface.info.tabId || s.surface.info.title, s.surface.info.viewKey);
  }
  // ------------------------------------------------------------------ probe helpers
  async callProbeOn(surface, method, ...args) {
    if (!surface) throw new Error("no-surface");
    if (surface.kind === "browser") return await this.browser.exec(method, ...args);
    if (surface.info.kind === "html") {
      try {
        return await this.artifacts.execHtml(surface.info, method, ...args);
      } catch (error) {
        const message = error instanceof Error ? error.message : "";
        if (/probe-missing|no-html-frame|bridge-timeout|bridge-post-failed|bridge-reloaded|bridge-disposed/.test(message)) {
          const ok = await this.artifacts.ensureHtmlProbe(surface.info, true);
          if (ok) {
            const iframe = surface.info.html?.iframe ?? (surface.info.previewEl instanceof HTMLIFrameElement ? surface.info.previewEl : null);
            if (iframe) void this.handleHtmlViewChanged(iframe);
            return await this.artifacts.execHtml(surface.info, method, ...args);
          }
        }
        throw error;
      }
    }
    throw new Error("surface-not-probe");
  }
  async callProbe(method, ...args) {
    return await this.callProbeOn(this.state.surface, method, ...args);
  }
  async clearPreviewOn(surface) {
    if (!surface) return;
    try {
      await this.callProbeOn(surface, "clearPreview");
    } catch {
    }
  }
  async probeInfoFor(surface) {
    if (!surface) return null;
    try {
      const raw = await this.callProbeOn(surface, "getPageInfo");
      if (!raw || !raw.url) return null;
      const out = {
        url: raw.url,
        title: raw.title || "",
        documentId: raw.documentId || "",
        theme: raw.theme === "dark" ? "dark" : "light",
        dpr: raw.dpr || 1,
        viewport: {
          width: raw.viewport?.width || 0,
          height: raw.viewport?.height || 0,
          scrollX: raw.viewport?.scrollX || 0,
          scrollY: raw.viewport?.scrollY || 0
        }
      };
      if (typeof raw.route === "string" && raw.route) out.route = raw.route;
      if (typeof raw.viewKey === "string" && raw.viewKey) out.viewKey = raw.viewKey.slice(0, 200);
      if (typeof raw.viewLabel === "string" && raw.viewLabel) out.viewLabel = raw.viewLabel.slice(0, 200);
      return out;
    } catch {
      return null;
    }
  }
  probeInfo() {
    return this.probeInfoFor(this.state.surface);
  }
  toHost(rect) {
    const surface = this.state.surface;
    if (!surface) return rect;
    return pageToHost(rect, surface.rect);
  }
  pageMetadata(surface, page) {
    const out = {};
    const url = surface.kind === "browser" ? page?.url || "" : page?.route || surface.info.pageUrl || surface.info.filePath || surface.info.resourceAddress || "";
    if (url) out.pageUrl = url;
    const title = page?.title || (surface.kind === "artifact" ? surface.info.title : "");
    if (title) out.pageTitle = title;
    if (page?.documentId) out.documentId = page.documentId;
    if (page?.theme) out.theme = page.theme;
    if (page?.dpr) out.dpr = page.dpr;
    if (page?.viewport) out.viewport = page.viewport;
    if (surface.kind === "artifact") {
      const info = surface.info;
      const artifact = { kind: "html" };
      if (info.filePath) artifact.filePath = info.filePath;
      if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
      artifact.mimeType = "text/html";
      const viewKey = page?.viewKey || info.viewKey;
      if (viewKey) artifact.viewKey = viewKey;
      const viewLabel = page?.viewLabel || info.viewLabel;
      if (viewLabel) artifact.viewLabel = viewLabel;
      out.artifact = artifact;
    }
    return out;
  }
  // ------------------------------------------------------------------ pointer / selection
  surfaceLocal(hostX, hostY) {
    const surface = this.state.surface;
    if (!surface) return { x: hostX, y: hostY };
    return { x: hostX - surface.rect.x, y: hostY - surface.rect.y };
  }
  hoverAt(hostX, hostY) {
    this.lastPointer = { x: hostX, y: hostY };
    if (this.state.mode !== "annotate" || this.state.paused || this.state.editor) {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    const surface = this.state.surface;
    if (!surface || !isPointerCaptureSurface(surface)) {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    if (surface.kind === "artifact" && surface.info.kind === "image") {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    if (this.state.subMode === "text") {
      if (this.state.hover) this.patch({ hover: null });
      return;
    }
    const local = this.surfaceLocal(hostX, hostY);
    const seq = ++this.hoverSeq;
    const epoch = this.surfaceEpoch;
    const declaration = this.siteDeclaration();
    const selectors = declaration && this.state.site?.activeModeId ? modeSelectors(declaration, this.state.site.activeModeId) : null;
    void (async () => {
      try {
        let target = null;
        let siteModeId;
        if (selectors && selectors.length > 0 && surface.kind === "browser") {
          const res = await this.callProbeOn(surface, "hitTestMode", selectors, local.x, local.y);
          if (seq !== this.hoverSeq || epoch !== this.surfaceEpoch) return;
          if (res?.matched && res.target) {
            target = res.target;
            siteModeId = this.state.site?.activeModeId ?? void 0;
          }
        } else {
          const res = await this.callProbeOn(surface, "hitTest", local.x, local.y);
          if (seq !== this.hoverSeq || epoch !== this.surfaceEpoch) return;
          if (res?.crossOrigin) {
            this.patch({ hover: res.target ? { target: res.target, rect: this.toHost(res.target.rect), label: this.t("pins.crossOrigin"), crossOrigin: true } : null });
            return;
          }
          if (res?.found && res.target) target = res.target;
        }
        if (!target) {
          this.patch({ hover: null });
          return;
        }
        const label = target.ariaName || target.text || target.selector || target.tag;
        this.patch({ hover: { target, rect: this.toHost(target.rect), label }, ...siteModeId ? {} : {} });
      } catch {
        if (seq === this.hoverSeq && epoch === this.surfaceEpoch) this.patch({ hover: null });
      }
    })();
  }
  scheduleHover(hostX, hostY) {
    this.lastPointer = { x: hostX, y: hostY };
    if (this.hoverRaf) return;
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn) => setTimeout(fn, 16);
    this.hoverRaf = raf(() => {
      this.hoverRaf = 0;
      const p = this.pendingHover;
      this.pendingHover = null;
      if (p) this.hoverAt(p.x, p.y);
    });
    this.pendingHover = { x: hostX, y: hostY };
  }
  pointerMove(hostX, hostY) {
    const drag = this.state.drag;
    if (!drag) {
      this.scheduleHover(hostX, hostY);
      return;
    }
    let dragging = drag.dragging;
    if (!dragging && isDragDistance(drag.start, { x: hostX, y: hostY })) dragging = true;
    const nextDrag = { ...drag, current: { x: hostX, y: hostY }, dragging };
    if (dragging && drag.mode === "pen") {
      const stroke = drag.stroke ? [...drag.stroke] : [];
      const last = stroke[stroke.length - 1];
      if (!last || Math.hypot(last.x - hostX, last.y - hostY) >= 1.5) stroke.push({ x: hostX, y: hostY });
      nextDrag.stroke = stroke;
    }
    this.patch({ drag: nextDrag });
    if (dragging && drag.mode === "text") {
      const surface = this.state.surface;
      if (surface) {
        const start = this.surfaceLocal(drag.start.x, drag.start.y);
        const end = this.surfaceLocal(hostX, hostY);
        void this.callProbe("selectTextBetweenPoints", start, end).catch(() => void 0);
      }
    }
  }
  pointerDown(hostX, hostY) {
    if (this.state.mode !== "annotate" || this.state.paused || this.state.editor) return;
    const surface = this.state.surface;
    if (!surface || !surface.available || !isPointerCaptureSurface(surface)) return;
    const dragMode = surface.kind === "artifact" && surface.info.kind === "image" ? this.state.imageTool === "pen" ? "pen" : "region" : this.state.subMode === "text" ? "text" : "region";
    this.patch({
      drag: { start: { x: hostX, y: hostY }, current: { x: hostX, y: hostY }, dragging: false, mode: dragMode, ...dragMode === "pen" ? { stroke: [{ x: hostX, y: hostY }] } : {} },
      hover: null
    });
  }
  cancelDrag() {
    if (this.state.drag) this.patch({ drag: null, hover: null });
  }
  async pointerUp(hostX, hostY) {
    const drag = this.state.drag;
    if (!drag) return;
    const surface = this.state.surface;
    this.patch({ drag: null });
    if (!surface || this.state.editor) return;
    const epoch = this.surfaceEpoch;
    const startLocal = { x: drag.start.x - surface.rect.x, y: drag.start.y - surface.rect.y };
    const endLocal = { x: hostX - surface.rect.x, y: hostY - surface.rect.y };
    try {
      if (drag.dragging) {
        if (drag.mode === "text") {
          try {
            await this.callProbeOn(surface, "selectTextBetweenPoints", startLocal, endLocal);
          } catch {
          }
          if (epoch !== this.surfaceEpoch) return;
          const sel = await this.callProbeOn(surface, "getSelection");
          if (epoch !== this.surfaceEpoch || !sel || !sel.selectedText) return;
          await this.openTextEditorFromSelection(sel);
        } else if (drag.mode === "pen") {
          if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
          await this.openImagePenEditor(surface, drag.stroke ?? [{ x: hostX, y: hostY }]);
        } else if (surface.kind === "artifact" && surface.info.kind === "image") {
          await this.openImageRegionEditor(surface, rectFromPoints(startLocal, endLocal));
        } else {
          const rect = rectFromPoints(startLocal, endLocal);
          if (rect.width < 2 || rect.height < 2) return;
          const res = await this.callProbeOn(surface, "elementsInRect", rect);
          if (epoch !== this.surfaceEpoch) return;
          await this.openRegionEditor(rect, res?.elements ?? []);
        }
        return;
      }
      if (surface.kind === "artifact" && surface.info.kind === "image") return;
      if (this.state.subMode !== "element") return;
      await this.pickElementAt(endLocal, surface);
    } catch (error) {
      this.toast("error", describeError(error, this.t));
    }
  }
  async pickElementAt(local, surface) {
    const epoch = this.surfaceEpoch;
    const declaration = this.siteDeclaration();
    const modeId = this.state.site?.activeModeId ?? null;
    const selectors = declaration && modeId ? modeSelectors(declaration, modeId) : null;
    if (selectors && selectors.length > 0 && surface.kind === "browser") {
      const res2 = await this.callProbeOn(surface, "hitTestMode", selectors, local.x, local.y);
      if (epoch !== this.surfaceEpoch) return;
      if (!res2?.matched || !res2.target) {
        this.toast("info", this.t("mode.siteModeEmpty"));
        return;
      }
      await this.openElementEditor(res2.target, {
        siteOrigin: this.state.site.origin,
        extensionId: declaration.id,
        ...declaration.label ? { label: declaration.label } : {},
        ...modeId ? { modeId } : {}
      });
      return;
    }
    const res = await this.callProbeOn(surface, "hitTest", local.x, local.y);
    if (epoch !== this.surfaceEpoch) return;
    if (!res || !res.found || !res.target) return;
    if (res.crossOrigin) {
      this.toast("info", this.t("pins.crossOrigin"));
      return;
    }
    await this.openElementEditor(res.target);
  }
  async openElementEditor(target, siteExtension) {
    const surface = this.state.surface;
    if (!surface) return;
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    const draft = {
      targetKind: "element",
      surfaceKind: surface.kind === "browser" ? "browser-element" : "html-element",
      target,
      label: target.ariaName || target.text || target.selector || target.tag,
      summary: (target.ariaName || target.text || target.selector || target.tag).slice(0, 120),
      anchorRect: this.toHost(target.rect),
      ...this.pageMetadata(surface, page)
    };
    if (page && !draft.documentId) draft.documentId = surface.kind === "browser" ? "doc" : "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    if (siteExtension) draft.siteExtension = siteExtension;
    await this.openEditor(draft);
  }
  async openRegionEditor(rectLocal, elements) {
    const surface = this.state.surface;
    if (!surface) return;
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    const included = elements.slice(0, LIMITS.includedElements);
    const target = included[0] ?? syntheticTarget(rectLocal, "region");
    const draft = {
      targetKind: "region",
      surfaceKind: surface.kind === "browser" ? "browser-region" : "html-region",
      target,
      areaRect: rectLocal,
      includedElements: included,
      label: this.t("editor.titleRegion"),
      summary: this.t("editor.regionSize", { w: Math.round(rectLocal.width), h: Math.round(rectLocal.height) }),
      anchorRect: this.toHost(rectLocal),
      ...this.pageMetadata(surface, page)
    };
    if (draft.surfaceKind.startsWith("html-") && !draft.documentId) draft.documentId = "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    await this.openEditor(draft);
  }
  async openTextEditorFromSelection(sel) {
    const surface = this.state.surface;
    if (!surface) return;
    if (sel.tooLong || sel.selectedText.length > LIMITS.selectedText) {
      this.toast("error", this.t("reply.tooLong", { max: LIMITS.selectedText }));
      return;
    }
    const epoch = this.surfaceEpoch;
    const page = await this.probeInfoFor(surface);
    if (epoch !== this.surfaceEpoch || this.state.surface !== surface) return;
    let target = null;
    if (sel.containerSelector) {
      try {
        const res = await this.callProbeOn(surface, "describe", sel.containerSelector, null, true);
        if (epoch !== this.surfaceEpoch) return;
        if (res?.found && res.target) target = res.target;
      } catch {
      }
    }
    const rects = Array.isArray(sel.rects) ? sel.rects.slice(0, 40) : [];
    const box = unionRects(rects) ?? target?.rect ?? { x: 0, y: 0, width: 1, height: 1 };
    if (!target) target = syntheticTarget(box, "text");
    const textAnchor = { selectedText: sel.selectedText };
    if (sel.prefix) textAnchor.prefix = sel.prefix;
    if (sel.suffix) textAnchor.suffix = sel.suffix;
    if (sel.containerSelector) textAnchor.containerSelector = sel.containerSelector;
    if (rects.length > 0) textAnchor.rects = rects;
    const draft = {
      targetKind: "text",
      surfaceKind: surface.kind === "browser" ? "browser-text" : "html-text",
      target,
      selectedText: sel.selectedText,
      textAnchor,
      label: this.t("editor.titleText"),
      summary: sel.selectedText.slice(0, 120),
      anchorRect: this.toHost(box),
      ...this.pageMetadata(surface, page)
    };
    if (draft.surfaceKind.startsWith("html-") && !draft.documentId) draft.documentId = "html";
    if (surface.kind === "artifact" && surface.info.kind === "html" && !draft.artifact?.viewKey) {
      this.toast("error", this.t("artifacts.viewUnknown"));
      return;
    }
    await this.openEditor(draft);
  }
  async openPdfSelection(info) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || this.state.editor || this.state.mode !== "annotate") return;
    const result = this.artifacts.readPdf(info);
    if (!result.ok) {
      if (this.artifacts.hasSelection(info)) this.toast("error", this.t(result.errorKey));
      return;
    }
    const data = result.data;
    if (data.tooLong) {
      this.toast("error", this.t("reply.tooLong", { max: LIMITS.selectedText }));
      return;
    }
    const rects = data.rects;
    const box = unionRects(rects) ?? { x: surface.rect.x + 12, y: surface.rect.y + 12, width: 1, height: 1 };
    const textAnchor = { selectedText: data.selectedText, pageNumber: data.pageNumber };
    if (data.prefix) textAnchor.prefix = data.prefix;
    if (data.suffix) textAnchor.suffix = data.suffix;
    if (rects.length > 0) textAnchor.rects = rects;
    const artifact = {
      kind: info.kind === "office" ? "office" : "pdf",
      pageNumber: data.pageNumber,
      ...data.pageCount > 0 ? { pageCount: data.pageCount } : {}
    };
    if (info.filePath) artifact.filePath = info.filePath;
    if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
    const kindKey = info.kind === "office" ? "artifacts.targetOffice" : "artifacts.targetPdf";
    const draft = {
      targetKind: "text",
      surfaceKind: info.kind === "office" ? "office-text" : "pdf-text",
      selectedText: data.selectedText,
      textAnchor,
      artifact,
      label: this.t("editor.titleText"),
      summary: this.t("artifacts.page", { n: data.pageNumber }) + " \xB7 " + data.selectedText.slice(0, 80),
      anchorRect: box
    };
    await this.openEditor(draft);
  }
  async openExcelSelection(info) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || this.state.editor || this.state.mode !== "annotate") return;
    const result = this.artifacts.readExcel(info);
    if (!result.ok) {
      if (this.artifacts.hasSelection(info)) this.toast("error", this.t(result.errorKey));
      return;
    }
    const data = result.data;
    const artifact = { kind: "excel", sheetName: data.sheetName, range: data.range };
    if (info.filePath) artifact.filePath = info.filePath;
    if (info.resourceAddress) artifact.resourceAddress = info.resourceAddress;
    const draft = {
      targetKind: "cell-range",
      surfaceKind: "excel-range",
      artifact,
      label: this.t("editor.titleCellRange"),
      summary: data.address,
      anchorRect: this.artifacts.excelSelectionRect(info) ?? { x: surface.rect.x + 12, y: surface.rect.y + 12, width: 1, height: 1 }
    };
    await this.openEditor(draft);
  }
  async openImagePenEditor(surface, strokeHost) {
    if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const geo = this.artifacts.imageGeometry(surface.info);
    if (!geo) {
      this.toast("error", this.t("artifacts.imageMissing"));
      return;
    }
    const sx = geo.naturalWidth / geo.contentBox.width;
    const sy = geo.naturalHeight / geo.contentBox.height;
    const points = strokeHost.map((p) => ({
      x: Math.max(0, Math.min(geo.naturalWidth, Math.round((p.x - geo.contentBox.x) * sx))),
      y: Math.max(0, Math.min(geo.naturalHeight, Math.round((p.y - geo.contentBox.y) * sy)))
    }));
    if (points.length < 2) return;
    let x1 = Infinity;
    let y1 = Infinity;
    let x2 = -Infinity;
    let y2 = -Infinity;
    for (const p of points) {
      x1 = Math.min(x1, p.x);
      y1 = Math.min(y1, p.y);
      x2 = Math.max(x2, p.x);
      y2 = Math.max(y2, p.y);
    }
    const imageRect = { x: Math.round(x1), y: Math.round(y1), width: Math.max(1, Math.round(x2 - x1)), height: Math.max(1, Math.round(y2 - y1)) };
    const artifact = {
      kind: "image",
      imageRect,
      naturalWidth: geo.naturalWidth,
      naturalHeight: geo.naturalHeight,
      strokes: [{ points, color: "#ef4444", width: 3 }]
    };
    if (surface.info.filePath) artifact.filePath = surface.info.filePath;
    if (surface.info.resourceAddress) artifact.resourceAddress = surface.info.resourceAddress;
    const display = imageDisplayRect(imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    await this.openEditor({
      targetKind: "region",
      surfaceKind: "image-region",
      artifact,
      strokes: artifact.strokes,
      label: this.t("editor.titleImage"),
      summary: this.t("editor.regionSize", { w: imageRect.width, h: imageRect.height }),
      anchorRect: display
    });
  }
  async openImageRegionEditor(surface, displayRectLocal) {
    if (surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const geo = this.artifacts.imageGeometry(surface.info);
    if (!geo) {
      this.toast("error", this.t("artifacts.imageMissing"));
      return;
    }
    let imageRect;
    try {
      const displayHost = { ...displayRectLocal, x: displayRectLocal.x + surface.rect.x, y: displayRectLocal.y + surface.rect.y };
      imageRect = screenRectToImageRect(displayHost, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    } catch {
      this.toast("info", this.t("toast.noSelection"));
      return;
    }
    const artifact = {
      kind: "image",
      imageRect,
      naturalWidth: geo.naturalWidth,
      naturalHeight: geo.naturalHeight
    };
    if (surface.info.filePath) artifact.filePath = surface.info.filePath;
    if (surface.info.resourceAddress) artifact.resourceAddress = surface.info.resourceAddress;
    const display = imageDisplayRect(imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight);
    await this.openEditor({
      targetKind: "region",
      surfaceKind: "image-region",
      artifact,
      label: this.t("editor.titleImage"),
      summary: this.t("editor.regionSize", { w: imageRect.width, h: imageRect.height }),
      anchorRect: display
    });
  }
  // ------------------------------------------------------------------ editor / adjust
  async openEditor(draft, options = {}) {
    const epoch = this.surfaceEpoch;
    const seq = ++this.editorSeq;
    if (this.state.editor) await this.clearPreviewOn(this.state.surface);
    if (this.disposed || epoch !== this.surfaceEpoch || seq !== this.editorSeq) return;
    const adjustResult = draft.target ? await this.readAdjustBase(draft) : null;
    if (this.disposed || epoch !== this.surfaceEpoch || seq !== this.editorSeq) return;
    let adjust = null;
    if (adjustResult) {
      adjust = createAdjustState(draft.target.selector, adjustResult.before, adjustResult.provenance);
      if (options.tweaks && options.tweaks.length > 0 && adjust) {
        const current = { ...adjust.current };
        for (const tweak of options.tweaks) {
          if (Object.prototype.hasOwnProperty.call(current, tweak.property)) current[tweak.property] = tweak.after;
        }
        adjust = { ...adjust, current, historyHistory: [adjust.before, current], index: 1 };
      }
    }
    const editor = {
      itemId: options.itemId ?? null,
      draft,
      surfaceKey: this.state.surfaceKey ?? "",
      comment: options.comment ?? "",
      adjust,
      adjustOpen: false,
      error: null,
      saving: false,
      anchorRect: draft.anchorRect
    };
    this.patch({ editor, hover: null, drag: null, replyDraft: null });
    if (adjust && hasAdjustChanges(adjust)) void this.applyAdjustPreview();
  }
  async readAdjustBase(draft) {
    const surface = this.state.surface;
    const selector = draft.target?.selector;
    if (!surface || !selector) return null;
    const supported = surface.kind === "browser" || surface.kind === "artifact" && surface.info.kind === "html";
    if (!supported) return null;
    if (draft.surfaceKind !== "browser-element" && draft.surfaceKind !== "html-element") return null;
    try {
      const res = await this.callProbe("getComputedStyles", selector, [...ADJUST_PROPERTY_IDS]);
      if (!res?.found || !res.styles) return null;
      const before = {};
      for (const id of ADJUST_PROPERTY_IDS) before[id] = typeof res.styles[id] === "string" ? res.styles[id] : "";
      before.text = typeof res.text === "string" ? res.text : "";
      return { before, provenance: res.provenance ?? {} };
    } catch {
      return null;
    }
  }
  setEditorComment(comment) {
    if (!this.state.editor) return;
    this.patchEditor({ comment: comment.slice(0, 4e3), error: null });
  }
  toggleEditorAdjust() {
    const editor = this.state.editor;
    if (!editor) return;
    if (!editor.adjust) {
      this.toast("info", this.t("editor.adjustUnsupported"));
      return;
    }
    this.patchEditor({ adjustOpen: !editor.adjustOpen });
  }
  async applyAdjustPreview() {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    const changes = previewChanges(editor.adjust);
    try {
      await this.callProbe("applyPreview", editor.adjust.selector, changes);
    } catch {
    }
  }
  setEditorAdjust(next) {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    if (next === editor.adjust) return;
    this.patchEditor({ adjust: next });
    void this.applyAdjustPreview();
  }
  adjustSet(property, value) {
    const editor = this.state.editor;
    if (!editor?.adjust) return;
    this.setEditorAdjust(setAdjustProperty(editor.adjust, property, value));
  }
  adjustUndo() {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(undoAdjust(editor.adjust));
  }
  adjustRedo() {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(redoAdjust(editor.adjust));
  }
  adjustResetProperty(property) {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(resetAdjustProperty(editor.adjust, property));
  }
  adjustResetAll() {
    const editor = this.state.editor;
    if (editor?.adjust) this.setEditorAdjust(resetAllAdjust(editor.adjust));
  }
  async clearPreview() {
    await this.clearPreviewOn(this.state.surface);
  }
  async closeEditor() {
    const editor = this.state.editor;
    if (!editor) return;
    if (editor.saving) return;
    await this.clearPreviewOn(this.state.surface);
    if (this.state.editor !== editor) return;
    this.patch({ editor: null, replyDraft: null, hover: null, drag: null });
  }
  async captureDraftScreenshot(draft) {
    if (draft.surfaceKind === "reply-text") return {};
    if (draft.surfaceKind.startsWith("browser-")) {
      const surface = this.state.surface;
      if (!surface || surface.kind !== "browser" || !this.browser.connected) return { error: "no-capture-api" };
      let sel = null;
      if (draft.targetKind === "region") sel = draft.areaRect ?? null;
      else if (draft.targetKind === "text") sel = unionRects(draft.textAnchor?.rects) ?? draft.target?.rect ?? null;
      else sel = draft.target?.rect ?? null;
      if (!sel || !draft.viewport) return { error: "no-target-rect" };
      const crop = cropScreenshotRect(sel, { width: draft.viewport.width, height: draft.viewport.height });
      if (!crop) return { error: "no-target-rect" };
      return await captureAndUploadScreenshot(this.browser, crop, (body) => this.api.uploadShot(body));
    }
    return { error: "artifact-preview" };
  }
  async saveEditor() {
    const editor = this.state.editor;
    const sessionId = this.state.activeSessionId;
    if (!editor || editor.saving || !sessionId) return false;
    const tweaks = editor.adjust ? buildTweaks(editor.adjust) : [];
    let comment;
    try {
      comment = validateComment(editor.comment, tweaks.length > 0);
    } catch (error) {
      const message = error instanceof Error && /too long|4000/i.test(error.message) ? this.t("editor.tooLong", { max: LIMITS.comment }) : this.t("editor.emptyError");
      this.patchEditor({ error: message });
      return false;
    }
    if (comment.length > LIMITS.comment) {
      this.patchEditor({ error: this.t("editor.tooLong", { max: LIMITS.comment }) });
      return false;
    }
    const epoch = this.surfaceEpoch;
    this.patchEditor({ saving: true, error: null });
    const shot = await this.captureDraftScreenshot(editor.draft);
    const stillEditing = () => Boolean(this.state.editor?.saving && this.state.editor.draft === editor.draft);
    if (this.disposed || epoch !== this.surfaceEpoch || !stillEditing()) return false;
    await this.clearPreviewOn(this.state.surface);
    if (this.disposed || epoch !== this.surfaceEpoch || !stillEditing()) return false;
    const session = this.state.sessions[sessionId] ?? createEmptySession(sessionId);
    const items = session.batch?.items ?? [];
    const existingIndex = editor.itemId ? items.findIndex((i) => i.id === editor.itemId) : -1;
    const existing = existingIndex >= 0 ? items[existingIndex] : void 0;
    const index = existingIndex >= 0 ? existingIndex : items.length;
    const now = this.now();
    let item;
    try {
      const draftItem = buildAnnotationItem({
        draft: editor.draft,
        sessionId,
        index,
        now,
        id: existing?.id ?? this.makeId(),
        comment,
        tweaks,
        ...shot.screenshot ? { screenshot: shot.screenshot } : {},
        ...shot.error ? { screenshotError: shot.error } : {},
        ...existing ? { existing } : {}
      });
      item = sanitizeAnnotationItem(draftItem, index, now);
    } catch (error) {
      this.patchEditor({ saving: false, error: error instanceof Error ? error.message : this.t("errors.unknown") });
      if (editor.adjust && hasAdjustChanges(editor.adjust)) void this.applyAdjustPreview();
      return false;
    }
    if (this.disposed || epoch !== this.surfaceEpoch || this.state.activeSessionId !== sessionId) return false;
    const nextItems = existingIndex >= 0 ? items.map((it, idx) => idx === existingIndex ? item : it) : [...items, item];
    this.commitItems(sessionId, nextItems);
    const ok = await this.syncNow(sessionId);
    if (ok) {
      this.patch({ editor: null, hover: null, drag: null, replyDraft: null });
      this.toast("success", this.t("toast.saved", { n: item.seq }));
      if (this.state.settings.highlightPins) this.flashPin(item.id);
      this.refreshPinsSoon();
      this.updateChipSeqs();
    } else {
      const conflict = this.state.sessions[sessionId]?.error?.kind === "conflict";
      this.patchEditor({ saving: false, error: conflict ? this.t("toast.conflict") : this.t("toast.saveFailed", { reason: this.lastSessionError(sessionId) }) });
      if (this.state.editor?.adjust && hasAdjustChanges(this.state.editor.adjust)) void this.applyAdjustPreview();
    }
    return ok;
  }
  async deleteEditorItem() {
    const editor = this.state.editor;
    if (!editor?.itemId) return false;
    const ok = await this.deleteItem(editor.itemId);
    return ok;
  }
  // ------------------------------------------------------------------ pins
  syncPinTimer() {
    const s = this.state;
    const session = s.activeSessionId ? s.sessions[s.activeSessionId] : void 0;
    const items = pendingItems(session);
    const surface = s.surface;
    const wants = Boolean(items.length > 0 && surface && !s.pinsHidden && (surface.kind === "browser" ? Boolean(surface.page) : surface.available));
    if (wants && !this.pinTimer && typeof setInterval === "function") {
      this.pinTimer = setInterval(() => {
        void this.refreshPins();
      }, 500);
    } else if (!wants) {
      if (this.pinTimer) {
        clearInterval(this.pinTimer);
        this.pinTimer = null;
      }
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
    }
  }
  refreshPinsSoon() {
    void this.refreshPins();
  }
  async refreshPins() {
    const seq = ++this.pinSeq;
    const epoch = this.surfaceEpoch;
    const s = this.state;
    if (s.pinsHidden) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const sessionId = s.activeSessionId;
    const surface = s.surface;
    const session = sessionId ? s.sessions[sessionId] : void 0;
    if (!sessionId || !surface || !session) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const allItems = pendingItems(session);
    if (allItems.length === 0) {
      if (Object.keys(s.pins).length > 0) this.patch({ pins: {} });
      return;
    }
    const onSurface = itemsOnSurface(allItems, sessionId, surface);
    const onSurfaceIds = new Set(onSurface.map((item) => item.id));
    const pins = {};
    const info = surface.kind === "artifact" ? surface.info : null;
    let excelSelection = null;
    let excelSelectionRect = null;
    if (info?.kind === "excel") {
      const res = this.artifacts.readExcel(info);
      if (res.ok) excelSelection = res.data;
      excelSelectionRect = this.artifacts.excelSelectionRect(info);
    }
    let excelFallbackIndex = 0;
    for (const item of allItems) {
      if (!onSurfaceIds.has(item.id)) {
        let anchorState = null;
        if (item.artifact && surface.kind === "artifact") {
          const fileMatch = artifactFileMatches(item, sessionId, surface.info.resourceAddress, surface.info.filePath);
          if (fileMatch) {
            if (surface.info.kind === "html" && item.artifact.kind === "html") {
              if (surface.info.viewKey) anchorState = "other-view";
            } else if (surface.info.kind === "excel" && item.artifact.kind === "excel") {
              if (surface.info.sheetName) anchorState = "other-sheet";
            } else {
              anchorState = "page-changed";
            }
          }
        } else if (item.surfaceKind.startsWith("browser-") && surface.kind === "browser" && surface.page) {
          const state = browserAnchorState(item, sessionId, surface.page.url, surface.page.documentId);
          if (state !== "ok") anchorState = state;
        }
        if (anchorState) pins[item.id] = { rect: null, anchorState, visible: false };
        continue;
      }
      try {
        if (surface.kind === "browser" && surface.page) {
          const page = await this.callProbeOn(surface, "getPageInfo");
          if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
          const docChanged = Boolean(item.documentId && surface.page.documentId && item.documentId !== surface.page.documentId);
          if (item.surfaceKind === "browser-region" && item.areaRect && item.viewport) {
            if (docChanged) {
              pins[item.id] = { rect: null, anchorState: "page-changed", visible: false };
            } else {
              const dx = (item.viewport.scrollX || 0) - (page?.scrollX || 0);
              const dy = (item.viewport.scrollY || 0) - (page?.scrollY || 0);
              const local = { x: item.areaRect.x + dx, y: item.areaRect.y + dy, width: item.areaRect.width, height: item.areaRect.height };
              pins[item.id] = { rect: pageToHost(local, surface.rect), anchorState: "ok", visible: false };
            }
          } else if (item.kind === "text") {
            const selected = item.selectedText || item.textAnchor?.selectedText || "";
            let hostRects = [];
            if (selected) {
              try {
                const tr = await this.callProbeOn(surface, "textRects", item.textAnchor?.containerSelector || item.target?.selector || "", selected, item.textAnchor?.prefix || "", item.textAnchor?.suffix || "");
                if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
              } catch {
                hostRects = [];
              }
            }
            const box = unionRects(hostRects);
            if (box) {
              pins[item.id] = { rect: box, rects: hostRects, anchorState: "ok", visible: false };
            } else if (item.target?.selector) {
              const res = await this.callProbeOn(surface, "describe", item.target.selector, item.target.rect, true);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              pins[item.id] = res?.found && res.target ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false } : { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
            } else {
              pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            }
          } else if (item.target?.selector) {
            const res = await this.callProbeOn(surface, "describe", item.target.selector, item.target.rect, true);
            if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
            if (res?.found && res.target) pins[item.id] = { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false };
            else pins[item.id] = { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
          } else {
            pins[item.id] = { rect: null, anchorState: docChanged ? "page-changed" : "detached", visible: false };
          }
        } else if (surface.kind === "artifact") {
          const surfaceInfo = surface.info;
          if (surfaceInfo.kind === "html") {
            if (item.kind === "text") {
              const selected = item.selectedText || item.textAnchor?.selectedText || "";
              let hostRects = [];
              if (selected) {
                try {
                  const tr = await this.callProbeOn(surface, "textRects", item.textAnchor?.containerSelector || item.target?.selector || "", selected, item.textAnchor?.prefix || "", item.textAnchor?.suffix || "");
                  if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                  hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
                } catch {
                  hostRects = [];
                }
              }
              const box = unionRects(hostRects);
              if (box) {
                pins[item.id] = { rect: box, rects: hostRects, anchorState: "ok", visible: false };
              } else if (item.target?.selector) {
                const res = await this.callProbeOn(surface, "describe", item.target.selector, item.target.rect, true);
                if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
                pins[item.id] = res?.found && res.target ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false } : { rect: null, anchorState: "detached", visible: false };
              } else {
                pins[item.id] = { rect: null, anchorState: "detached", visible: false };
              }
            } else if (item.kind === "region" && item.areaRect) {
              const page = await this.callProbeOn(surface, "getPageInfo").catch(() => null);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              const dx = (item.viewport?.scrollX || 0) - (page?.viewport?.scrollX || 0);
              const dy = (item.viewport?.scrollY || 0) - (page?.viewport?.scrollY || 0);
              pins[item.id] = { rect: pageToHost({ ...item.areaRect, x: item.areaRect.x + dx, y: item.areaRect.y + dy }, surface.rect), anchorState: "ok", visible: false };
            } else if (item.target?.selector) {
              const res = await this.callProbeOn(surface, "describe", item.target.selector, item.target.rect, true);
              if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
              pins[item.id] = res?.found && res.target ? { rect: pageToHost(res.target.rect, surface.rect), anchorState: "ok", visible: false } : { rect: null, anchorState: "detached", visible: false };
            } else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
          } else if (surfaceInfo.kind === "image") {
            if (item.artifact?.imageRect) {
              const geo = this.artifacts.imageGeometry(surfaceInfo);
              const display = geo ? imageDisplayRect(item.artifact.imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight) : null;
              if (display) pins[item.id] = { rect: display, anchorState: "ok", visible: false };
              else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            } else pins[item.id] = { rect: null, anchorState: "detached", visible: false };
          } else if (surfaceInfo.kind === "pdf" || surfaceInfo.kind === "office") {
            const pageNumber = item.artifact?.pageNumber || item.textAnchor?.pageNumber || 1;
            const pages = Array.from(surfaceInfo.container.querySelectorAll(".page"));
            const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
            if (!page) {
              pins[item.id] = { rect: null, anchorState: "detached", visible: false };
            } else {
              const selected = item.selectedText || item.textAnchor?.selectedText || "";
              const liveRects = selected ? this.artifacts.pdfTextRects(surfaceInfo, pageNumber, selected) : [];
              const box = unionRects(liveRects);
              if (box) {
                pins[item.id] = { rect: box, rects: liveRects, anchorState: "ok", visible: false };
              } else {
                const pr = page.getBoundingClientRect();
                pins[item.id] = { rect: { x: pr.left + pr.width - 26, y: pr.top + 8, width: 1, height: 1 }, anchorState: "ok", visible: false };
              }
            }
          } else if (surfaceInfo.kind === "excel") {
            const clip2 = surface.visibleRect ?? surface.rect;
            const exact = Boolean(excelSelection && excelSelectionRect && item.artifact?.sheetName === excelSelection.sheetName && item.artifact?.range === excelSelection.range);
            const rect = exact && excelSelectionRect ? excelSelectionRect : { x: clip2.x + 12, y: clip2.y + 12 + excelFallbackIndex++ * 28, width: 1, height: 1 };
            pins[item.id] = { rect, anchorState: "ok", visible: false };
          } else {
            pins[item.id] = { rect: { x: surface.rect.x + 8, y: surface.rect.y + 8, width: 1, height: 1 }, anchorState: "ok", visible: false };
          }
        }
      } catch {
        pins[item.id] = { rect: null, anchorState: "detached", visible: false };
      }
    }
    if (seq !== this.pinSeq || epoch !== this.surfaceEpoch) return;
    const clip = surface.visibleRect ?? surface.rect;
    for (const key of Object.keys(pins)) {
      const pin = pins[key];
      if (pin.anchorState === "ok" && pin.rect) {
        const markerVisible = Boolean(intersectRect(pin.rect, clip));
        const rectsVisible = Boolean(pin.rects?.some((rect) => Boolean(intersectRect(rect, clip))));
        pin.visible = markerVisible || rectsVisible;
      } else {
        pin.visible = false;
      }
    }
    const current = this.state.pins;
    let changed = Object.keys(current).length !== Object.keys(pins).length;
    if (!changed) {
      for (const key of Object.keys(pins)) {
        const a = current[key];
        const b = pins[key];
        if (!a || !b || a.anchorState !== b.anchorState || a.visible !== b.visible || !rectsEqual(a.rect, b.rect)) {
          changed = true;
          break;
        }
        const ar = a.rects ?? [];
        const br = b.rects ?? [];
        if (ar.length !== br.length || ar.some((rect, i) => !rectsEqual(rect, br[i]))) {
          changed = true;
          break;
        }
      }
    }
    if (changed) this.patch({ pins });
  }
  getAnchorState(itemId) {
    return this.state.pins[itemId]?.anchorState ?? "ok";
  }
  flashPin(itemId) {
    this.patch({ highlightPinId: itemId });
    if (this.highlightTimer) clearTimeout(this.highlightTimer);
    this.highlightTimer = setTimeout(() => {
      this.highlightTimer = null;
      if (this.state.highlightPinId === itemId) this.patch({ highlightPinId: null });
    }, 1600);
  }
  flashRect(rect) {
    this.patch({ highlightRect: rect });
    if (this.rectHighlightTimer) clearTimeout(this.rectHighlightTimer);
    this.rectHighlightTimer = setTimeout(() => {
      this.rectHighlightTimer = null;
      if (this.state.highlightRect === rect) this.patch({ highlightRect: null });
    }, 1600);
  }
  // ------------------------------------------------------------------ pointing at sent items (chips / chat card)
  noteSentFromCard(sessionId, items) {
    if (items.length === 0) return;
    let map = this.sentItems.get(sessionId);
    if (!map) {
      map = /* @__PURE__ */ new Map();
      this.sentItems.set(sessionId, map);
    }
    for (const item of items) {
      if (typeof item.seq === "number" && item.seq > 0) map.set(item.seq, item);
    }
    const seqs = items.map((i) => i.seq).filter((n) => typeof n === "number" && n > 0);
    const session = this.state.sessions[sessionId];
    if (session) {
      const merged = /* @__PURE__ */ new Set([...session.chatSeqs, ...seqs]);
      if (merged.size !== session.chatSeqs.length) this.patchSession(sessionId, (s) => recordChatSeqs(s, seqs));
    }
    this.updateChipSeqs();
  }
  updateChipSeqs() {
    if (!this.chipEnhancer) return;
    this.chipEnhancer.refresh();
  }
  async locateBySeq(seq) {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    let item = this.sentItems.get(sessionId)?.get(seq);
    if (!item) {
      const session = this.state.sessions[sessionId];
      const sent = session?.lastSent?.items.find((i) => i.seq === seq);
      if (sent) item = sent;
    }
    if (!item) {
      const pending = pendingItems(this.state.sessions[sessionId]).find((i) => i.seq === seq);
      if (pending) item = pending;
    }
    if (!item) {
      this.toast("info", this.t("toast.locateFailed"));
      return false;
    }
    return await this.locateItem(item);
  }
  /** Locate an item from a chat card or reply chip. */
  async locateItem(item) {
    if (item.surfaceKind === "reply-text" && item.replyText) {
      const ok = locateReplyText(item.replyText);
      this.toast(ok ? "success" : "info", this.t(ok ? "toast.replyLocated" : "toast.replyNotLocated"));
      return ok;
    }
    if (item.artifact) {
      const restored = await this.resolveArtifactAnchor(item, true);
      if (!restored.ok) {
        this.toast("info", restored.messageKey ? this.t(restored.messageKey) : this.t("toast.locateFailed"));
        return false;
      }
      if (restored.rect) {
        const pending = pendingItems(this.state.activeSessionId ? this.state.sessions[this.state.activeSessionId] : void 0).find((i) => i.id === item.id);
        if (pending) this.flashPin(pending.id);
        else {
          let rect = restored.rect;
          const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
          const current = this.state.surface;
          if (current?.kind === "artifact" && (current.info.kind === "pdf" || current.info.kind === "office") && selectedText) {
            const storedAnchor = "textAnchor" in item ? item.textAnchor : void 0;
            const pageNumber = item.artifact?.pageNumber || storedAnchor?.pageNumber || 1;
            const live = this.artifacts.pdfTextRects(current.info, pageNumber, selectedText);
            const box = unionRects(live);
            if (box) rect = box;
          }
          this.flashRect(rect);
        }
      }
      if (restored.messageKey) this.toast("info", this.t(restored.messageKey));
      this.refreshPinsSoon();
      return true;
    }
    if (item.surfaceKind.startsWith("browser-")) {
      const surface = this.state.surface;
      if (!surface || surface.kind !== "browser" || !surface.page || urlWithoutHash(item.pageUrl) !== urlWithoutHash(surface.page.url)) {
        this.toast("info", this.t("toast.pageUnavailable"));
        return false;
      }
      const revealed = await this.revealBrowserItem(item);
      if (!revealed.ok) {
        this.toast("info", this.t("toast.locateFailed"));
        return false;
      }
      const pending = pendingItems(this.state.activeSessionId ? this.state.sessions[this.state.activeSessionId] : void 0).find((i) => i.id === item.id);
      if (pending) this.flashPin(pending.id);
      else if (revealed.rect) this.flashRect(revealed.rect);
      this.refreshPinsSoon();
      return true;
    }
    this.toast("info", this.t("toast.locateFailed"));
    return false;
  }
  /** Edit an item from the attachment card (locate + open editor prefilled). */
  async editItem(itemId) {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const item = pendingItems(this.state.sessions[sessionId]).find((i) => i.id === itemId);
    if (!item) return false;
    if (this.state.editor) await this.closeEditor();
    const resolved = await this.resolveAnchorRectForEdit(item);
    if (!resolved.ok) {
      this.toast("info", this.t(resolved.messageKey || "toast.locateFailed"));
      return false;
    }
    const draft = draftFromItem(item, resolved.rect ?? null, this.t);
    const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
    const storedAnchor = "textAnchor" in item ? item.textAnchor : void 0;
    const artifactSurface = this.state.surface;
    if ((item.surfaceKind === "pdf-text" || item.surfaceKind === "office-text") && selectedText && artifactSurface?.kind === "artifact" && (artifactSurface.info.kind === "pdf" || artifactSurface.info.kind === "office")) {
      const pageNumber = item.artifact?.pageNumber || storedAnchor?.pageNumber || 1;
      const live = this.artifacts.pdfTextRects(artifactSurface.info, pageNumber, selectedText);
      const box = unionRects(live);
      if (live.length > 0 && box) {
        draft.textAnchor = { ...draft.textAnchor ?? storedAnchor ?? { selectedText }, rects: live };
        draft.anchorRect = box;
      }
    }
    await this.openEditor(draft, { itemId: item.id, comment: item.comment, ...item.tweaks ? { tweaks: item.tweaks } : {} });
    return true;
  }
  async revealBrowserItem(item) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "browser") return { ok: false };
    if (item.target?.selector) {
      try {
        const res = await this.browser.exec("reveal", item.target.selector);
        if (!res?.found) return { ok: false };
        return res.target ? { ok: true, rect: pageToHost(res.target.rect, surface.rect) } : { ok: true };
      } catch {
        return { ok: false };
      }
    }
    if (item.kind === "region" && "areaRect" in item && item.areaRect && "viewport" in item && item.viewport) {
      try {
        const page = await this.browser.exec("getPageInfo");
        if (!page) return { ok: false };
        await this.browser.exec("scrollBy", (item.viewport.scrollX || 0) - (page.scrollX || 0), (item.viewport.scrollY || 0) - (page.scrollY || 0));
        return { ok: true, rect: pageToHost(item.areaRect, surface.rect) };
      } catch {
        return { ok: false };
      }
    }
    if ("textAnchor" in item && item.textAnchor?.containerSelector) {
      try {
        const res = await this.browser.exec("reveal", item.textAnchor.containerSelector);
        if (!res?.found) return { ok: false };
        return res.target ? { ok: true, rect: pageToHost(res.target.rect, surface.rect) } : { ok: true };
      } catch {
        return { ok: false };
      }
    }
    return { ok: false };
  }
  artifactMatches(item, info) {
    const artifact = item.artifact;
    if (!artifact) return false;
    if (artifact.resourceAddress && info.resourceAddress) return artifact.resourceAddress === info.resourceAddress;
    if (artifact.filePath && info.filePath) return artifact.filePath === info.filePath;
    return artifact.kind === info.kind && item.surfaceKind.startsWith("html-") && info.kind === "html";
  }
  async waitForArtifactMatch(item, attempts = 14) {
    for (let i = 0; i < attempts; i++) {
      this.refreshSurface();
      const surface = this.state.surface;
      if (surface?.kind === "artifact" && this.artifactMatches(item, surface.info)) return true;
      await new Promise((resolve) => setTimeout(resolve, 110));
    }
    this.refreshSurface();
    return false;
  }
  async resolveArtifactAnchor(item, allowOpen) {
    let surface = this.state.surface;
    let active = Boolean(surface?.kind === "artifact" && this.artifactMatches(item, surface.info));
    if (!active && allowOpen && item.artifact?.resourceAddress && this.sidebarRight) {
      try {
        this.sidebarRight.openResource(item.artifact.resourceAddress);
      } catch {
      }
      active = await this.waitForArtifactMatch(item);
      surface = this.state.surface;
    }
    if (!active || !surface || surface.kind !== "artifact") return { ok: false, messageKey: "toast.locateFailed" };
    const info = surface.info;
    if (info.kind === "html") {
      if (item.artifact?.kind === "html" && (!item.artifact.viewKey || item.artifact.viewKey !== info.viewKey)) {
        return { ok: false, messageKey: "artifacts.otherPage" };
      }
      const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
      if (item.kind === "text" || selectedText) {
        const containerSelector = ("textAnchor" in item ? item.textAnchor?.containerSelector : void 0) || item.target?.selector || "";
        if (containerSelector) {
          try {
            await this.artifacts.revealHtmlSelector(info, containerSelector);
          } catch {
          }
        }
        try {
          const tr = await this.callProbeOn(surface, "textRects", containerSelector, selectedText, ("textAnchor" in item ? item.textAnchor?.prefix : void 0) || "", ("textAnchor" in item ? item.textAnchor?.suffix : void 0) || "");
          const hostRects = (tr?.rects ?? []).slice(0, 40).map((rect) => pageToHost(rect, surface.rect));
          const box = unionRects(hostRects);
          if (box) return { ok: true, rect: box };
        } catch {
        }
      }
      if (item.kind === "region" && item.areaRect) {
        const page = await this.callProbeOn(surface, "getPageInfo").catch(() => null);
        const dx = ("viewport" in item ? item.viewport?.scrollX ?? 0 : 0) - (page?.viewport?.scrollX || 0);
        const dy = ("viewport" in item ? item.viewport?.scrollY ?? 0 : 0) - (page?.viewport?.scrollY || 0);
        return { ok: true, rect: pageToHost({ ...item.areaRect, x: item.areaRect.x + dx, y: item.areaRect.y + dy }, surface.rect) };
      }
      if (item.target?.selector) {
        const ok = await this.artifacts.revealHtmlSelector(info, item.target.selector);
        if (!ok) return { ok: false, messageKey: "toast.locateFailed" };
        try {
          const res = await this.callProbeOn(surface, "describe", item.target.selector, item.target.rect, true);
          const rect = res?.found && res.target ? pageToHost(res.target.rect, surface.rect) : void 0;
          return rect ? { ok: true, rect } : { ok: true };
        } catch {
          return { ok: true };
        }
      }
      return { ok: false, messageKey: "toast.locateFailed" };
    }
    if (info.kind === "image" && item.artifact?.imageRect) {
      const geo = this.artifacts.imageGeometry(info);
      const display = geo ? imageDisplayRect(item.artifact.imageRect, geo.contentBox, geo.naturalWidth, geo.naturalHeight) : null;
      if (!display) return { ok: false, messageKey: "artifacts.imageLocateFailed" };
      return { ok: true, rect: display };
    }
    if (info.kind === "excel") {
      if (item.artifact?.sheetName && info.sheetName && item.artifact.sheetName !== info.sheetName) {
        return { ok: false, messageKey: "artifacts.excelOtherSheet" };
      }
      const res = this.artifacts.readExcel(info);
      if (res.ok && item.artifact?.sheetName === res.data.sheetName && item.artifact?.range === res.data.range) {
        const rect = this.artifacts.excelSelectionRect(info);
        if (rect) return { ok: true, rect };
      }
      const clip2 = surface.visibleRect ?? surface.rect;
      return { ok: true, messageKey: "artifacts.excelLocateFailed", rect: { x: clip2.x + 10, y: clip2.y + 10, width: 1, height: 1 } };
    }
    if (info.kind === "pdf" || info.kind === "office") {
      const pageNumber = item.artifact?.pageNumber || ("textAnchor" in item ? item.textAnchor?.pageNumber : void 0) || 1;
      const pages = Array.from(info.container.querySelectorAll(".page"));
      const page = pages.find((p) => Number(p.getAttribute("data-page-number") || "0") === pageNumber) ?? pages[pageNumber - 1];
      if (!page) return { ok: false, messageKey: "artifacts.pdfLocateFailed" };
      try {
        page.scrollIntoView({ block: "center", behavior: "auto" });
      } catch {
      }
      const selectedText = "selectedText" in item && item.selectedText ? item.selectedText : "";
      if (selectedText) {
        const live = this.artifacts.pdfTextRects(info, pageNumber, selectedText);
        const box = unionRects(live);
        if (box) return { ok: true, rect: box };
      }
      const pr = page.getBoundingClientRect();
      return { ok: true, rect: { x: pr.left + 12, y: pr.top + 12, width: 1, height: 1 } };
    }
    const clip = surface.visibleRect ?? surface.rect;
    return { ok: true, rect: { x: clip.x + 10, y: clip.y + 10, width: 1, height: 1 } };
  }
  async resolveAnchorRectForEdit(item) {
    const sessionId = this.state.activeSessionId;
    if (item.surfaceKind === "reply-text" && item.replyText) {
      const ok = locateReplyText(item.replyText);
      if (!ok) return { ok: false, messageKey: "reply.notFound" };
      const found = document.querySelector(REPLY_TEXT_SELECTORS.assistantNode);
      const rect = found ? found.getBoundingClientRect() : null;
      return { ok: true, rect: rect ? { x: rect.left, y: rect.top, width: 1, height: 1 } : { x: 120, y: 120, width: 1, height: 1 } };
    }
    if (item.artifact) {
      const resolved = await this.resolveArtifactAnchor(item, true);
      if (!resolved.ok) return { ok: false, messageKey: resolved.messageKey };
      return { ok: true, rect: resolved.rect ?? (this.state.surface?.rect ?? { x: 120, y: 120, width: 1, height: 1 }) };
    }
    const surface = this.state.surface;
    if (!surface || surface.kind !== "browser" || !surface.page) return { ok: false, messageKey: "toast.pageUnavailable" };
    if (urlWithoutHash(item.pageUrl) !== urlWithoutHash(surface.page.url)) return { ok: false, messageKey: "toast.pageUnavailable" };
    if (item.target?.selector) {
      const res = await this.callProbe("reveal", item.target.selector);
      if (res?.found && res.target) return { ok: true, rect: pageToHost(res.target.rect, surface.rect) };
      return { ok: false, messageKey: "toast.locateFailed" };
    }
    if (item.kind === "region" && item.areaRect && item.viewport) {
      try {
        const page = await this.callProbe("getPageInfo");
        await this.callProbe("scrollBy", (item.viewport.scrollX || 0) - (page.scrollX || 0), (item.viewport.scrollY || 0) - (page.scrollY || 0));
        return { ok: true, rect: pageToHost(item.areaRect, surface.rect) };
      } catch {
        return { ok: false, messageKey: "toast.locateFailed" };
      }
    }
    return { ok: false, messageKey: "toast.locateFailed" };
  }
  // ------------------------------------------------------------------ reply text / reply chips
  openReplySelectionFromCurrentSelection() {
    const sessionId = this.state.activeSessionId;
    if (!sessionId) return false;
    const info = readReplySelection(sessionId);
    if (!info) {
      this.toast("info", this.t("reply.emptySelection"));
      return false;
    }
    void this.openReplyEditor(info);
    return true;
  }
  async openReplyEditor(info) {
    const draft = {
      targetKind: "reply-text",
      surfaceKind: "reply-text",
      replyText: info.anchor,
      selectedText: info.anchor.selectedText,
      label: this.t("reply.editorTitle"),
      summary: info.anchor.selectedText.slice(0, 120),
      anchorRect: info.rect ? { x: info.rect.x, y: info.rect.y + info.rect.height, width: 1, height: 1 } : { x: 160, y: 160, width: 1, height: 1 }
    };
    await this.openEditor(draft);
  }
  // ------------------------------------------------------------------ pointer capture events from overlay components
  async pointerCancel() {
    this.patch({ drag: null });
  }
  async handleImageRegionDrag(startHost, endHost) {
    const surface = this.state.surface;
    if (!surface || surface.kind !== "artifact" || surface.info.kind !== "image") return;
    const startLocal = { x: startHost.x - surface.rect.x, y: startHost.y - surface.rect.y };
    const endLocal = { x: endHost.x - surface.rect.x, y: endHost.y - surface.rect.y };
    await this.openImageRegionEditor(surface, rectFromPoints(startLocal, endLocal));
  }
  clearHover() {
    this.lastPointer = null;
    if (this.state.hover) this.patch({ hover: null });
  }
  async wheel(deltaX, deltaY) {
    const s = this.state;
    if (s.mode !== "annotate" || s.paused || s.editor) return;
    const surface = s.surface;
    if (!surface || !isPointerCaptureSurface(surface)) return;
    if (surface.kind === "browser") {
      try {
        await this.browser.exec("scrollBy", deltaX, deltaY);
      } catch {
        return;
      }
    } else if (surface.info.kind === "html") {
      try {
        await this.callProbe("scrollBy", deltaX, deltaY);
      } catch {
        return;
      }
    } else {
      return;
    }
    const p = this.lastPointer;
    if (p) this.scheduleHover(p.x, p.y);
  }
  attachSidebarRight(sidebarRight) {
    this.sidebarRight = sidebarRight;
    this.artifacts.setSidebarRight(sidebarRight);
    const mounted = sidebarRight?.mounted;
    if (mounted && this.domInstalled) {
      const off = mounted.subscribe(() => {
        const id2 = mounted.getSnapshot();
        if (id2) this.setActiveSession(id2);
      });
      this.domCleanup.push(off);
      const id = mounted.getSnapshot();
      if (id && !this.state.activeSessionId) this.setActiveSession(id);
    }
    this.scheduleSurfaceRefresh();
  }
  schedulePdfRead(info) {
    if (this.selectionTimer) clearTimeout(this.selectionTimer);
    this.selectionTimer = setTimeout(() => {
      this.selectionTimer = null;
      const surface = this.state.surface;
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      if (!surface || surface.kind !== "artifact" || surface.info.container !== info.container) return;
      void this.openPdfSelection(info);
    }, 140);
  }
  scheduleExcelRead(info) {
    if (this.selectionTimer) clearTimeout(this.selectionTimer);
    this.selectionTimer = setTimeout(() => {
      this.selectionTimer = null;
      const surface = this.state.surface;
      if (this.state.mode !== "annotate" || this.state.editor || this.state.paused) return;
      if (!surface || surface.kind !== "artifact" || surface.info.container !== info.container) return;
      void this.openExcelSelection(info);
    }, 90);
  }
  isRelevantMutation(mutation) {
    const isOurs = (node) => {
      const el = node && node.nodeType === 1 ? node : node?.parentElement ?? null;
      return Boolean(el && typeof el.closest === "function" && el.closest("[data-pinpoint-ui]"));
    };
    if (isOurs(mutation.target)) return false;
    if (mutation.type === "attributes") {
      const el = mutation.target;
      if (el.closest && el.closest("[data-sidebar-right-session]")) return true;
      return Boolean(el.matches && el.matches("webview, iframe, [data-sidebar-right-session], [data-sidebar-right-tab], [data-html-preview], [data-pdf-preview], [data-excel-preview], [data-image-preview], [data-textpreview-state]"));
    }
    const nodes = [...Array.from(mutation.addedNodes), ...Array.from(mutation.removedNodes)];
    const relevantSel = "webview, iframe, [data-sidebar-right-session], [data-sidebar-right-tab], [data-html-preview], [data-pdf-preview], [data-excel-preview], [data-image-preview], [data-textpreview-state], [data-textpreview-url], [data-textpreview-failed]";
    for (const node of nodes) {
      if (node.nodeType !== 1) continue;
      const el = node;
      if (el.matches && (el.matches(relevantSel) || el.querySelector(relevantSel))) return true;
    }
    return false;
  }
  installDom() {
    if (this.domInstalled || typeof document === "undefined" || this.deps.enableDom === false) return;
    this.domInstalled = true;
    document.addEventListener("keydown", this.handleKeyDown, true);
    document.addEventListener("keyup", this.handleKeyUp, true);
    window.addEventListener("blur", this.handleBlur);
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("pinpoint:locate", this.handleLocateEvent);
    document.addEventListener("mouseup", this.handleMouseUp, true);
    document.addEventListener("pointerup", this.handleMouseUp, true);
    document.addEventListener("selectionchange", this.handleSelectionChange);
    document.addEventListener("scroll", this.handleDocumentScroll, true);
    const transitionEvents = ["transitionrun", "transitionstart", "transitionend", "transitioncancel", "animationstart", "animationend", "animationcancel"];
    for (const type of transitionEvents) document.addEventListener(type, this.handleTransitionEvent, true);
    this.domCleanup.push(() => document.removeEventListener("scroll", this.handleDocumentScroll, true));
    this.domCleanup.push(() => {
      for (const type of transitionEvents) document.removeEventListener(type, this.handleTransitionEvent, true);
    });
    this.domCleanup.push(() => document.removeEventListener("keydown", this.handleKeyDown, true));
    this.domCleanup.push(() => document.removeEventListener("keyup", this.handleKeyUp, true));
    this.domCleanup.push(() => window.removeEventListener("blur", this.handleBlur));
    this.domCleanup.push(() => window.removeEventListener("resize", this.handleResize));
    this.domCleanup.push(() => window.removeEventListener("pinpoint:locate", this.handleLocateEvent));
    this.domCleanup.push(() => document.removeEventListener("mouseup", this.handleMouseUp, true));
    this.domCleanup.push(() => document.removeEventListener("pointerup", this.handleMouseUp, true));
    this.domCleanup.push(() => document.removeEventListener("selectionchange", this.handleSelectionChange));
    if (typeof MutationObserver !== "undefined") {
      this.mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (this.isRelevantMutation(mutation)) {
            this.scheduleSurfaceRefresh();
            break;
          }
        }
      });
      try {
        this.mutationObserver.observe(document.body ?? document.documentElement, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["hidden", "style", "class", "src", "aria-hidden", "inert", "data-sidebar-right-open", "data-sidebar-right-opening", "data-sidebar-right-panel", "data-sidebar-right-tab", "data-sidebar-right-session", "data-dockkit-pane-active", "data-dockkit-float-active", "data-textpreview-state", "data-textpreview-url"]
        });
      } catch {
      }
      this.domCleanup.push(() => {
        try {
          this.mutationObserver?.disconnect();
        } catch {
        }
        this.mutationObserver = null;
      });
    }
    const mounted = this.sidebarRight?.mounted;
    if (mounted) {
      const off = mounted.subscribe(() => {
        const id2 = mounted.getSnapshot();
        if (id2) this.setActiveSession(id2);
      });
      this.domCleanup.push(off);
      const id = mounted.getSnapshot();
      if (id && !this.state.activeSessionId) this.setActiveSession(id);
    }
    const locale = this.ctx?.locale;
    if (locale?.subscribe) {
      const off = locale.subscribe(() => {
        this.store.update((s) => ({ ...s }));
        this.updateToolbar(this.toolbarHostEl);
        this.updateChipSeqs();
      });
      this.domCleanup.push(off);
    }
    this.chipEnhancer = new ReplyChipEnhancer({
      getValidSeqs: () => {
        const id = this.state.activeSessionId;
        const session = id ? this.state.sessions[id] : void 0;
        const seqs = /* @__PURE__ */ new Set();
        for (const s of session?.lastSent?.seqs ?? []) seqs.add(s);
        for (const s of session?.chatSeqs ?? []) seqs.add(s);
        return Array.from(seqs);
      },
      t: this.t,
      onLocate: (seq) => {
        void this.locateBySeq(seq);
      }
    });
    this.chipEnhancer.start();
    this.refreshSurface();
    void this.loadSettings();
    void this.loadHealth();
    void this.loadSites();
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    for (const off of this.domCleanup.splice(0)) {
      try {
        off();
      } catch {
      }
    }
    if (this.pinTimer) {
      clearInterval(this.pinTimer);
      this.pinTimer = null;
    }
    this.clearPinsRefreshTimer();
    if (this.geometryPumpRaf) {
      try {
        cancelAnimationFrame(this.geometryPumpRaf);
      } catch {
      }
      this.geometryPumpRaf = 0;
    }
    if (this.selectionTimer) {
      clearTimeout(this.selectionTimer);
      this.selectionTimer = null;
    }
    if (this.highlightTimer) {
      clearTimeout(this.highlightTimer);
      this.highlightTimer = null;
    }
    if (this.rectHighlightTimer) {
      clearTimeout(this.rectHighlightTimer);
      this.rectHighlightTimer = null;
    }
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.refreshRaf) {
      try {
        cancelAnimationFrame(this.refreshRaf);
      } catch {
      }
      this.refreshRaf = 0;
    }
    if (this.hoverRaf) {
      try {
        cancelAnimationFrame(this.hoverRaf);
      } catch {
      }
      this.hoverRaf = 0;
    }
    try {
      this.mutationObserver?.disconnect();
    } catch {
    }
    try {
      this.surfaceResizeObserver?.disconnect();
    } catch {
    }
    try {
      this.chipEnhancer?.stop();
    } catch {
    }
    this.chipEnhancer = null;
    try {
      this.toolbar.detach();
    } catch {
    }
    try {
      this.artifacts.dispose();
    } catch {
    }
    clearReplyHighlights();
    const browser = this.browser;
    void browser.teardown().catch(() => void 0);
    browser.detach();
    this.sentItems.clear();
  }
};

// src/client/components/ShellOverlay.tsx
var import_react6 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/hooks.ts
var import_react = __toESM(require("react"), 1);
function usePinpoint(controller) {
  return import_react.default.useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot, controller.store.getSnapshot);
}

// src/client/components/ModeBar.tsx
var import_react3 = __toESM(require("react"), 1);

// src/client/components/icons.tsx
var import_react2 = __toESM(require("react"), 1);
function base(size, className) {
  return { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": true, focusable: false };
}
function PinIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M9.6 2.2l4.2 4.2-1.4 1.4-.7-.7-2.1 2.1.6 2.1-1.2 1.2-2.8-2.8-2.9 2.9-.9-.9 2.9-2.9L2.5 6.6l1.2-1.2 2.1.6 2.1-2.1-.7-.7 1.4-1.4z", fill: "currentColor" })
  );
}
function CloseIcon({ size = 12, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3.5 3.5l9 9m0-9l-9 9", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" })
  );
}
function GripIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("circle", { cx: 5, cy: 4, r: 1.2, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 11, cy: 4, r: 1.2, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 5, cy: 8, r: 1.2, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 11, cy: 8, r: 1.2, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 5, cy: 12, r: 1.2, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 11, cy: 12, r: 1.2, fill: "currentColor" })
  );
}
function TrashIcon({ size = 12, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.6 8h5.8l.6-8", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" })
  );
}
function ChevronIcon({ size = 12, open, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: open ? "M3.5 6l4.5 4.5L12.5 6" : "M6 3.5L10.5 8 6 12.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" })
  );
}
function AdjustIcon({ size = 12, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M2.5 5h11M2.5 11h11", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" }),
    import_react2.default.createElement("circle", { cx: 5.5, cy: 5, r: 1.8, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 10.5, cy: 11, r: 1.8, fill: "currentColor" })
  );
}
function SettingsIcon({ size = 16, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M8 1.8l5.2 2.6v3.9c0 2.9-2 5-5.2 6-3.2-1-5.2-3.1-5.2-6V4.4L8 1.8z", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }),
    import_react2.default.createElement("circle", { cx: 8, cy: 7.4, r: 1.7, stroke: "currentColor", strokeWidth: 1.3 })
  );
}
function CommentIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3 3.8h10a1 1 0 0 1 1 1v6.1a1 1 0 0 1-1 1H7.4L4.6 13.8v-1.9H3a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }),
    import_react2.default.createElement("path", { d: "M5 6.7h6M5 9h4", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" })
  );
}
function MoreIcon({ size = 16, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("circle", { cx: 3.5, cy: 8, r: 1.15, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 8, cy: 8, r: 1.15, fill: "currentColor" }),
    import_react2.default.createElement("circle", { cx: 12.5, cy: 8, r: 1.15, fill: "currentColor" })
  );
}
function EditIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3 13l.7-3.2L10.9 2a1.1 1.1 0 0 1 1.6 0l1.5 1.5a1.1 1.1 0 0 1 0 1.6L6.8 12.3 3.6 13H3Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    import_react2.default.createElement("path", { d: "M9.5 3.6l2.9 2.9", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" })
  );
}
function EyeIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M1.7 8s2.1-4 6.3-4 6.3 4 6.3 4-2.1 4-6.3 4S1.7 8 1.7 8Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    import_react2.default.createElement("circle", { cx: 8, cy: 8, r: 1.9, stroke: "currentColor", strokeWidth: 1.25 })
  );
}
function EyeOffIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M2.3 2.3l11.4 11.4M1.7 8s2.1-4 6.3-4c1 0 1.9.2 2.7.5M13.8 9.4c.3-.5.5-.9.5-.9s-2.1 4-6.3 4c-.8 0-1.5-.1-2.1-.3", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" })
  );
}
function SelectIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M4.5 2.2l7.2 5.3-3.1.6-1.6 3L4.5 2.2Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    import_react2.default.createElement("path", { d: "M8.8 8.7l3.2 3.2", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" })
  );
}
function RegionIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3 5V2.8h2.2M10.8 2.8H13V5M13 11v2.2h-2.2M5.2 13.2H3V11", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" }),
    import_react2.default.createElement("rect", { x: 5.2, y: 5.2, width: 5.6, height: 5.6, rx: 1, stroke: "currentColor", strokeWidth: 1.15 })
  );
}
function TextModeIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M3 3.5h10M8 3.5v9M5.8 12.5h4.4", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" })
  );
}
function PenIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("path", { d: "M10.8 2.2l3 3-7.6 7.6-3.7.7.7-3.7 7.6-7.6Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    import_react2.default.createElement("path", { d: "M9.5 3.5l3 3", stroke: "currentColor", strokeWidth: 1.25 })
  );
}
function GlobeIcon({ size = 14, className }) {
  return import_react2.default.createElement(
    "svg",
    base(size, className),
    import_react2.default.createElement("circle", { cx: 8, cy: 8, r: 5.8, stroke: "currentColor", strokeWidth: 1.25 }),
    import_react2.default.createElement("path", { d: "M2.4 8h11.2M8 2.2c1.6 1.5 2.4 3.4 2.4 5.8S9.6 12.3 8 13.8M8 2.2C6.4 3.7 5.6 5.6 5.6 8s.8 4.3 2.4 5.8", stroke: "currentColor", strokeWidth: 1.1, strokeLinecap: "round" })
  );
}

// src/client/components/ModeBar.tsx
function hostOf(origin) {
  try {
    return new URL(origin).host;
  } catch {
    return origin;
  }
}
function ModeBar({ controller, state, t }) {
  const barRef = import_react3.default.useRef(null);
  const [confirmDiscard, setConfirmDiscard] = import_react3.default.useState(false);
  const [siteOpen, setSiteOpen] = import_react3.default.useState(false);
  const session = state.activeSessionId ? state.sessions[state.activeSessionId] : void 0;
  const items = pendingItems(session);
  const count = items.length;
  const surface = state.surface;
  const site = state.site;
  const declaration = site?.declaration ?? null;
  import_react3.default.useEffect(() => {
    if (count === 0 && confirmDiscard) setConfirmDiscard(false);
  }, [count, confirmDiscard]);
  import_react3.default.useEffect(() => {
    if (!site?.origin) setSiteOpen(false);
  }, [site?.origin]);
  const beginDrag = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const origLeft = rect.left;
    const origTop = rect.top;
    const size = { width: rect.width, height: rect.height };
    let moved = false;
    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      moved = true;
      controller.setModeBarPos({ x: origLeft + dx, y: origTop + dy }, size);
    };
    const onUp = (ev) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (!moved) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      controller.setModeBarPos({ x: origLeft + dx, y: origTop + dy }, size);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };
  const kind = surface?.kind === "artifact" ? surface.info.kind : "browser";
  const surfaceRect = surface?.visibleRect ?? surface?.rect;
  let defaultStyle = {};
  if (surfaceRect && typeof window !== "undefined") {
    const half = Math.min(190, Math.max(100, surfaceRect.width / 2));
    const center = Math.max(surfaceRect.x + half, Math.min(surfaceRect.x + surfaceRect.width - half, surfaceRect.x + surfaceRect.width / 2));
    defaultStyle = { left: center + "px", bottom: "12px", transform: "translateX(-50%)" };
  }
  const style = state.modeBarPos ? { left: state.modeBarPos.x + "px", top: state.modeBarPos.y + "px", bottom: "auto", transform: "none" } : defaultStyle;
  const modeButton = (active, labelKey, titleKey, onClick, icon, key) => import_react3.default.createElement("button", {
    key,
    type: "button",
    className: "pin-modebar-btn",
    "aria-pressed": active ? "true" : "false",
    "aria-label": t(titleKey),
    title: t(titleKey),
    onClick
  }, icon);
  const subButtons = (() => {
    if (kind === "image") {
      return [
        modeButton(state.imageTool === "region", "mode.imageRegion", "mode.imageRegionTitle", () => controller.setImageTool("region"), import_react3.default.createElement(RegionIcon, { size: 15 }), "img-region"),
        modeButton(state.imageTool === "pen", "mode.imagePen", "mode.imagePenTitle", () => controller.setImageTool("pen"), import_react3.default.createElement(PenIcon, { size: 15 }), "img-pen")
      ];
    }
    if (kind === "pdf" || kind === "office" || kind === "excel") {
      return [kind === "excel" ? modeButton(true, "mode.cellRange", "mode.cellRange", () => void 0, import_react3.default.createElement(RegionIcon, { size: 15 }), "fixed-mode") : modeButton(true, "mode.text", "mode.textTitle", () => void 0, import_react3.default.createElement(TextModeIcon, { size: 15 }), "fixed-mode")];
    }
    return [
      modeButton(state.subMode === "element", "mode.element", "mode.elementTitle", () => controller.setSubMode("element"), import_react3.default.createElement(SelectIcon, { size: 15 }), "sub-element"),
      modeButton(state.subMode === "region", "mode.region", "mode.regionTitle", () => controller.setSubMode("region"), import_react3.default.createElement(RegionIcon, { size: 15 }), "sub-region"),
      modeButton(state.subMode === "text", "mode.text", "mode.textTitle", () => controller.setSubMode("text"), import_react3.default.createElement(TextModeIcon, { size: 15 }), "sub-text")
    ];
  })();
  const siteButton = kind === "browser" && site ? import_react3.default.createElement("button", {
    type: "button",
    className: "pin-modebar-btn pin-modebar-site-button" + (siteOpen ? " is-open" : ""),
    "aria-label": t("mode.siteMenuLabel"),
    "aria-expanded": siteOpen ? "true" : "false",
    title: t("mode.siteMenuLabel"),
    onClick: () => {
      setConfirmDiscard(false);
      setSiteOpen((v) => !v);
    }
  }, import_react3.default.createElement(GlobeIcon, { size: 15 }), site.authorized ? import_react3.default.createElement("span", { className: "pin-online-dot", "aria-hidden": "true" }) : null) : null;
  return import_react3.default.createElement(
    "div",
    {
      ref: barRef,
      className: "pin-modebar",
      role: "toolbar",
      "aria-label": t("mode.barLabel"),
      "data-pinpoint-modebar": "",
      style,
      onPointerDown: (e) => e.stopPropagation()
    },
    import_react3.default.createElement("button", { type: "button", className: "pin-icon-btn pin-modebar-grip", "aria-label": t("mode.gripLabel"), title: t("mode.gripLabel"), onPointerDown: beginDrag }, import_react3.default.createElement(GripIcon, { size: 15 })),
    import_react3.default.createElement(
      "span",
      { className: "pin-modebar-status" + (state.paused ? " is-paused" : ""), role: "status", "aria-live": "polite" },
      state.paused ? t("mode.pausedShort") : t("mode.active", { count })
    ),
    import_react3.default.createElement("span", { className: "pin-modebar-divider", "aria-hidden": "true" }),
    import_react3.default.createElement("div", { className: "pin-modebar-modes", role: "group", "aria-label": t("mode.submodeLabel") }, ...subButtons),
    import_react3.default.createElement("button", {
      type: "button",
      className: "pin-modebar-btn",
      "aria-pressed": state.pinsHidden ? "true" : "false",
      "aria-label": t(state.pinsHidden ? "mode.showPins" : "mode.hidePins"),
      title: t(state.pinsHidden ? "mode.showPins" : "mode.hidePins"),
      onClick: () => controller.togglePinsHidden()
    }, state.pinsHidden ? import_react3.default.createElement(EyeIcon, { size: 15 }) : import_react3.default.createElement(EyeOffIcon, { size: 15 })),
    siteButton,
    import_react3.default.createElement("span", { className: "pin-modebar-spacer" }),
    import_react3.default.createElement("button", {
      type: "button",
      className: "pin-modebar-btn pin-modebar-trash",
      "aria-label": t("mode.discard"),
      title: t("mode.discard"),
      disabled: count === 0,
      onClick: () => {
        setSiteOpen(false);
        setConfirmDiscard(true);
      }
    }, import_react3.default.createElement(TrashIcon, { size: 16 })),
    import_react3.default.createElement("button", {
      type: "button",
      className: "pin-modebar-btn pin-modebar-close",
      "aria-label": t("mode.exit"),
      title: t("mode.exit") + (state.mode === "annotate" ? " \xB7 " + t("mode.escHint") : ""),
      onClick: () => {
        setSiteOpen(false);
        setConfirmDiscard(false);
        void controller.exitMode();
      }
    }, import_react3.default.createElement(CloseIcon, { size: 15 })),
    import_react3.default.createElement("span", { className: "pin-sr-only" }, t("pins.browserHint") + " \xB7 " + t("mode.spaceHint") + " \xB7 " + t("mode.escHint")),
    confirmDiscard ? import_react3.default.createElement(
      "div",
      { className: "pin-modebar-popover pin-modebar-confirm", role: "alertdialog", "aria-label": t("mode.discard") },
      import_react3.default.createElement("p", { className: "pin-modebar-popover-text" }, t("mode.discardConfirm", { n: count })),
      import_react3.default.createElement(
        "div",
        { className: "pin-modebar-popover-actions" },
        import_react3.default.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", onClick: () => setConfirmDiscard(false) }, t("mode.confirmCancel")),
        import_react3.default.createElement("button", { type: "button", className: "pin-btn pin-btn-danger", onClick: () => {
          setConfirmDiscard(false);
          void controller.discardAll();
        } }, t("mode.discardConfirmYes"))
      )
    ) : null,
    siteOpen && site ? import_react3.default.createElement(
      "div",
      { className: "pin-modebar-popover pin-site-popover", role: "group", "aria-label": t("mode.siteMenuLabel") },
      import_react3.default.createElement(
        "div",
        { className: "pin-site-popover-head" },
        import_react3.default.createElement("span", { className: "pin-modebar-origin", title: site.origin }, hostOf(site.origin)),
        !site.authorized ? import_react3.default.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteUnauthorized")) : null
      ),
      !site.authorized ? import_react3.default.createElement("button", {
        type: "button",
        className: "pin-btn pin-btn-primary pin-site-action",
        disabled: site.busy,
        onClick: () => void controller.setSiteEnabled(site.origin, true)
      }, site.busy ? t("mode.siteAuthorizing") : t("mode.enableSite")) : import_react3.default.createElement(
        import_react3.default.Fragment,
        null,
        import_react3.default.createElement("div", { className: "pin-site-popover-label" }, t("mode.siteEnabled", { label: declaration?.label || declaration?.id || hostOf(site.origin) })),
        siteModes(declaration).length > 0 ? import_react3.default.createElement(
          "div",
          { className: "pin-site-popover-section" },
          import_react3.default.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteModes")),
          import_react3.default.createElement(
            "div",
            { className: "pin-site-options" },
            import_react3.default.createElement("button", { type: "button", className: "pin-option-chip", "aria-pressed": site.activeModeId === null ? "true" : "false", onClick: () => {
              controller.selectSiteMode(null);
              setSiteOpen(false);
            } }, t("mode.siteStandard")),
            siteModes(declaration).map((mode) => import_react3.default.createElement("button", {
              key: mode.id,
              type: "button",
              className: "pin-option-chip",
              "aria-pressed": site.activeModeId === mode.id ? "true" : "false",
              onClick: () => {
                controller.selectSiteMode(site.activeModeId === mode.id ? null : mode.id);
                setSiteOpen(false);
              }
            }, mode.label || mode.id))
          )
        ) : null,
        siteObjects(declaration).length > 0 ? import_react3.default.createElement(
          "div",
          { className: "pin-site-popover-section" },
          import_react3.default.createElement("span", { className: "pin-modebar-muted" }, t("mode.siteObjects")),
          import_react3.default.createElement(
            "div",
            { className: "pin-site-options" },
            siteObjects(declaration).map((object) => import_react3.default.createElement("button", {
              key: object.id,
              type: "button",
              className: "pin-option-chip",
              title: object.selector,
              onClick: () => {
                setSiteOpen(false);
                void controller.selectSiteObject(object.id);
              }
            }, object.label || object.id))
          )
        ) : null,
        import_react3.default.createElement(
          "div",
          { className: "pin-site-popover-foot" },
          import_react3.default.createElement("button", {
            type: "button",
            className: "pin-btn pin-btn-quiet pin-btn-danger",
            disabled: site.busy,
            onClick: () => {
              setSiteOpen(false);
              void controller.setSiteEnabled(site.origin, false);
            }
          }, site.busy ? t("mode.siteAuthorizing") : t("mode.disableSite"))
        )
      )
    ) : null
  );
}

// src/client/components/EditorCard.tsx
var import_react5 = __toESM(require("react"), 1);

// src/platform/shortcuts.ts
function isApplePlatform() {
  if (typeof navigator === "undefined") return false;
  const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
  return /mac|iphone|ipad|ipod/i.test(platform);
}
function modifierKeyLabel() {
  return isApplePlatform() ? "\u2318" : "Ctrl";
}
function isImeComposing(event) {
  return Boolean(event.isComposing) || event.keyCode === 229 || event.key === "Process";
}

// src/client/components/AdjustPanel.tsx
var import_react4 = __toESM(require("react"), 1);
var GROUPS = ["content", "typography", "color", "box", "layout"];
function AdjustPanel({ controller, editor, t }) {
  const adjust = editor.adjust;
  const [lockAspect, setLockAspect] = import_react4.default.useState(false);
  const baseId = import_react4.default.useId();
  if (!adjust) return null;
  const changes = changedAdjustProperties(adjust);
  const changedSet = new Set(changes);
  const handleChange = (property, value) => {
    controller.adjustSet(property, value);
    if (lockAspect && (property === "width" || property === "height")) {
      const beforeW = parseFloat(adjust.before.width || "");
      const beforeH = parseFloat(adjust.before.height || "");
      const num = parseFloat(value);
      if (beforeW > 0 && beforeH > 0 && Number.isFinite(num)) {
        const other = property === "width" ? "height" : "width";
        const ratio = property === "width" ? beforeH / beforeW : beforeW / beforeH;
        controller.adjustSet(other, String(Math.round(num * ratio * 100) / 100) + "px");
      }
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "pin-adjust", role: "region", "aria-label": t("adjust.title") }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "pin-adjust-head" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "pin-adjust-count" }, t("adjust.changedCount", { n: changes.length })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "pin-adjust-actions" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", disabled: adjust.index <= 0, onClick: () => controller.adjustUndo() }, t("adjust.undo")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", disabled: adjust.index >= adjust.historyHistory.length - 1, onClick: () => controller.adjustRedo() }, t("adjust.redo")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", disabled: !hasAdjustChanges(adjust), onClick: () => controller.adjustResetAll() }, t("adjust.resetAll")))), /* @__PURE__ */ import_react4.default.createElement("p", { className: "pin-hint" }, t("editor.adjustHint")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "pin-adjust-body" }, GROUPS.map((group) => {
    const props = ADJUST_PROPERTIES.filter((p) => p.group === group);
    if (props.length === 0) return null;
    return /* @__PURE__ */ import_react4.default.createElement("fieldset", { key: group, className: "pin-adjust-group" }, /* @__PURE__ */ import_react4.default.createElement("legend", null, t("adjust.group." + group)), props.map((def) => {
      const id = baseId + "-" + def.id;
      const value = adjust.current[def.id] ?? "";
      const before = adjust.before[def.id] ?? "";
      const changed = changedSet.has(def.id);
      return /* @__PURE__ */ import_react4.default.createElement("div", { key: def.id, className: "pin-adjust-row" + (changed ? " is-changed" : "") }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: id, className: "pin-adjust-label", title: t("adjust.original", { value: before || "\u2014" }) }, t(def.labelKey), changed ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "pin-adjust-dot", "aria-label": t("adjust.changed") }) : null), def.kind === "select" ? /* @__PURE__ */ import_react4.default.createElement("select", { id, className: "pin-input pin-adjust-input", value, onChange: (e) => handleChange(def.id, e.currentTarget.value) }, (def.options ?? []).map((opt) => /* @__PURE__ */ import_react4.default.createElement("option", { key: opt.value, value: opt.value }, opt.labelKey ? t(opt.labelKey) : opt.value))) : /* @__PURE__ */ import_react4.default.createElement(
        "input",
        {
          id,
          className: "pin-input pin-adjust-input",
          type: "text",
          value,
          spellCheck: false,
          placeholder: def.placeholder || before,
          onChange: (e) => handleChange(def.id, e.currentTarget.value)
        }
      ), /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "pin-icon-btn pin-adjust-reset",
          disabled: !changed,
          "aria-label": t("adjust.resetProperty") + " \xB7 " + t(def.labelKey),
          title: t("adjust.resetProperty"),
          onClick: () => controller.adjustResetProperty(def.id)
        },
        /* @__PURE__ */ import_react4.default.createElement(TrashIcon, { size: 11 })
      ));
    }), group === "box" ? /* @__PURE__ */ import_react4.default.createElement("label", { className: "pin-adjust-lock" }, /* @__PURE__ */ import_react4.default.createElement("input", { type: "checkbox", checked: lockAspect, onChange: (e) => setLockAspect(e.currentTarget.checked) }), /* @__PURE__ */ import_react4.default.createElement("span", null, t("adjust.lockAspect"))) : null);
  })));
}

// src/client/components/EditorCard.tsx
function placementAnchor(editor, surface) {
  const rects = editor.draft.textAnchor?.rects;
  if (surface?.kind === "artifact" && (surface.info.kind === "pdf" || surface.info.kind === "office") && rects && rects.length > 0) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const r of rects) {
      x1 = Math.min(x1, r.x);
      y1 = Math.min(y1, r.y);
      x2 = Math.max(x2, r.x + r.width);
      y2 = Math.max(y2, r.y + r.height);
    }
    return { x: x1, y: y1, width: Math.max(1, x2 - x1), height: Math.max(1, y2 - y1) };
  }
  return editor.anchorRect ?? { x: 200, y: 140, width: 0, height: 0 };
}
function kindLabel(draft, t) {
  if (draft.surfaceKind === "reply-text") return t("chat.kindReplyText");
  switch (draft.targetKind) {
    case "element":
      return t("chat.kindElement");
    case "region":
      return t("chat.kindRegion");
    case "text":
      return t("chat.kindText");
    case "cell-range":
      return t("chat.kindCellRange");
    default:
      return "";
  }
}
function editorTitle(draft, t) {
  if (draft.surfaceKind === "reply-text") return t("editor.titleReply");
  switch (draft.targetKind) {
    case "region":
      return t(draft.artifact?.kind === "image" ? "editor.titleImage" : "editor.titleRegion");
    case "text":
      return t("editor.titleText");
    case "cell-range":
      return t("editor.titleCellRange");
    default:
      return t("editor.titleElement");
  }
}
function EditorCard({ controller, editor, surface, t }) {
  const cardRef = import_react5.default.useRef(null);
  const taRef = import_react5.default.useRef(null);
  const [pos, setPos] = import_react5.default.useState(null);
  const draft = editor.draft;
  const adjust = editor.adjust;
  const dirty = Boolean(adjust && hasAdjustChanges(adjust));
  const canSave = !editor.saving && (editor.comment.trim().length > 0 || dirty);
  import_react5.default.useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    try {
      ta.focus({ preventScroll: true });
      const len = ta.value.length;
      ta.setSelectionRange(len, len);
    } catch {
    }
  }, []);
  import_react5.default.useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const update = () => {
      const anchor = placementAnchor(editor, surface);
      const rect = el.getBoundingClientRect();
      const size = { width: Math.max(rect.width, 340), height: Math.max(rect.height, 190) };
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      const sr = surface?.visibleRect ?? surface?.rect;
      const pane = sr ? {
        x: Math.max(0, sr.x),
        y: Math.max(0, sr.y),
        width: Math.max(0, Math.min(viewport.width, sr.x + sr.width) - Math.max(0, sr.x)),
        height: Math.max(0, Math.min(viewport.height, sr.y + sr.height) - Math.max(0, sr.y))
      } : null;
      const inPane = pane && pane.width >= size.width + 28 && pane.height >= 160;
      const bounds = inPane ? pane : { x: 0, y: 0, ...viewport };
      const localAnchor = { ...anchor, x: anchor.x - bounds.x, y: anchor.y - bounds.y };
      const local = placeAnchoredCard(localAnchor, size, { width: bounds.width, height: bounds.height }, 14, 12);
      const p = { x: local.x + bounds.x, y: local.y + bounds.y };
      setPos((prev) => prev && prev.left === p.x && prev.top === p.y ? prev : { left: p.x, top: p.y });
    };
    update();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      try {
        ro.observe(el);
      } catch {
      }
    }
    window.addEventListener("resize", update);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [editor.anchorRect, editor.adjustOpen, editor.error, editor.saving, editor.comment.length, surface?.kind, surface?.rect.x, surface?.rect.y, surface?.rect.width, surface?.rect.height, surface?.visibleRect?.x, surface?.visibleRect?.y, surface?.visibleRect?.width, surface?.visibleRect?.height]);
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      void controller.closeEditor();
      return;
    }
    if (event.key === "Enter" && !event.shiftKey) {
      if (isImeComposing(event.nativeEvent)) return;
      event.preventDefault();
      void controller.saveEditor();
    }
  };
  const targetSummary = draft.summary || draft.label;
  const chip = draftTypeChip(draft);
  const kind = kindLabel(draft, t);
  return /* @__PURE__ */ import_react5.default.createElement(
    "div",
    {
      ref: cardRef,
      className: "pin-editor",
      role: "dialog",
      "aria-modal": "false",
      "aria-label": editorTitle(draft, t),
      "data-pinpoint-editor": "",
      style: { left: pos ? pos.left : -9999, top: pos ? pos.top : -9999 },
      onPointerDown: (e) => e.stopPropagation()
    },
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-heading" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-kind-chip", title: kind }, chip), /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-editor-target-text", title: targetSummary }, targetSummary)), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "pin-icon-btn pin-editor-close", "aria-label": t("editor.cancel"), title: t("editor.cancel"), onClick: () => void controller.closeEditor() }, /* @__PURE__ */ import_react5.default.createElement(CloseIcon, { size: 14 }))),
    draft.siteExtension ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-meta-line", title: draft.siteExtension.label || draft.siteExtension.extensionId }, t("editor.targetSiteObject"), " \xB7 ", draft.siteExtension.label || draft.siteExtension.objectId || draft.siteExtension.modeId || draft.siteExtension.extensionId) : null,
    draft.selectedText ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-selected", title: draft.selectedText }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-editor-quote" }, draft.selectedText)) : null,
    editor.error ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-error", role: "alert" }, editor.error) : null,
    /* @__PURE__ */ import_react5.default.createElement(
      "textarea",
      {
        ref: taRef,
        className: "pin-editor-textarea",
        value: editor.comment,
        maxLength: 4e3,
        rows: 3,
        placeholder: t("editor.placeholder"),
        "aria-label": t("editor.placeholder"),
        title: t("editor.saveHint") + " \xB7 " + modifierKeyLabel() + "+Enter",
        disabled: editor.saving,
        onChange: (e) => controller.setEditorComment(e.currentTarget.value),
        onKeyDown
      }
    ),
    editor.comment.length > 3600 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-meta" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-hint" }, editor.comment.length, "/4000")) : null,
    editor.adjustOpen && adjust ? /* @__PURE__ */ import_react5.default.createElement(AdjustPanel, { controller, editor, t }) : null,
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "pin-editor-foot" }, editor.itemId ? /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "pin-icon-btn pin-danger-icon pin-editor-delete", "aria-label": t("editor.delete"), title: t("editor.delete"), disabled: editor.saving, onClick: () => void controller.deleteEditorItem() }, /* @__PURE__ */ import_react5.default.createElement(TrashIcon, { size: 16 })) : null, /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        type: "button",
        className: "pin-btn pin-btn-quiet pin-editor-adjust-btn",
        "aria-expanded": editor.adjustOpen ? "true" : "false",
        disabled: !adjust,
        title: adjust ? t("editor.adjust") : t("editor.adjustUnsupported"),
        onClick: () => controller.toggleEditorAdjust()
      },
      /* @__PURE__ */ import_react5.default.createElement(AdjustIcon, { size: 14 }),
      editor.adjustOpen ? t("editor.adjustClose") : t("editor.adjust"),
      dirty && adjust ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-badge-dot", "aria-hidden": "true" }) : null
    ), /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-editor-spacer" }), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "pin-btn pin-btn-quiet", disabled: editor.saving, onClick: () => void controller.closeEditor() }, t("editor.cancel")), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "pin-btn pin-btn-primary", disabled: !canSave, "aria-busy": editor.saving ? "true" : void 0, onClick: () => void controller.saveEditor() }, editor.saving ? t("editor.saving") : t("editor.save"))),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "pin-sr-only" }, editorTitle(draft, t), " \xB7 ", kind, " \xB7 ", t("editor.saveHint"))
  );
}

// src/client/components/ShellOverlay.tsx
function unionRects2(rects) {
  if (rects.length === 0) return null;
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const r of rects) {
    x1 = Math.min(x1, r.x);
    y1 = Math.min(y1, r.y);
    x2 = Math.max(x2, r.x + r.width);
    y2 = Math.max(y2, r.y + r.height);
  }
  return { x: x1, y: y1, width: Math.max(0, x2 - x1), height: Math.max(0, y2 - y1) };
}
function supportsCapture(surface) {
  if (!surface || !surface.available) return false;
  if (surface.kind === "browser") return true;
  return surface.info.kind === "html" || surface.info.kind === "image";
}
function Stage({ controller, state, t }) {
  const surface = state.surface;
  const stageRef = import_react6.default.useRef(null);
  const capture = Boolean(surface && supportsCapture(surface) && state.mode === "annotate" && !state.paused && !state.editor);
  const paused = state.paused;
  const editorOpen = Boolean(state.editor);
  const surfaceKind = surface?.kind;
  const artifactKind = surface?.kind === "artifact" ? surface.info.kind : null;
  import_react6.default.useEffect(() => {
    const el = stageRef.current;
    if (!el || !capture) return;
    const onWheel = (event) => {
      if (paused || editorOpen) return;
      if (artifactKind === "image") return;
      event.preventDefault();
      void controller.wheel(event.deltaX, event.deltaY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [capture, paused, editorOpen, artifactKind, controller]);
  if (!surface) return null;
  const sr = surface.visibleRect ?? surface.rect;
  const session = state.activeSessionId ? state.sessions[state.activeSessionId] : void 0;
  const items = pendingItems(session);
  const markers = state.pinsHidden ? [] : items.filter((item) => {
    const pin = state.pins[item.id];
    return Boolean(pin && pin.visible && pin.rect);
  });
  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    const target = event.target;
    if (target && typeof target.closest === "function" && target.closest("[data-pin-marker]")) return;
    if (!capture) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    controller.pointerDown(event.clientX, event.clientY);
  };
  const drag = state.drag;
  const dragBox = drag && drag.dragging ? (() => {
    const x = Math.min(drag.start.x, drag.current.x) - sr.x;
    const y = Math.min(drag.start.y, drag.current.y) - sr.y;
    const width = Math.abs(drag.current.x - drag.start.x);
    const height = Math.abs(drag.current.y - drag.start.y);
    return { x, y, width, height };
  })() : null;
  const hoverBox = state.hover && !state.editor && !drag ? {
    x: state.hover.rect.x - sr.x,
    y: state.hover.rect.y - sr.y,
    width: state.hover.rect.width,
    height: state.hover.rect.height
  } : null;
  const hoverLabelLeft = hoverBox ? Math.max(2, Math.min(sr.width - 140, hoverBox.x)) : 0;
  const hoverLabelTop = hoverBox ? Math.max(0, hoverBox.y - 24) : 0;
  const activeEditor = state.editor;
  const textRects = activeEditor?.draft.textAnchor?.rects;
  const docTextAnchor = surface.kind === "artifact" && (surface.info.kind === "pdf" || surface.info.kind === "office") && textRects && textRects.length > 0 ? unionRects2(textRects) : null;
  const fallbackAnchor = activeEditor?.anchorRect && (activeEditor.anchorRect.width >= 4 || activeEditor.anchorRect.height >= 4) ? activeEditor.anchorRect : null;
  const activeAnchor = docTextAnchor ?? fallbackAnchor;
  const selectedBox = activeAnchor ? {
    x: activeAnchor.x - sr.x,
    y: activeAnchor.y - sr.y,
    width: Math.max(2, activeAnchor.width),
    height: Math.max(2, activeAnchor.height)
  } : null;
  const sentFlash = state.highlightRect ? {
    x: state.highlightRect.x - sr.x,
    y: state.highlightRect.y - sr.y,
    width: Math.max(2, state.highlightRect.width),
    height: Math.max(2, state.highlightRect.height)
  } : null;
  const cursor = capture ? surface.kind === "artifact" && surface.info.kind === "image" ? "crosshair" : state.subMode === "text" ? "text" : "crosshair" : "default";
  return import_react6.default.createElement(
    "div",
    {
      ref: stageRef,
      className: "pin-stage" + (capture ? " is-capture" : ""),
      "data-pinpoint-stage": "",
      "data-pinpoint-ui": "",
      style: { left: sr.x + "px", top: sr.y + "px", width: sr.width + "px", height: sr.height + "px", pointerEvents: capture ? "auto" : "none", cursor },
      onPointerDown,
      onPointerMove: (event) => {
        controller.pointerMove(event.clientX, event.clientY);
      },
      onPointerUp: (event) => {
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
        }
        void controller.pointerUp(event.clientX, event.clientY);
      },
      onPointerCancel: () => {
        controller.cancelDrag();
      },
      onPointerLeave: () => {
        if (!controller.store.getSnapshot().drag) controller.clearHover();
      }
    },
    selectedBox ? import_react6.default.createElement("div", {
      className: "pin-selected-box",
      style: { left: selectedBox.x + "px", top: selectedBox.y + "px", width: Math.max(1, selectedBox.width) + "px", height: Math.max(1, selectedBox.height) + "px" },
      "aria-hidden": "true"
    }) : null,
    sentFlash ? import_react6.default.createElement("div", {
      className: "pin-selected-box pin-sent-flash",
      style: { left: sentFlash.x + "px", top: sentFlash.y + "px", width: Math.max(1, sentFlash.width) + "px", height: Math.max(1, sentFlash.height) + "px" },
      "aria-hidden": "true"
    }) : null,
    hoverBox ? import_react6.default.createElement("div", {
      className: "pin-hover-box" + (state.hover?.crossOrigin ? " is-cross-origin" : ""),
      style: { left: hoverBox.x + "px", top: hoverBox.y + "px", width: Math.max(1, hoverBox.width) + "px", height: Math.max(1, hoverBox.height) + "px" },
      "aria-hidden": "true"
    }) : null,
    hoverBox ? import_react6.default.createElement("div", {
      className: "pin-hover-tag",
      style: { left: hoverLabelLeft + "px", top: hoverLabelTop + "px" },
      role: "status"
    }, state.hover?.label || "") : null,
    dragBox && drag?.mode === "pen" && drag.stroke ? import_react6.default.createElement("svg", {
      className: "pin-pen-layer",
      width: sr.width,
      height: sr.height,
      "aria-hidden": "true"
    }, import_react6.default.createElement("polyline", {
      points: drag.stroke.map((p) => p.x - sr.x + "," + (p.y - sr.y)).join(" "),
      fill: "none",
      stroke: "#ef4444",
      strokeWidth: 3,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })) : null,
    dragBox ? import_react6.default.createElement("div", {
      className: "pin-drag-box" + (drag?.mode === "text" ? " is-text" : ""),
      style: { left: dragBox.x + "px", top: dragBox.y + "px", width: Math.max(1, dragBox.width) + "px", height: Math.max(1, dragBox.height) + "px" },
      "aria-hidden": "true"
    }, import_react6.default.createElement("span", { className: "pin-drag-size" }, Math.round(dragBox.width) + " \xD7 " + Math.round(dragBox.height))) : null,
    markers.map((item) => {
      const pin = state.pins[item.id];
      if (!pin || !pin.rect) return null;
      const localX = pin.rect.x - sr.x;
      const localY = pin.rect.y - sr.y;
      const regionLike = item.kind === "region" || item.surfaceKind === "image-region";
      const summary = itemTargetSummary(item, t);
      const label = t("pins.markerLabel", { n: item.seq, summary });
      const highlight = state.highlightPinId === item.id || state.editor?.itemId === item.id;
      const strikeRects = pin.rects ?? [];
      return import_react6.default.createElement(
        import_react6.default.Fragment,
        { key: item.id },
        ...strikeRects.map((rect, index) => import_react6.default.createElement("div", {
          key: "strike-" + index,
          className: "pin-strike-mark" + (highlight ? " is-highlight" : ""),
          style: {
            left: Math.round(rect.x - sr.x) + "px",
            top: Math.round(rect.y - sr.y + Math.max(1, rect.height * 0.55)) + "px",
            width: Math.max(2, Math.round(rect.width)) + "px"
          },
          "aria-hidden": "true"
        })),
        regionLike && (pin.rect.width > 2 || pin.rect.height > 2 || item.kind === "region") ? import_react6.default.createElement("div", {
          className: "pin-region-mark" + (highlight ? " is-highlight" : ""),
          style: { left: localX + "px", top: localY + "px", width: Math.max(1, pin.rect.width) + "px", height: Math.max(1, pin.rect.height) + "px" },
          "aria-hidden": "true"
        }) : null,
        import_react6.default.createElement("button", {
          type: "button",
          className: "pin-marker" + (highlight ? " is-highlight" : "") + (regionLike ? " is-region" : ""),
          style: {
            left: Math.max(0, regionLike ? localX - 10 : localX - 10) + "px",
            top: Math.max(0, regionLike ? localY - 10 : localY - 10) + "px"
          },
          "data-pin-marker": "",
          "data-pinpoint-ui": "",
          "aria-label": label,
          title: label,
          onClick: (event) => {
            event.stopPropagation();
            void controller.editItem(item.id);
          },
          onPointerDown: (event) => {
            event.stopPropagation();
          }
        }, String(item.seq))
      );
    })
  );
}
function useVisiblePreviewRect(previewEl, layoutRect) {
  const [frame, setFrame] = import_react6.default.useState(null);
  const lx = layoutRect?.x;
  const ly = layoutRect?.y;
  const lw = layoutRect?.width;
  const lh = layoutRect?.height;
  import_react6.default.useEffect(() => {
    if (!previewEl) {
      setFrame(null);
      return;
    }
    let raf = 0;
    const measure = () => {
      const next = visibleRectOf(previewEl, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });
      setFrame((prev) => rectsEqual(prev, next) ? prev : next);
    };
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };
    measure();
    window.addEventListener("resize", schedule);
    document.addEventListener("scroll", schedule, true);
    let observer = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(schedule);
      try {
        observer.observe(previewEl);
      } catch {
      }
    }
    return () => {
      window.removeEventListener("resize", schedule);
      document.removeEventListener("scroll", schedule, true);
      try {
        observer?.disconnect();
      } catch {
      }
      if (raf) cancelAnimationFrame(raf);
    };
  }, [previewEl, lx, ly, lw, lh]);
  return frame;
}
function ArtifactEntry({ controller, state, t }) {
  const artifactSurface = state.surface?.kind === "artifact" ? state.surface : null;
  const measuredFrame = useVisiblePreviewRect(artifactSurface?.info.previewEl ?? null, artifactSurface?.rect ?? null);
  const visibleFrame = artifactSurface?.visibleRect ?? measuredFrame;
  if (state.mode !== "off") return null;
  const unsupported = state.unsupportedPreview;
  if (unsupported && !state.surface) {
    return import_react6.default.createElement("div", {
      className: "pin-unsupported-inline",
      role: "status",
      style: {
        left: Math.max(8, unsupported.rect.x + 8) + "px",
        top: Math.max(8, unsupported.rect.y + Math.min(unsupported.rect.height - 34, 240)) + "px"
      }
    }, t(unsupported.reasonKey));
  }
  const surface = state.surface;
  if (!surface || surface.kind !== "artifact") return null;
  if (!visibleFrame) return null;
  const position = placeArtifactEntry(visibleFrame, { width: window.innerWidth, height: window.innerHeight });
  const reason = surface.unavailableReason;
  return import_react6.default.createElement(
    import_react6.default.Fragment,
    null,
    !surface.available && reason ? import_react6.default.createElement("div", {
      className: "pin-unsupported-inline",
      role: "status",
      style: { right: position.right + "px", bottom: position.bottom + 40 + "px" }
    }, t(reason)) : null,
    import_react6.default.createElement("button", {
      type: "button",
      className: "pin-artifact-annotate",
      style: { right: position.right + "px", bottom: position.bottom + "px" },
      "data-pinpoint-ui": "",
      "aria-pressed": "false",
      disabled: !surface.available,
      title: surface.available ? t("tool.enter") : t(reason || "artifacts.unsupported"),
      onClick: () => {
        void controller.toggleMode();
      }
    }, import_react6.default.createElement(PinIcon, { size: 12 }), import_react6.default.createElement("span", null, t("tool.annotate")))
  );
}
function OverlayBody({ controller, state }) {
  const t = controller.t;
  return import_react6.default.createElement(
    "div",
    { className: "pin-portal-root", "data-pinpoint-ui": "" },
    import_react6.default.createElement(Stage, { controller, state, t }),
    import_react6.default.createElement(ArtifactEntry, { controller, state, t }),
    state.mode === "annotate" && state.surface ? import_react6.default.createElement(ModeBar, { controller, state, t }) : null,
    state.editor && (state.editor.draft.surfaceKind === "reply-text" || state.surface) ? import_react6.default.createElement(EditorCard, { key: state.editor.itemId || "new-editor", controller, editor: state.editor, surface: state.surface, t }) : null,
    state.surfaceNotice ? import_react6.default.createElement("div", { className: "pin-surface-notice", role: "status" }, state.surfaceNotice) : null,
    state.toast ? import_react6.default.createElement("div", {
      className: "pin-toast is-" + state.toast.kind,
      role: state.toast.kind === "error" ? "alert" : "status",
      "aria-live": state.toast.kind === "error" ? "assertive" : "polite"
    }, state.toast.text) : null
  );
}
function createShellOverlay(controller) {
  return function ShellOverlaySlot() {
    const state = usePinpoint(controller);
    if (typeof document === "undefined" || !document.body) return null;
    return (0, import_react_dom.createPortal)(import_react6.default.createElement(OverlayBody, { controller, state }), document.body);
  };
}

// src/client/components/AttachmentCard.tsx
var import_react7 = __toESM(require("react"), 1);
var import_react_dom2 = require("react-dom");

// src/client/shot-url.ts
function shotUrl(id) {
  return id ? API_PREFIX + "/shots/" + encodeURIComponent(id) : "";
}

// src/client/composer-anchor.ts
function findComposerAnchor(el) {
  const card = el ? el.closest("[data-composer-session]") : null;
  if (!card) return null;
  let attachments = null;
  for (const child of Array.from(card.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const cls = typeof child.className === "string" ? child.className : "";
    if (!/(^|_)attachments$/.test(cls)) continue;
    if (!child.querySelector('[data-slot="conversation.input.attachments"]')) continue;
    attachments = child;
    break;
  }
  return { card, attachments };
}

// src/client/components/AttachmentCard.tsx
function useComposerAnchor(anchorRef, active) {
  const [anchor, setAnchor] = import_react7.default.useState(null);
  import_react7.default.useLayoutEffect(() => {
    if (!active) {
      setAnchor(null);
      return;
    }
    let ro = null;
    let observed = null;
    const update = () => {
      const el = anchorRef.current;
      if (!el || typeof window === "undefined") return;
      const found = findComposerAnchor(el);
      if (!found) return;
      const target = found.attachments ?? found.card;
      const r = found.card.getBoundingClientRect();
      if (r.width < 30) return;
      const vw = window.innerWidth;
      const width = Math.min(Math.max(r.width, 320), Math.min(720, vw - 16));
      const left = Math.min(Math.max(8, r.left), Math.max(8, vw - width - 8));
      const bottom = Math.max(8, window.innerHeight - r.top + 8);
      if (observed !== found.card) {
        ro?.disconnect();
        observed = found.card;
        if (typeof ResizeObserver !== "undefined") {
          ro = new ResizeObserver(update);
          try {
            ro.observe(found.card);
            ro.observe(el);
          } catch {
          }
        }
      }
      setAnchor((prev) => prev && prev.target === target && Math.abs(prev.left - left) < 0.5 && Math.abs(prev.bottom - bottom) < 0.5 && Math.abs(prev.width - width) < 0.5 ? prev : { target, left, bottom, width });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [anchorRef, active]);
  return anchor;
}
function anchorChip(item, state, t) {
  const pin = state.pins[item.id];
  if (pin && pin.anchorState !== "ok") {
    const key = pin.anchorState === "page-changed" ? "attachment.pageChanged" : pin.anchorState === "other-view" ? "attachment.otherPage" : pin.anchorState === "other-sheet" ? "attachment.otherSheet" : "attachment.detached";
    return t(key);
  }
  if (item.surfaceKind.startsWith("browser-") && state.surface?.kind === "browser" && state.surface.page) {
    const st = browserAnchorState(item, state.activeSessionId, state.surface.page.url, state.surface.page.documentId);
    if (st !== "ok") return t(st === "page-changed" ? "attachment.pageChanged" : "attachment.detached");
  }
  return null;
}
function commentText(item, t) {
  return item.comment || t("editor.tweaksOnly", { n: item.tweaks?.length ?? 0 });
}
function Thumb({ item }) {
  const url = shotUrl(item.screenshot?.id);
  if (url) return import_react7.default.createElement("span", { className: "pin-att-thumb", "aria-hidden": "true" }, import_react7.default.createElement("img", { src: url, alt: "", loading: "lazy", draggable: false }));
  return import_react7.default.createElement("span", { className: "pin-att-thumb is-placeholder", "aria-hidden": "true" }, import_react7.default.createElement(CommentIcon, { size: 18 }));
}
function AttachmentCard({ controller, sessionId, state }) {
  const t = controller.t;
  const anchorRef = import_react7.default.useRef(null);
  const session = state.sessions[sessionId];
  const items = pendingItems(session);
  const active = state.activeSessionId === sessionId;
  const show = active && items.length > 0 && Boolean(session?.loaded);
  const anchor = useComposerAnchor(anchorRef, show);
  const [panelOpen, setPanelOpen] = import_react7.default.useState(false);
  const [confirmClear, setConfirmClear] = import_react7.default.useState(false);
  const [busyId, setBusyId] = import_react7.default.useState(null);
  const editorActive = Boolean(state.editor);
  import_react7.default.useEffect(() => {
    if (items.length === 0) {
      setConfirmClear(false);
      setPanelOpen(false);
      setBusyId(null);
    }
  }, [items.length]);
  import_react7.default.useEffect(() => {
    if (editorActive) {
      setPanelOpen(false);
      setConfirmClear(false);
    }
  }, [editorActive]);
  import_react7.default.useEffect(() => {
    if (state.mode !== "off") {
      setPanelOpen(false);
      setConfirmClear(false);
    }
  }, [state.mode]);
  import_react7.default.useEffect(() => {
    if (!panelOpen) return void 0;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (confirmClear) setConfirmClear(false);
      else setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [panelOpen, confirmClear]);
  const run = async (id, fn) => {
    if (busyId) return;
    setBusyId(id);
    try {
      await fn();
    } finally {
      setBusyId(null);
    }
  };
  const error = session?.error;
  const errorText = error ? error.kind === "conflict" ? t("attachment.conflict") : error.kind === "load" ? t("attachment.loadFailed", { reason: error.message }) : t("attachment.syncError", { reason: error.message }) : "";
  if (!show || !anchor) {
    return import_react7.default.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" });
  }
  const visible2 = items.slice(-2);
  const strip = (0, import_react_dom2.createPortal)(
    import_react7.default.createElement(
      "div",
      {
        className: "pin-attachment",
        "data-pinpoint-ui": "",
        "data-pinpoint-attachment-strip": "",
        onPointerDown: (e) => e.stopPropagation()
      },
      import_react7.default.createElement(
        "div",
        { className: "pin-att-pills", role: "group", "aria-label": t("attachment.title", { count: items.length }) },
        visible2.map((item) => {
          const comment = commentText(item, t);
          return import_react7.default.createElement(
            "button",
            {
              key: item.id,
              type: "button",
              className: "pin-att-pill",
              title: comment + " \xB7 " + itemTargetSummary(item, t),
              "aria-label": t("chat.itemLabel", { n: item.seq }) + " \xB7 " + comment,
              "aria-expanded": panelOpen ? "true" : "false",
              onClick: () => setPanelOpen((v) => !v)
            },
            import_react7.default.createElement(CommentIcon, { size: 15, className: "pin-att-pill-icon" }),
            import_react7.default.createElement("span", { className: "pin-att-pill-text" }, comment)
          );
        }),
        import_react7.default.createElement("button", {
          type: "button",
          className: "pin-att-more" + (panelOpen ? " is-open" : ""),
          "aria-expanded": panelOpen ? "true" : "false",
          "aria-label": panelOpen ? t("attachment.collapse") : t("attachment.more", { count: items.length }),
          title: panelOpen ? t("attachment.collapse") : t("attachment.more", { count: items.length }),
          onClick: () => setPanelOpen((v) => !v)
        }, import_react7.default.createElement(MoreIcon, { size: 17 }))
      )
    ),
    anchor.target
  );
  if (!panelOpen) return import_react7.default.createElement(
    import_react7.default.Fragment,
    null,
    import_react7.default.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" }),
    strip
  );
  const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1024;
  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 768;
  const panelWidth = Math.min(380, Math.max(280, Math.min(anchor.width, viewportWidth - 16)));
  const panelLeft = Math.min(anchor.left, Math.max(8, viewportWidth - panelWidth - 8));
  const panelMaxHeight = Math.max(160, Math.min(500, Math.floor(viewportHeight * 0.58), Math.floor(viewportHeight - anchor.bottom - 8)));
  const panel = (0, import_react_dom2.createPortal)(
    import_react7.default.createElement(
      "div",
      {
        className: "pin-att-panel",
        "data-pinpoint-ui": "",
        "data-pinpoint-attachment-card": "",
        role: "region",
        "aria-label": t("attachment.title", { count: items.length }),
        style: { left: panelLeft + "px", bottom: anchor.bottom + "px", width: panelWidth + "px", maxHeight: panelMaxHeight + "px" },
        onPointerDown: (e) => e.stopPropagation()
      },
      import_react7.default.createElement("span", { className: "pin-sr-only" }, t("attachment.title", { count: items.length }) + " \xB7 " + t("attachment.subtitle")),
      errorText ? import_react7.default.createElement(
        "div",
        { className: "pin-att-error", role: "alert" },
        import_react7.default.createElement("span", null, errorText),
        error?.kind === "load" ? import_react7.default.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.ensureSessionLoaded(sessionId) }, t("attachment.retry")) : null
      ) : null,
      import_react7.default.createElement(
        "div",
        { className: "pin-att-body" },
        groupItems(items, sessionId, t).map((group) => import_react7.default.createElement(
          "div",
          { key: group.key, className: "pin-att-group" },
          import_react7.default.createElement("div", { className: "pin-att-group-head", title: group.label }, group.label),
          import_react7.default.createElement(
            "ul",
            { className: "pin-att-list" },
            group.items.map((item) => {
              const anchorState = anchorChip(item, state, t);
              const dot = item.screenshotError && item.surfaceKind.startsWith("browser-") ? t("attachment.screenshotFailed") : !item.screenshot && item.surfaceKind !== "reply-text" ? t("attachment.noScreenshot") : null;
              const comment = commentText(item, t);
              return import_react7.default.createElement(
                "li",
                { key: item.id, className: "pin-att-row" },
                import_react7.default.createElement(Thumb, { item }),
                import_react7.default.createElement(
                  "button",
                  {
                    type: "button",
                    className: "pin-att-row-main",
                    title: t("attachment.locate"),
                    "aria-label": t("attachment.locateLabel", { n: item.seq }) + " \xB7 " + comment,
                    disabled: busyId !== null,
                    onClick: () => void run("locate:" + item.id, () => controller.locateItem(item))
                  },
                  import_react7.default.createElement(
                    "span",
                    { className: "pin-att-row-top" },
                    import_react7.default.createElement("span", { className: "pin-kind-chip", title: t(itemKindKey(item)) }, itemTypeChip(item)),
                    anchorState ? import_react7.default.createElement("span", { className: "pin-chip is-warn" }, anchorState) : null,
                    dot ? import_react7.default.createElement("span", { className: "pin-chip is-muted" }, dot) : null,
                    item.siteExtension ? import_react7.default.createElement("span", { className: "pin-chip is-muted" }, t("attachment.siteTag")) : null
                  ),
                  import_react7.default.createElement("span", { className: "pin-att-comment" }, comment),
                  import_react7.default.createElement("span", { className: "pin-att-target", title: itemTargetSummary(item, t) }, itemTargetSummary(item, t))
                ),
                import_react7.default.createElement(
                  "div",
                  { className: "pin-att-row-actions" },
                  import_react7.default.createElement("button", {
                    type: "button",
                    className: "pin-icon-btn",
                    disabled: busyId !== null,
                    "aria-label": t("attachment.editLabel", { n: item.seq }),
                    title: t("attachment.edit"),
                    onClick: () => void run("edit:" + item.id, () => controller.editItem(item.id))
                  }, import_react7.default.createElement(EditIcon, { size: 15 })),
                  import_react7.default.createElement("button", {
                    type: "button",
                    className: "pin-icon-btn pin-danger-icon",
                    disabled: busyId !== null,
                    "aria-label": t("attachment.deleteLabel", { n: item.seq }),
                    title: t("attachment.delete"),
                    onClick: () => void run("delete:" + item.id, () => controller.deleteItem(item.id))
                  }, import_react7.default.createElement(TrashIcon, { size: 15 }))
                )
              );
            })
          )
        ))
      ),
      confirmClear ? import_react7.default.createElement(
        "div",
        { className: "pin-att-confirm", role: "alertdialog", "aria-label": t("attachment.clear") },
        import_react7.default.createElement("span", null, t("mode.discardConfirm", { n: items.length })),
        import_react7.default.createElement(
          "div",
          { className: "pin-att-confirm-actions" },
          import_react7.default.createElement("button", { type: "button", className: "pin-btn", onClick: () => setConfirmClear(false) }, t("mode.confirmCancel")),
          import_react7.default.createElement("button", { type: "button", className: "pin-btn pin-btn-danger", disabled: Boolean(session?.syncing), onClick: () => {
            setConfirmClear(false);
            void controller.clearPending(sessionId);
          } }, t("mode.discardConfirmYes"))
        )
      ) : null,
      import_react7.default.createElement(
        "div",
        { className: "pin-att-foot" },
        import_react7.default.createElement("span", { className: "pin-att-sub" }, session?.syncing ? t("attachment.syncing") : t("attachment.subtitle")),
        import_react7.default.createElement("button", {
          type: "button",
          className: "pin-att-remove",
          "aria-label": t("attachment.clearLabel", { count: items.length }),
          disabled: Boolean(session?.syncing) || Boolean(session?.dirty),
          onClick: () => setConfirmClear(true)
        }, t("attachment.removeAll"))
      )
    ),
    document.body
  );
  return import_react7.default.createElement(
    import_react7.default.Fragment,
    null,
    import_react7.default.createElement("span", { ref: anchorRef, className: "pin-composer-anchor", "aria-hidden": "true", "data-pinpoint-ui": "", "data-pinpoint-anchor": "" }),
    strip,
    panel
  );
}
function itemKindKey(item) {
  if (item.kind === "element") return "chat.kindElement";
  if (item.kind === "region") return "chat.kindRegion";
  if (item.kind === "text") return "chat.kindText";
  if (item.kind === "cell-range") return "chat.kindCellRange";
  if (item.kind === "reply-text") return "chat.kindReplyText";
  return "chat.kindElement";
}
function createAttachmentSlot(controller) {
  return function ComposerAttachmentSlot(props) {
    const sessionId = typeof props.sessionId === "string" ? props.sessionId : void 0;
    const state = usePinpoint(controller);
    import_react7.default.useEffect(() => {
      if (sessionId) controller.setActiveSession(sessionId);
    }, [sessionId]);
    const useInput = props.useInput;
    const phase = typeof useInput === "function" ? useInput((input) => input && input.phase) : void 0;
    const prevPhase = import_react7.default.useRef(phase);
    import_react7.default.useEffect(() => {
      const prev = prevPhase.current;
      prevPhase.current = phase;
      if (prev === "sending" && phase && phase !== "sending" && sessionId) void controller.refreshSession(sessionId);
    }, [phase, sessionId]);
    if (!sessionId) return null;
    return import_react7.default.createElement(AttachmentCard, { controller, sessionId, state });
  };
}

// src/client/components/ChatCard.tsx
var import_react8 = __toESM(require("react"), 1);
function createChatNodeDefinition() {
  return {
    kind: CHAT_NODE_KIND,
    target: "chat",
    match(event) {
      if (!event || event.type !== "user/message") return null;
      if (event.surfaceOp !== "append") return null;
      const source = event.data && event.data.source;
      if (!source || source.kind !== SOURCE_KIND) return null;
      return { id: String(event.data.id || source.snapshotId || event.seq), role: "start", exclusive: true };
    },
    start(_context, match) {
      const event = match && match.event ? match.event : {};
      const data = event.data || {};
      const source = data.source || {};
      const content = Array.isArray(data.content) ? data.content : [];
      const images = content.filter((block) => block && block.type === "image").length;
      const items = Array.isArray(source.items) ? source.items : [];
      const fallbackText = content.filter((block) => block && block.type === "text" && typeof block.text === "string").map((block) => String(block.text)).join("\n").trim();
      return {
        items,
        ...fallbackText && items.length === 0 ? { fallbackText: fallbackText.slice(0, 8e3) } : {},
        attachedImages: images,
        skippedImages: typeof source.skippedImages === "number" ? source.skippedImages : 0,
        ...typeof source.skipReason === "string" ? { skipReason: source.skipReason } : {},
        ...typeof source.sessionId === "string" ? { sessionId: source.sessionId } : {},
        ...typeof source.createdAt === "string" ? { createdAt: source.createdAt } : {},
        ...typeof source.form === "string" ? { form: source.form } : {}
      };
    },
    update(context) {
      return context.state;
    },
    buildViewNode(context) {
      if (!context.state) return null;
      const start = context.start ?? (context.matches && context.matches[0]);
      const seq = start && start.event && typeof start.event.seq === "number" ? start.event.seq : 0;
      const location = (context.start && context.start.location) ?? (context.matches && context.matches[0] && context.matches[0].location) ?? { kind: "unresolved" };
      return {
        key: context.key,
        kind: CHAT_NODE_KIND,
        id: context.id,
        target: "chat",
        anchorSeq: seq,
        location,
        visibility: "visible",
        data: context.state,
        groupTree: "input"
      };
    }
  };
}
function ChatCard({ controller, node, sessionId, t }) {
  const data = node && node.data || { items: [] };
  const items = Array.isArray(data.items) ? data.items : [];
  const [expanded, setExpanded] = import_react8.default.useState(true);
  const bodyId = import_react8.default.useId();
  import_react8.default.useEffect(() => {
    if (!sessionId || items.length === 0) return void 0;
    controller.noteSentFromCard(sessionId, items);
    void controller.refreshSession(sessionId);
    const retry = setTimeout(() => {
      void controller.refreshSession(sessionId);
    }, 600);
    return () => clearTimeout(retry);
  }, [sessionId, items, controller]);
  if (items.length === 0 && data.fallbackText) {
    return import_react8.default.createElement(
      "div",
      {
        className: "pin-chat-card",
        "data-pinpoint-ui": "",
        "data-pinpoint-source": ""
      },
      import_react8.default.createElement(
        "div",
        { className: "pin-chat-head" },
        import_react8.default.createElement("span", { className: "pin-chat-icon", "aria-hidden": "true" }, import_react8.default.createElement(CommentIcon, { size: 15 })),
        import_react8.default.createElement("span", { className: "pin-chat-title" }, t("chat.fallbackTitle"))
      ),
      import_react8.default.createElement("pre", { className: "pin-chat-fallback" }, data.fallbackText)
    );
  }
  if (items.length === 0) return null;
  const imageSummary = data.attachedImages ? t("chat.images", { count: data.attachedImages }) + (data.skippedImages ? " \xB7 " + t("chat.imagesOmitted", { count: data.skippedImages }) : "") : data.skippedImages ? t("chat.imagesOmitted", { count: data.skippedImages }) : "";
  return import_react8.default.createElement(
    "div",
    {
      className: "pin-chat-card",
      "data-pinpoint-ui": "",
      "data-pinpoint-chat-card": "",
      "data-pinpoint-source": ""
    },
    import_react8.default.createElement(
      "div",
      { className: "pin-chat-head" },
      import_react8.default.createElement(
        "button",
        {
          type: "button",
          className: "pin-chat-head-main",
          "aria-expanded": expanded ? "true" : "false",
          "aria-controls": bodyId,
          onClick: () => setExpanded((v) => !v)
        },
        import_react8.default.createElement("span", { className: "pin-chat-icon", "aria-hidden": "true" }, import_react8.default.createElement(CommentIcon, { size: 15 })),
        import_react8.default.createElement("span", { className: "pin-chat-title" }, t("chat.title", { count: items.length })),
        import_react8.default.createElement("span", { className: "pin-att-sub" }, t("chat.subtitle")),
        imageSummary ? import_react8.default.createElement("span", { className: "pin-hint" }, imageSummary) : null
      ),
      import_react8.default.createElement("button", {
        type: "button",
        className: "pin-icon-btn",
        "aria-expanded": expanded ? "true" : "false",
        "aria-controls": bodyId,
        "aria-label": t("chat.toggle"),
        title: t("chat.toggle"),
        onClick: () => setExpanded((v) => !v)
      }, import_react8.default.createElement(ChevronIcon, { size: 12, open: expanded }))
    ),
    expanded ? import_react8.default.createElement(
      "ul",
      { id: bodyId, className: "pin-chat-list" },
      items.map((item, index) => {
        const seq = item.seq || index + 1;
        const summary = itemTargetSummary(item, t);
        const chip = itemTypeChip(item);
        const comment = item.comment || (item.tweaks && item.tweaks.length ? t("editor.tweaksOnly", { n: item.tweaks.length }) : "");
        return import_react8.default.createElement(
          "li",
          { key: item.id || String(index), className: "pin-chat-row-item" },
          import_react8.default.createElement(
            "button",
            {
              type: "button",
              className: "pin-chat-row",
              "aria-label": t("chat.locateLabel", { n: seq }) + " \xB7 " + comment,
              title: t("chat.locate"),
              onClick: () => {
                void controller.locateItem(item);
              }
            },
            // Sent screenshots are removed from the cache after sending; use a stable placeholder
            // instead of requesting a deleted shot URL.
            import_react8.default.createElement("span", { className: "pin-att-thumb is-placeholder", "aria-hidden": "true" }, import_react8.default.createElement(CommentIcon, { size: 18 })),
            import_react8.default.createElement(
              "span",
              { className: "pin-chat-row-main" },
              import_react8.default.createElement(
                "span",
                { className: "pin-chat-row-meta" },
                import_react8.default.createElement("span", { className: "pin-chat-seq", "aria-hidden": "true" }, "#" + seq),
                import_react8.default.createElement("span", { className: "pin-kind-chip" }, chip),
                item.siteExtension ? import_react8.default.createElement("span", { className: "pin-chip is-muted" }, t("chat.siteTag")) : null,
                item.tweaks && item.tweaks.length ? import_react8.default.createElement("span", { className: "pin-chip is-muted" }, t("chat.adjustCount", { n: item.tweaks.length })) : null,
                item.selectedText && item.kind !== "text" ? import_react8.default.createElement("span", { className: "pin-chip is-muted" }, t("chat.selectedText")) : null
              ),
              import_react8.default.createElement("span", { className: "pin-att-comment" }, comment),
              import_react8.default.createElement("span", { className: "pin-att-target" }, summary)
            ),
            import_react8.default.createElement("span", { className: "pin-chat-locate", "aria-hidden": "true" }, t("chat.locate"))
          )
        );
      })
    ) : null
  );
}
function createChatCard(controller) {
  return function ChatAnnotationCardSlot(props) {
    const sessionId = typeof props.sessionId === "string" ? props.sessionId : void 0;
    const node = props.node;
    const t = typeof props.t === "function" ? props.t : controller.t;
    return import_react8.default.createElement(ChatCard, { controller, node, sessionId, t });
  };
}

// src/client/components/SettingsSection.tsx
var import_react9 = __toESM(require("react"), 1);
function PinpointSettingsIcon({ size = 16, className }) {
  return import_react9.default.createElement(SettingsIcon, { size, className });
}
function SettingsSection({ controller }) {
  const state = usePinpoint(controller);
  const t = controller.t;
  const radioName = import_react9.default.useId();
  const [saved, setSaved] = import_react9.default.useState(false);
  const [busySite, setBusySite] = import_react9.default.useState(null);
  const savedTimer = import_react9.default.useRef(null);
  import_react9.default.useEffect(() => {
    void controller.loadSites();
    void controller.loadHealth();
    return () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    };
  }, [controller]);
  const change = async (patch) => {
    const ok = await controller.updateSettings(patch);
    if (ok) {
      setSaved(true);
      if (savedTimer.current) clearTimeout(savedTimer.current);
      savedTimer.current = setTimeout(() => {
        savedTimer.current = null;
        setSaved(false);
      }, 1800);
    }
  };
  const revoke = async (origin) => {
    if (busySite) return;
    setBusySite(origin);
    try {
      await controller.setSiteEnabled(origin, false);
    } finally {
      setBusySite(null);
    }
  };
  const settings = state.settings;
  const enabledSites = state.sites.filter((site) => site.enabled);
  const health = state.health;
  return import_react9.default.createElement(
    "section",
    { className: "pin-settings", "data-pinpoint-ui": "", "data-pinpoint-settings": "" },
    import_react9.default.createElement(
      "header",
      { className: "pin-settings-head" },
      import_react9.default.createElement("h2", { className: "pin-settings-title" }, t("settings.title")),
      import_react9.default.createElement("p", { className: "pin-settings-desc" }, t("settings.description"))
    ),
    import_react9.default.createElement(
      "div",
      { className: "pin-settings-card", role: "group", "aria-label": t("settings.screenshotHeading") },
      import_react9.default.createElement("h3", { className: "pin-settings-h3" }, t("settings.screenshotHeading")),
      state.settingsLoading ? import_react9.default.createElement("p", { className: "pin-hint", role: "status" }, t("settings.loading")) : null,
      import_react9.default.createElement(
        "label",
        { className: "pin-radio" },
        import_react9.default.createElement("input", {
          type: "radio",
          name: radioName,
          value: "always",
          checked: settings.screenshotPolicy === "always",
          disabled: state.settingsLoading,
          onChange: () => {
            void change({ screenshotPolicy: "always" });
          }
        }),
        import_react9.default.createElement(
          "span",
          { className: "pin-radio-body" },
          import_react9.default.createElement("span", { className: "pin-radio-label" }, t("settings.policyAlways")),
          import_react9.default.createElement("span", { className: "pin-hint" }, t("settings.policyAlwaysHint"))
        )
      ),
      import_react9.default.createElement(
        "label",
        { className: "pin-radio" },
        import_react9.default.createElement("input", {
          type: "radio",
          name: radioName,
          value: "region-only",
          checked: settings.screenshotPolicy === "region-only",
          disabled: state.settingsLoading,
          onChange: () => {
            void change({ screenshotPolicy: "region-only" });
          }
        }),
        import_react9.default.createElement(
          "span",
          { className: "pin-radio-body" },
          import_react9.default.createElement("span", { className: "pin-radio-label" }, t("settings.policyRegionOnly")),
          import_react9.default.createElement("span", { className: "pin-hint" }, t("settings.policyRegionOnlyHint"))
        )
      ),
      import_react9.default.createElement("p", { className: "pin-settings-note", role: "note" }, t("settings.usageNote")),
      import_react9.default.createElement(
        "label",
        { className: "pin-check" },
        import_react9.default.createElement("input", { type: "checkbox", checked: settings.highlightPins === true, disabled: state.settingsLoading, onChange: (e) => {
          void change({ highlightPins: e.currentTarget.checked });
        } }),
        import_react9.default.createElement(
          "span",
          { className: "pin-radio-body" },
          import_react9.default.createElement("span", { className: "pin-radio-label" }, t("settings.highlightHeading")),
          import_react9.default.createElement("span", { className: "pin-hint" }, t("settings.highlightDescription"))
        )
      ),
      saved ? import_react9.default.createElement("p", { className: "pin-settings-saved", role: "status", "aria-live": "polite" }, t("settings.saved")) : null,
      state.settingsError ? import_react9.default.createElement(
        "div",
        { className: "pin-settings-error", role: "alert" },
        import_react9.default.createElement("span", null, t("settings.saveFailed") + " " + state.settingsError),
        import_react9.default.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadSettings() }, t("settings.retry"))
      ) : null
    ),
    import_react9.default.createElement(
      "div",
      { className: "pin-settings-card", role: "group", "aria-label": t("settings.siteHeading") },
      import_react9.default.createElement("h3", { className: "pin-settings-h3" }, t("settings.siteHeading")),
      import_react9.default.createElement("p", { className: "pin-hint" }, t("settings.siteDescription")),
      import_react9.default.createElement("p", { className: "pin-hint" }, t("settings.sitePromptNote")),
      state.sitesLoading ? import_react9.default.createElement("p", { className: "pin-hint", role: "status" }, t("settings.loading")) : null,
      state.sitesError ? import_react9.default.createElement(
        "div",
        { className: "pin-settings-error", role: "alert" },
        import_react9.default.createElement("span", null, t("settings.siteLoadFailed") + " " + state.sitesError),
        import_react9.default.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadSites() }, t("settings.retry"))
      ) : null,
      !state.sitesLoading && !state.sitesError && enabledSites.length === 0 ? import_react9.default.createElement("p", { className: "pin-hint" }, t("settings.siteEmpty")) : null,
      enabledSites.length > 0 ? import_react9.default.createElement(
        "ul",
        { className: "pin-site-list" },
        enabledSites.map((site) => import_react9.default.createElement(
          "li",
          { key: site.origin, className: "pin-site-row" },
          import_react9.default.createElement("span", { className: "pin-site-origin", title: site.origin }, site.origin),
          import_react9.default.createElement("span", { className: "pin-chip" }, t("settings.siteEnabled")),
          site.declaration ? import_react9.default.createElement("span", { className: "pin-hint" }, (site.declaration.label || site.declaration.id).slice(0, 80)) : null,
          import_react9.default.createElement("span", { className: "pin-editor-spacer" }),
          import_react9.default.createElement("button", {
            type: "button",
            className: "pin-btn pin-btn-danger",
            disabled: busySite !== null,
            "aria-label": t("settings.siteRevokeLabel", { origin: site.origin }),
            onClick: () => void revoke(site.origin)
          }, t("settings.siteRevoke"))
        ))
      ) : null
    ),
    import_react9.default.createElement(
      "div",
      { className: "pin-settings-card", role: "group", "aria-label": t("settings.healthUnknown") },
      health?.storage === "memory" ? import_react9.default.createElement("p", { className: "pin-settings-warn", role: "status" }, t("settings.storageDegraded")) : null,
      health?.error ? import_react9.default.createElement(
        "div",
        { className: "pin-settings-error", role: "alert" },
        import_react9.default.createElement("span", null, t("settings.healthFailed") + " " + health.error),
        import_react9.default.createElement("button", { type: "button", className: "pin-btn", onClick: () => void controller.loadHealth() }, t("settings.retry"))
      ) : null,
      import_react9.default.createElement(
        "p",
        { className: "pin-hint" },
        health?.storage === "durable" ? t("settings.healthOk") : health?.storage === "memory" ? t("settings.healthMemory") : health?.error ? "" : t("settings.healthUnknown"),
        health?.version ? " \xB7 " + t("settings.version", { version: health.version }) : ""
      )
    )
  );
}
function createSettingsSection(controller) {
  return function PinpointSettingsSlot(_props) {
    return import_react9.default.createElement(SettingsSection, { controller });
  };
}

// src/client/components/OfficeFallback.tsx
var import_react10 = __toESM(require("react"), 1);
function createOfficeFallback() {
  return function PinpointOfficeFallback(props) {
    const reported = import_react10.default.useRef(false);
    import_react10.default.useEffect(() => {
      if (reported.current) return;
      reported.current = true;
      try {
        if (typeof props.onNativeUnavailable === "function") props.onNativeUnavailable();
      } catch {
      }
    }, [props.onNativeUnavailable]);
    return null;
  };
}

// src/client/components/ReplySelectionAction.tsx
var import_react11 = __toESM(require("react"), 1);
var REPLY_INTERACTION_ID = "pinpoint-reply";
function ReplySelectionAction({ controller, props }) {
  const t = typeof props.t === "function" ? props.t : controller.t;
  const [inReply, setInReply] = import_react11.default.useState(() => isReplySelectionInAssistant());
  import_react11.default.useEffect(() => {
    const sync = () => setInReply(isReplySelectionInAssistant());
    document.addEventListener("selectionchange", sync);
    window.addEventListener("mouseup", sync, true);
    window.addEventListener("keyup", sync, true);
    sync();
    return () => {
      document.removeEventListener("selectionchange", sync);
      window.removeEventListener("mouseup", sync, true);
      window.removeEventListener("keyup", sync, true);
    };
  }, []);
  const readText = props.readText;
  const clearSelection = props.clearSelection;
  const dismiss = props.dismiss;
  if (!inReply) return null;
  const onClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const text = readText ? readText() : null;
    if (text === null || text === void 0) {
      dismiss?.();
      return;
    }
    const opened = controller.openReplySelectionFromCurrentSelection();
    clearSelection?.();
    dismiss?.();
    return opened;
  };
  return import_react11.default.createElement(
    "div",
    { className: "pin-reply-action-bar", "data-pinpoint-ui": "", "data-pinpoint-reply-action": "" },
    import_react11.default.createElement("button", {
      type: "button",
      className: "pin-reply-action-btn",
      "aria-label": t("reply.actionLabel"),
      title: t("reply.actionLabel"),
      onPointerDown: (event) => event.preventDefault(),
      onClick
    }, t("reply.action"))
  );
}
function createReplySelectionAction(controller) {
  return function ReplySelectionSlot(props) {
    return import_react11.default.createElement(ReplySelectionAction, { controller, props });
  };
}

// src/client/index.tsx
var inject = ["slots", "locale"];
var STYLE_ID = "dsh-pinpoint-styles";
function mountStyles() {
  if (typeof document === "undefined") return () => void 0;
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    el.setAttribute("data-pinpoint-ui", "");
    document.head.appendChild(el);
  }
  el.textContent = styles_default;
  return () => {
    try {
      el?.remove();
    } catch {
    }
  };
}
function readService(ctx, name) {
  try {
    const value = typeof ctx.get === "function" ? ctx.get(name) : ctx[name];
    return value ? value : void 0;
  } catch {
    return void 0;
  }
}
function apply(ctx) {
  ctx.effect(() => mountStyles(), "dsh-pinpoint: styles");
  ctx.effect(() => ctx.locale.register(NS, dictionaries), "dsh-pinpoint: dictionaries");
  const t = ctx.locale.bind(NS);
  const sidebarRight = readService(ctx, "sidebarRight");
  const controller = new PinpointController({
    ctx,
    t,
    ...sidebarRight ? { sidebarRight } : {}
  });
  ctx.effect(() => {
    controller.installDom();
    return () => controller.dispose();
  }, "dsh-pinpoint: controller");
  if (typeof ctx.inject === "function") {
    ctx.inject(["sidebarRight"], (scope) => {
      const sr = readService(scope, "sidebarRight");
      if (sr) controller.attachSidebarRight(sr);
    });
  }
  ctx.slots.inject("shell.overlay", () => ctx.slots.register(
    { name: "shell.overlay", id: "dsh-pinpoint.overlay", order: 40, locale: NS },
    createShellOverlay(controller)
  ));
  ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register(
    { name: "conversation.input.overlay", id: "dsh-pinpoint.attachments", order: 10, locale: NS },
    createAttachmentSlot(controller)
  ));
  ctx.slots.inject("settings.section", () => ctx.slots.register(
    { name: "settings.section", id: "dsh-pinpoint", label: () => t("settings.title"), order: 80, locale: NS },
    createSettingsSection(controller)
  ));
  ctx.slots.inject("settings.section.icon", () => ctx.slots.register(
    { name: "settings.section.icon", id: "dsh-pinpoint" },
    PinpointSettingsIcon
  ));
  ctx.slots.inject("sidebar.right.tab.document.office.native", () => ctx.slots.register(
    { name: "sidebar.right.tab.document.office.native", id: "dsh-pinpoint.office-fallback", priority: -1, locale: NS },
    createOfficeFallback()
  ));
  const registerConversation = (scope) => {
    const ui = readService(scope, "uiConversation");
    if (!ui) return;
    const disposers = [];
    try {
      if (ui.events && typeof ui.events.register === "function") {
        disposers.push(ui.events.register(createChatNodeDefinition()));
      }
    } catch (error) {
      console.error("[dsh-pinpoint] chat node definition registration failed", error instanceof Error ? error.message : "error");
    }
    try {
      disposers.push(scope.slots.inject("conversation.chat.node", () => scope.slots.register(
        { name: "conversation.chat.node", key: CHAT_NODE_KIND, locale: NS },
        createChatCard(controller)
      )));
    } catch (error) {
      console.error("[dsh-pinpoint] chat node slot registration failed", error instanceof Error ? error.message : "error");
    }
    try {
      if (ui.interactions && typeof ui.interactions.register === "function") {
        disposers.push(ui.interactions.register({
          id: REPLY_INTERACTION_ID,
          onInteraction(request) {
            if (request.trigger !== "selection") return;
            if (typeof request.readText === "function" && request.readText() === null) return;
            if (!isReplySelectionInAssistant()) return;
            if (typeof request.open === "function") request.open();
          }
        }));
      }
      disposers.push(scope.slots.inject("conversation.chat.text-interaction", () => scope.slots.register(
        { name: "conversation.chat.text-interaction", key: REPLY_INTERACTION_ID, locale: NS },
        createReplySelectionAction(controller)
      )));
      disposers.push(scope.slots.inject("conversation.chat.selection-actions", () => scope.slots.register(
        { name: "conversation.chat.selection-actions", id: "dsh-pinpoint.reply-action", order: 20, locale: NS },
        createReplySelectionAction(controller)
      )));
    } catch (error) {
      console.error("[dsh-pinpoint] reply text interaction registration failed", error instanceof Error ? error.message : "error");
    }
    if (typeof scope.effect === "function") {
      scope.effect(() => () => {
        for (const dispose of disposers.splice(0)) {
          try {
            dispose();
          } catch {
          }
        }
      }, "dsh-pinpoint: conversation registrations");
    }
  };
  if (typeof ctx.inject === "function") {
    ctx.inject(["uiConversation"], (scope) => {
      registerConversation(scope);
    });
  } else {
    registerConversation(ctx);
  }
  void SOURCE_KIND;
}
var index_default = { inject, apply };

    return module.exports;
  },
});
