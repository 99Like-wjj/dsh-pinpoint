import test from "node:test";
import assert from "node:assert/strict";
import { injectHtmlProbeBridge, buildHtmlBridgeScript, createBridgeToken, HTML_BRIDGE_ALLOWED_METHODS, HTML_BOOTSTRAP_WRITE_CALL } from "../src/client/artifacts/html-bridge.ts";
import { PROBE_GLOBAL } from "../src/client/browser/probe-source.ts";

const SAMPLE_BOOTSTRAP = '<!doctype html><meta charset="utf-8"><script>(()=>{ const html="<h1>demo</h1>"; ' + HTML_BOOTSTRAP_WRITE_CALL + ' })()</script>';

test("injects probe and postMessage RPC after DSH bootstrap document.close()", () => {
  const token = createBridgeToken();
  assert.match(token, /^[A-Za-z0-9_-]{16,128}$/);
  const injected = injectHtmlProbeBridge(SAMPLE_BOOTSTRAP, token);
  assert.ok(injected);
  assert.ok(injected!.includes(PROBE_GLOBAL));
  assert.ok(injected!.includes(token));
  assert.ok(injected!.includes("__dshPinpointBridge"));
  assert.ok(injected!.includes("HTML") || injected!.includes("getVersion"));
  assert.ok(injected!.indexOf(token) > injected!.indexOf(HTML_BOOTSTRAP_WRITE_CALL));
  const script = injected!.slice(injected!.indexOf("<script>") + 8, injected!.lastIndexOf("</script>"));
  assert.doesNotThrow(() => new Function(script));
  assert.equal((injected!.match(/<\/script>/g) ?? []).length, 1);
});

test("postMessage bridge restricts methods and rejects invalid inputs", () => {
  assert.ok(HTML_BRIDGE_ALLOWED_METHODS.includes("hitTest"));
  assert.ok(HTML_BRIDGE_ALLOWED_METHODS.includes("getSelection"));
  assert.ok(HTML_BRIDGE_ALLOWED_METHODS.includes("getVersion"));
  assert.ok(HTML_BRIDGE_ALLOWED_METHODS.includes("textRects"));
  assert.ok(!HTML_BRIDGE_ALLOWED_METHODS.includes("teardown"));
  assert.equal(buildHtmlBridgeScript("short"), null);
  assert.equal(buildHtmlBridgeScript("abc!defghijklmnopqrstuvwxyz"), null);
  assert.equal(injectHtmlProbeBridge("<html>no bootstrap</html>", createBridgeToken()), null);
  assert.equal(injectHtmlProbeBridge(SAMPLE_BOOTSTRAP, "bad token"), null);
});

test("the injected bridge only talks to parent and verifies token/protocol", () => {
  const token = createBridgeToken();
  const injected = injectHtmlProbeBridge(SAMPLE_BOOTSTRAP, token)!;
  assert.ok(injected.includes("ev.source!==window.parent"));
  assert.ok(injected.includes("d.token!==T"));
  assert.ok(injected.includes("A.indexOf(d.method)<0"));
  assert.ok(injected.includes("postMessage"));
});
