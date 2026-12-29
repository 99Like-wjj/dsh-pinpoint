import { PROBE_GLOBAL, PROBE_SOURCE } from "../browser/probe-source";

/** Protocol marker shared by the iframe bootstrap bridge and the host adapter. */
export const HTML_BRIDGE_FLAG = "__dshPinpointBridge";
/** DSH 0.4.0-rc.1 HTML bootstrap ends with this exact statement before its IIFE closes. */
export const HTML_BOOTSTRAP_WRITE_CALL = "document.open();document.write(html);document.close();";
export const HTML_BRIDGE_ALLOWED_METHODS: readonly string[] = [
  "getVersion", "getPageInfo", "hitTest", "hitTestMode", "describe", "elementsInRect",
  "scrollBy", "getSelection", "textRects", "selectTextBetweenPoints", "getComputedStyles", "reveal",
  "applyPreview", "undoPreview", "redoPreview", "resetPreview", "clearPreview", "getPreviewState",
  "setPickingActive", "installSiteBridge", "removeSiteBridge", "getSiteDeclaration", "getDocumentId",
];

/** Build the message bridge appended to the iframe bootstrap after document.close(). */
export function buildHtmlBridgeScript(token: string): string | null {
  if (!/^[A-Za-z0-9_-]{16,128}$/.test(token)) return null;
  if (PROBE_SOURCE.includes("</script")) return null;
  return [
    ";try{",
    PROBE_SOURCE + ";",
    "(function(){",
    "var T=" + JSON.stringify(token) + ";",
    "var A=" + JSON.stringify(HTML_BRIDGE_ALLOWED_METHODS) + ";",
    "window.addEventListener(\"message\",function(ev){",
    "var d=ev.data;",
    "if(!d||d.__dshPinpointBridge!==1||d.token!==T||ev.source!==window.parent)return;",
    "var id=d.id;",
    "try{",
    "if(A.indexOf(d.method)<0)throw new Error(\"unsupported-method\");",
    "var p=window[" + JSON.stringify(PROBE_GLOBAL) + "];",
    "if(!p||typeof p[d.method]!==\"function\")throw new Error(\"probe-missing\");",
    "var args=Array.isArray(d.args)?d.args:[];",
    "var value=p[d.method].apply(p,args);",
    "value=value===undefined?null:JSON.parse(JSON.stringify(value));",
    "window.parent.postMessage({__dshPinpointBridge:1,token:T,id:id,result:value},\"*\");",
    "}catch(e){window.parent.postMessage({__dshPinpointBridge:1,token:T,id:id,error:String(e&&e.message||e)},\"*\");}",
    "});",
    "})();",
    "}catch(e){}",
  ].join("\n");
}

/**
 * Inject the probe + postMessage RPC into DSH's opaque blob bootstrap without changing the
 * iframe sandbox or allowing page scripts to call host APIs directly. Returns null when the
 * bootstrap shape is not the audited one; callers then degrade to an explicit unsupported state.
 */
export function injectHtmlProbeBridge(html: string, token: string): string | null {
  if (typeof html !== "string" || !html.includes(HTML_BOOTSTRAP_WRITE_CALL)) return null;
  const bridge = buildHtmlBridgeScript(token);
  if (!bridge) return null;
  const index = html.indexOf(HTML_BOOTSTRAP_WRITE_CALL);
  return html.slice(0, index + HTML_BOOTSTRAP_WRITE_CALL.length) + "\n" + bridge + html.slice(index + HTML_BOOTSTRAP_WRITE_CALL.length);
}

export function createBridgeToken(): string {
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
