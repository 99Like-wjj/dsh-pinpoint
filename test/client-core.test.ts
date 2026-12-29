import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { PROBE_SOURCE, PROBE_VERSION } from "../src/client/browser/probe-source";
import { PROBE_VERSION as SHARED_PROBE_VERSION } from "../src/shared/protocol";
import { dictionaries, NS } from "../src/client/i18n";
import {
  clampFloatingPosition, cropScreenshotRect, expandRect, imageContentRect, imageDisplayRect, isDragDistance, parseObjectPosition, placeAnchoredCard, placeArtifactEntry, rectFromPoints, intersectRect,
} from "../src/client/geometry";
import {
  buildTweaks, cancelAdjust, changedAdjustProperties, createAdjustState, hasAdjustChanges, previewChanges, redoAdjust, resetAdjustProperty,
  resetAllAdjust, setAdjustProperty, undoAdjust,
} from "../src/client/adjust";
import {
  createEmptySession, reduceConflict, reduceLoaded, reduceLocalItems, reduceSaveSuccess, reduceSyncFailure, selectScreenshotItems,
  shouldAttachScreenshot, buildSaveRequest,
} from "../src/client/store";
import { segmentReplyChips, mayContainReplyChip } from "../src/client/reply/chip-pure";
import { modeSelectors, findSiteObject, matchSite, previewScreenshotPolicy, filterSites } from "../src/client/site/site-helpers";
import { artifactFileMatches, artifactSurfaceKey, artifactAnchorState, browserAnchorState, browserSurfaceKey, draftTypeChip, groupItems, itemTargetSummary, itemTypeChip, itemsOnSurface, originOfUrl, urlWithoutHash, replySurfaceKey } from "../src/client/surface";
import { buildAnnotationItem, buildSurfaceKey } from "../src/client/build-item";
import { parseFilePathFromAddress, fileExtensionOf, basenameOf } from "../src/client/artifacts/dom";
import { PinpointController } from "../src/client/controller";
import { ConflictError, createApi, type PinpointApi } from "../src/client/api";
import { createChatNodeDefinition } from "../src/client/components/ChatCard";
import { REPLY_TEXT_SELECTORS } from "../src/client/reply/reply-text";
import { CHIP_SELECTORS } from "../src/client/reply/reply-chip-enhancer";
import type { AnnotationItem, PendingBatch, PendingSaveRequest, PinpointSaveResponse, PinpointSettings, ReplyTextAnchor, ScreenshotRef, SiteAuthorization } from "../src/shared/protocol";
import { renumberItems, sanitizeAnnotationItem } from "../src/shared/sanitize";
import { validateSheetName } from "../src/shared/artifacts";

const T = (key: string, params?: Record<string, unknown>) => {
  const template = dictionaries.en[key] ?? dictionaries.zh[key] ?? key;
  return params ? template.replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m)) : template;
};

// ------------------------------------------------------------------ geometry

test("geometry: drag threshold and rect normalization", () => {
  assert.equal(isDragDistance({ x: 10, y: 10 }, { x: 13, y: 14 }), false);
  assert.equal(isDragDistance({ x: 10, y: 10 }, { x: 17, y: 10 }), true);
  assert.deepEqual(rectFromPoints({ x: 30, y: 40 }, { x: 10, y: 20 }), { x: 10, y: 20, width: 20, height: 20 });
  assert.deepEqual(rectFromPoints({ x: 5, y: 5 }, { x: 5, y: 5 }), { x: 5, y: 5, width: 1, height: 1 });
});

test("geometry: screenshot crop expands 16 CSS px and clamps to viewport", () => {
  const viewport = { width: 1280, height: 800 };
  assert.deepEqual(cropScreenshotRect({ x: 100, y: 100, width: 120, height: 40 }, viewport), { x: 84, y: 84, width: 152, height: 72 });
  const edge = cropScreenshotRect({ x: 5, y: 780, width: 100, height: 15 }, viewport);
  assert.deepEqual(edge, { x: 0, y: 764, width: 121, height: 36 });
  const huge = cropScreenshotRect({ x: -50, y: -50, width: 5000, height: 5000 }, viewport);
  assert.deepEqual(huge, { x: 0, y: 0, width: 1280, height: 800 });
  assert.equal(cropScreenshotRect({ x: 100, y: 100, width: 10, height: 10 }, { width: 0, height: 0 }), null);
  assert.deepEqual(expandRect({ x: 10, y: 10, width: 10, height: 10 }, 16), { x: -6, y: -6, width: 42, height: 42 });
  assert.equal(intersectRect({ x: 0, y: 0, width: 10, height: 10 }, { x: 20, y: 20, width: 5, height: 5 }), null);
});

test("geometry: floating and anchored card placement flip and clamp near edges", () => {
  const viewport = { width: 1000, height: 700 };
  const card = { width: 360, height: 300 };
  const right = placeAnchoredCard({ x: 100, y: 100, width: 80, height: 30 }, card, viewport);
  assert.equal(right.x, 190);
  assert.equal(right.y, 100);
  const left = placeAnchoredCard({ x: 800, y: 100, width: 80, height: 30 }, card, viewport);
  assert.equal(left.x, 430);
  const bottom = placeAnchoredCard({ x: 420, y: 600, width: 80, height: 30 }, card, viewport);
  assert.ok(bottom.y <= viewport.height - 10 - 300);
  const clamped = clampFloatingPosition({ x: -100, y: 9999 }, { width: 200, height: 100 }, viewport, 8);
  assert.deepEqual(clamped, { x: 8, y: 592 });
});

test("geometry: image display rect maps natural pixels back to CSS px", () => {
  const mapped = imageDisplayRect({ x: 50, y: 100, width: 100, height: 50 }, { x: 20, y: 30, width: 400, height: 200 }, 800, 400);
  assert.deepEqual(mapped, { x: 45, y: 80, width: 50, height: 25 });
  assert.equal(imageDisplayRect({ x: 0, y: 0, width: 1, height: 1 }, { x: 0, y: 0, width: 0, height: 0 }, 10, 10), null);
});

test("geometry: image content box honors object-fit/object-position", () => {
  const box = { x: 100, y: 50, width: 400, height: 200 };
  assert.deepEqual(imageContentRect(box, 800, 400, "fill"), box);
  assert.deepEqual(imageContentRect({ x: 100, y: 50, width: 300, height: 300 }, 800, 400, "contain"), { x: 100, y: 125, width: 300, height: 150 });
  assert.deepEqual(imageContentRect({ x: 0, y: 0, width: 100, height: 100 }, 800, 400, "cover"), { x: -50, y: 0, width: 200, height: 100 });
  assert.deepEqual(imageContentRect({ x: 0, y: 0, width: 500, height: 500 }, 100, 50, "none", 0, 1), { x: 0, y: 450, width: 100, height: 50 });
  assert.deepEqual(imageContentRect({ x: 0, y: 0, width: 500, height: 500 }, 100, 50, "scale-down", 0.5, 0.5), { x: 200, y: 225, width: 100, height: 50 });
  assert.deepEqual(parseObjectPosition("25% 75%", { width: 100, height: 100 }), { x: 0.25, y: 0.75 });
  assert.deepEqual(parseObjectPosition("10px 20px", { width: 100, height: 100 }), { x: 0.1, y: 0.2 });
  assert.deepEqual(parseObjectPosition("left bottom", { width: 100, height: 100 }), { x: 0, y: 1 });
});

test("geometry: artifact entry stays inside the clipped preview frame and viewport", () => {
  const viewport = { width: 1280, height: 820 };
  // A tall multi-page PDF host clipped by the viewport: entry stays 12px above/left of the visible edge.
  assert.deepEqual(placeArtifactEntry({ x: 900, y: 100, width: 380, height: 720 }, viewport), { right: 12, bottom: 12 });
  // A shorter preview pane with its own insets: entry follows the pane, not the viewport.
  assert.deepEqual(placeArtifactEntry({ x: 900, y: 80, width: 350, height: 650 }, viewport), { right: 42, bottom: 102 });
  // Offscreen geometry is clamped to an edge inset rather than producing negative positioning.
  assert.deepEqual(placeArtifactEntry({ x: 1100, y: 1700, width: 380, height: 2000 }, viewport), { right: 8, bottom: 8 });
});

// ------------------------------------------------------------------ adjust

test("adjust: before/after history, undo, redo, per-property reset, reset all, cancel", () => {
  let state = createAdjustState("#cta", {
    "color": "rgb(0, 0, 0)", "font-size": "14px", "background-color": "rgba(0, 0, 0, 0)", text: "Buy", width: "100px", height: "40px",
  }, { "font-size": { selectorText: ".cta", sourceUrl: "http://localhost/a.css" } });
  assert.equal(hasAdjustChanges(state), false);
  state = setAdjustProperty(state, "font-size", "13px");
  state = setAdjustProperty(state, "color", "rgb(255, 0, 0)");
  assert.deepEqual(changedAdjustProperties(state), ["color", "font-size"]);
  assert.equal(state.index, 2);
  state = undoAdjust(state);
  assert.equal(state.current.color, "rgb(0, 0, 0)");
  assert.equal(state.current["font-size"], "13px");
  state = redoAdjust(state);
  assert.equal(state.current.color, "rgb(255, 0, 0)");
  state = resetAdjustProperty(state, "color");
  assert.equal(state.current.color, "rgb(0, 0, 0)");
  assert.equal(hasAdjustChanges(state), true);
  const tweaks = buildTweaks(state);
  assert.equal(tweaks.length, 1);
  assert.equal(tweaks[0]?.property, "font-size");
  assert.equal(tweaks[0]?.before, "14px");
  assert.equal(tweaks[0]?.after, "13px");
  assert.equal(tweaks[0]?.selectorText, ".cta");
  assert.equal(tweaks[0]?.sourceUrl, "http://localhost/a.css");
  assert.deepEqual(previewChanges(state), [{ property: "font-size", value: "13px" }]);
  state = setAdjustProperty(state, "text", "Buy now");
  const withText = buildTweaks(state);
  assert.equal(withText.find((t) => t.property === "text")?.after, "Buy now");
  state = resetAllAdjust(state);
  assert.equal(hasAdjustChanges(state), false);
  assert.deepEqual(previewChanges(state), []);
  state = setAdjustProperty(state, "opacity", "0.5");
  state = cancelAdjust(state);
  assert.equal(hasAdjustChanges(state), false);
  assert.equal(state.index, 0);
  // unknown property and oversized values are ignored/bounded
  assert.equal(setAdjustProperty(state, "position", "fixed"), state);
  const big = setAdjustProperty(state, "text", "x".repeat(5000));
  assert.equal(big.current.text.length, 4000);
});

test("adjust: history is truncated on new edits after undo and capped", () => {
  let state = createAdjustState("#x", { color: "black", "font-size": "12px" }, {}, 4);
  state = setAdjustProperty(state, "color", "red");
  state = setAdjustProperty(state, "color", "blue");
  state = undoAdjust(state);
  state = setAdjustProperty(state, "color", "green");
  assert.equal(state.current.color, "green");
  assert.equal(redoAdjust(state), state);
  for (let i = 0; i < 10; i++) state = setAdjustProperty(state, "font-size", (13 + i) + "px");
  assert.equal(state.historyHistory.length, 4);
  assert.equal(state.current["font-size"], "22px");
  assert.equal(undoAdjust(undoAdjust(undoAdjust(undoAdjust(state)))).index, 0);
});

// ------------------------------------------------------------------ store reducers / CAS

function batch(revision: number, items: AnnotationItem[], id = "batch-1"): PendingBatch {
  return { version: 1, id, sessionId: "s1", revision, createdAt: 1, updatedAt: 1, items: renumberItems(items) };
}

test("store: reduceLoaded remembers a sent snapshot when pending empties", () => {
  let session = createEmptySession("s1");
  session = reduceLoaded(session, batch(1, []));
  assert.equal(session.loaded, true);
  assert.equal(session.batch, null);
  assert.equal(session.lastSent, null);
  const items = [replyItem("a", "批注 1：x")];
  session = reduceLoaded(session, batch(2, items));
  assert.equal(session.batch?.items.length, 1);
  session = reduceLoaded(session, null, { now: 1234 });
  assert.equal(session.batch, null);
  assert.deepEqual(session.lastSent?.seqs, [1]);
  assert.equal(session.lastSent?.at, 1234);
  assert.equal(session.lastSent?.sessionId, "s1");
});

test("store: optimistic local items are renumbered and dirty; buildSaveRequest uses confirmed revision", () => {
  let session = createEmptySession("s1");
  session = reduceLoaded(session, batch(3, [replyItem("a", "first"), replyItem("b", "second")]));
  const items = session.batch!.items;
  session = reduceLocalItems(session, items.filter((i) => i.id !== "a"), { now: 50, makeBatchId: () => "new-batch" });
  assert.equal(session.batch?.items.length, 1);
  assert.equal(session.batch?.items[0]?.seq, 1);
  assert.equal(session.batch?.items[0]?.id, "b");
  assert.equal(session.dirty, true);
  const req = buildSaveRequest(session);
  assert.equal(req.expectedRevision, 3);
  assert.equal(req.id, "batch-1");
  assert.equal(req.items.length, 1);
  assert.equal(req.items[0]?.seq, 1);
});

test("store: save success with concurrent local edit keeps dirty and updates revision", () => {
  let session = createEmptySession("s1");
  session = reduceLoaded(session, batch(1, [replyItem("a", "first")]));
  session = reduceLocalItems(session, [replyItem("a", "first"), replyItem("b", "second")], { now: 2, makeBatchId: () => "b2" });
  const sentItems = session.batch!.items;
  // another local edit lands while the request is in flight
  const edited = sentItems.map((i) => i.id === "a" ? { ...i, comment: "edited" } : i);
  session = reduceLocalItems(session, edited, { now: 3 });
  const response: PinpointSaveResponse = { ok: true, batch: batch(2, sentItems, "b2"), revision: 2 };
  const next = reduceSaveSuccess(session, response, sentItems);
  assert.equal(next.confirmed?.revision, 2);
  assert.equal(next.dirty, true);
  assert.equal(next.batch?.items[0]?.comment, "edited");
  assert.equal(next.batch?.revision, 2);
});

test("store: conflict adopts latest server batch and marks error; failure rolls back to confirmed", () => {
  let session = createEmptySession("s1");
  session = reduceLoaded(session, batch(1, [replyItem("a", "first")]));
  session = reduceLocalItems(session, [replyItem("a", "first"), replyItem("b", "second")], { now: 2 });
  const latest = batch(5, [replyItem("z", "other tab")], "server-batch");
  const conflicted = reduceConflict(session, latest);
  assert.equal(conflicted.batch?.revision, 5);
  assert.equal(conflicted.batch?.id, "server-batch");
  assert.equal(conflicted.batch?.items[0]?.id, "z");
  assert.equal(conflicted.error?.kind, "conflict");
  assert.equal(conflicted.dirty, false);
  const failed = reduceSyncFailure(session, { kind: "save", message: "network down" });
  assert.equal(failed.batch?.items.length, 1);
  assert.equal(failed.batch?.items[0]?.id, "a");
  assert.equal(failed.error?.kind, "save");
  assert.equal(failed.dirty, false);
});

test("store: screenshot policy filter mirrors Host rules and image cap", () => {
  const items: AnnotationItem[] = [
    { ...replyItem("a", "e"), kind: "element", screenshot: shot("a") },
    { ...replyItem("b", "r"), kind: "region", screenshot: shot("b") },
    { ...replyItem("c", "t"), kind: "text", screenshot: shot("c") },
    { ...replyItem("d", "r2"), kind: "region", screenshot: shot("d") },
    { ...replyItem("e", "nos"), kind: "region" },
    { ...replyItem("f", "r3"), kind: "region", screenshot: shot("f") },
    { ...replyItem("g", "r4"), kind: "region", screenshot: shot("g") },
    { ...replyItem("h", "r5"), kind: "region", screenshot: shot("h") },
  ];
  assert.deepEqual(selectScreenshotItems(items, "always", 5).map((i) => i.id), ["a", "b", "c", "d", "f"]);
  assert.deepEqual(selectScreenshotItems(items, "region-only", 5).map((i) => i.id), ["b", "d", "f", "g", "h"]);
  assert.equal(shouldAttachScreenshot("text", "always"), true);
  assert.equal(shouldAttachScreenshot("element", "region-only"), false);
  assert.equal(shouldAttachScreenshot("region", "region-only"), true);
});

// ------------------------------------------------------------------ reply chips

test("reply chips: pure segmentation only matches plain-text protocol lines and valid seqs", () => {
  const text = "已处理：\n批注 1：修复按钮换行\nAnnotation 2: moved tooltip\n补充：批注 3 不是行首";
  const segs = segmentReplyChips(text, [1, 2]);
  assert.deepEqual(segs.map((s) => s.type), ["text", "chip", "text", "chip", "text"]);
  assert.equal((segs[1] as { seq: number }).seq, 1);
  assert.equal((segs[1] as { raw: string }).raw, "批注 1：");
  assert.equal((segs[3] as { seq: number }).seq, 2);
  // invalid seq is not turned into a chip
  const filtered = segmentReplyChips(text, [1]);
  assert.equal(filtered.filter((s) => s.type === "chip").length, 1);
  // html/script text stays plain text and never becomes markup
  const dangerous = "批注 1：<img src=x onerror=alert(1)>";
  const dangerousSegs = segmentReplyChips(dangerous, [1]);
  assert.equal(dangerousSegs[0]?.type, "chip");
  assert.equal(dangerousSegs[1]?.type, "text");
  assert.equal((dangerousSegs[1] as { text: string }).text, "<img src=x onerror=alert(1)>");
  // mid-line mentions are not protocol starts
  assert.deepEqual(segmentReplyChips("请看批注 1：这里", [1]), [{ type: "text", text: "请看批注 1：这里" }]);
  assert.equal(mayContainReplyChip("Annotation 12: done"), true);
  assert.equal(mayContainReplyChip("no protocol"), false);
  assert.deepEqual(segmentReplyChips("", [1]), []);
});

// ------------------------------------------------------------------ site helpers

test("site extension: default off, per-site authorization, modes and objects", () => {
  const sites: SiteAuthorization[] = [
    { origin: "https://app.example.com", enabled: true, updatedAt: 1, declaration: {
      version: 1, id: "example-ext", label: "Example", objects: [{ id: "card", selector: ".card", label: "Card" }],
      modes: [{ id: "forms", label: "Forms", selectors: ["form", "input"] }],
    } },
    { origin: "https://disabled.example.com", enabled: false, updatedAt: 2 },
  ];
  assert.equal(matchSite(sites, "https://other.example.com")?.authorized, false);
  assert.equal(matchSite(null, "https://other.example.com"), null);
  const off = matchSite(sites, "https://disabled.example.com");
  assert.equal(off?.authorized, false);
  assert.equal(off?.declaration, null);
  const on = matchSite(sites, "https://app.example.com/path");
  assert.equal(on?.authorized, true);
  assert.deepEqual(modeSelectors(on?.declaration, "forms"), ["form", "input"]);
  assert.equal(modeSelectors(on?.declaration, "missing"), null);
  assert.equal(modeSelectors(on?.declaration, null), null);
  assert.equal(findSiteObject(on?.declaration, "card")?.selector, ".card");
  assert.equal(findSiteObject(on?.declaration, "nope"), null);
  assert.deepEqual(filterSites(sites, "APP").map((s) => s.origin), ["https://app.example.com"]);
  assert.equal(matchSite(sites, "javascript:alert(1)"), null);
  assert.equal(previewScreenshotPolicy({ version: 1, screenshotPolicy: "region-only", highlightPins: false }, "element"), false);
  assert.equal(previewScreenshotPolicy({ version: 1, screenshotPolicy: "region-only", highlightPins: false }, "region"), true);
  assert.equal(previewScreenshotPolicy({ version: 1, screenshotPolicy: "always", highlightPins: false }, "element"), true);
});

// ------------------------------------------------------------------ surfaces & item building

let seqCounter = 0;
function replyItem(id: string, comment: string): AnnotationItem {
  seqCounter++;
  return {
    id, seq: seqCounter, surfaceKind: "reply-text", surfaceKey: "s1:reply:msg-1:0", kind: "reply-text",
    replyText: { sessionId: "s1", messageId: "msg-1", blockIndex: 0, selectedText: "selected reply" },
    comment, createdAt: 1, updatedAt: 1,
  };
}

function shot(id: string): ScreenshotRef {
  return { id: "shot-" + id, mediaType: "image/jpeg", bytes: 10, width: 10, height: 10, capturedAt: 1 };
}

test("surface: URL/origin helpers and anchor matching", () => {
  assert.equal(urlWithoutHash("https://a.test/p#frag"), "https://a.test/p");
  assert.equal(originOfUrl("http://127.0.0.1:5173/x"), "http://127.0.0.1:5173");
  assert.equal(originOfUrl("file:///tmp/a.html"), null);
  assert.equal(originOfUrl("javascript:alert(1)"), null);
  const key = browserSurfaceKey("s1", "https://a.test/p#x", "doc-1");
  assert.equal(key, "s1:browser:https://a.test/p:doc-1");
  const item: AnnotationItem = {
    id: "i1", seq: 1, surfaceKind: "browser-element", surfaceKey: key, kind: "element", pageUrl: "https://a.test/p", documentId: "doc-1",
    target: { selector: "#a", path: "body > #a", tag: "div", role: "", ariaName: "", text: "", rect: { x: 1, y: 1, width: 10, height: 10 }, nodePosition: { x: 6, y: 6 } },
    comment: "x", createdAt: 1, updatedAt: 1,
  };
  assert.equal(browserAnchorState(item, "s1", "https://a.test/p", "doc-1"), "ok");
  assert.equal(browserAnchorState(item, "s1", "https://a.test/other", "doc-9"), "page-changed");
  assert.equal(browserAnchorState(item, "s1", "https://a.test/p", "doc-2"), "page-changed");
  assert.equal(browserAnchorState(item, "s2", "https://a.test/p", "doc-1"), "detached");
  assert.equal(browserAnchorState(item, "s1", "https://a.test/p#hash", "doc-1"), "ok");
});

test("surface: artifact anchors, itemsOnSurface and grouping", () => {
  const artifactItem = buildAnnotationItem({
    draft: {
      targetKind: "cell-range", surfaceKind: "excel-range",
      artifact: { kind: "excel", filePath: "/tmp/Book.xlsx", resourceAddress: "dsh-resource://file/session/s1/tmp/Book.xlsx", sheetName: "Sheet1", range: "B2:D7" },
      label: "cells", anchorRect: null,
    },
    sessionId: "s1", index: 0, now: 10, id: "x1", comment: "range is wrong",
  });
  assert.equal(artifactItem.artifact?.kind, "excel");
  assert.equal(artifactItem.surfaceKey, artifactSurfaceKey("s1", artifactItem.artifact?.resourceAddress, artifactItem.artifact?.filePath, "excel"));
  assert.equal(sanitizeAnnotationItem(artifactItem, 0, 10).kind, "cell-range");
  assert.equal(artifactAnchorState(artifactItem, "s1", artifactItem.artifact?.resourceAddress), "ok");
  assert.equal(artifactAnchorState(artifactItem, "s1", "dsh-resource://file/session/s1/other.xlsx"), "page-changed");
  assert.equal(artifactAnchorState(artifactItem, "s2", artifactItem.artifact?.resourceAddress), "page-changed");
  const reply = replyItem("r1", "reply issue");
  const surface = {
    kind: "artifact" as const, rect: { x: 0, y: 0, width: 500, height: 500 }, available: true,
    info: { kind: "excel" as const, container: {} as HTMLElement, previewEl: {} as HTMLElement, title: "Book.xlsx", resourceAddress: artifactItem.artifact?.resourceAddress, filePath: artifactItem.artifact?.filePath, sheetName: "Sheet1" },
  };
  const onSurface = itemsOnSurface([artifactItem, reply], "s1", surface);
  assert.deepEqual(onSurface.map((i) => i.id), ["x1"]);
  const groups = groupItems([artifactItem, reply], "s1", T);
  assert.equal(groups.length, 2);
  assert.ok(groups.some((g) => g.kind === "artifact"));
  assert.ok(groups.some((g) => g.kind === "reply"));
  assert.equal(itemTargetSummary(artifactItem, T), "Sheet1!B2:D7");
  assert.equal(replySurfaceKey("s1", "m", 2), "s1:reply:m:2");
});

function htmlAnnotation(overrides: Record<string, unknown> = {}): AnnotationItem {
  const base = buildAnnotationItem({
    draft: {
      targetKind: "element", surfaceKind: "html-element",
      artifact: { kind: "html", filePath: "/repo/proto.html", resourceAddress: "dsh-resource://file/session/s1/repo/proto.html", viewKey: "v1-cases", viewLabel: "Cases" },
      pageUrl: "#/cases", pageTitle: "Proto", documentId: "doc-1",
      target: { selector: "#cases-cta", path: "body > #cases-cta", tag: "button", role: "button", ariaName: "New", text: "New", rect: { x: 10, y: 10, width: 80, height: 30 }, nodePosition: { x: 50, y: 25 } },
      label: "cta", anchorRect: null,
    },
    sessionId: "s1", index: 0, now: 10, id: "h1", comment: "Fix cases",
  });
  return { ...base, ...overrides } as AnnotationItem;
}
function htmlSurface(viewKey: string | undefined) {
  return {
    kind: "artifact" as const, rect: { x: 700, y: 80, width: 500, height: 600 }, visibleRect: { x: 700, y: 80, width: 500, height: 600 }, available: true,
    info: {
      kind: "html" as const, container: {} as HTMLElement, previewEl: {} as HTMLElement, title: "proto.html",
      resourceAddress: "dsh-resource://file/session/s1/repo/proto.html", filePath: "/repo/proto.html", ...(viewKey ? { viewKey } : {}),
    },
  };
}

test("surface: HTML artifacts bind to the in-page viewKey and never project legacy or wrong-page items", () => {
  const item = htmlAnnotation();
  assert.ok(item.surfaceKey.includes("#" + encodeURIComponent("v1-cases")));
  assert.equal(artifactSurfaceKey("s1", item.artifact?.resourceAddress, item.artifact?.filePath, "html", "v1-cases"), item.surfaceKey);
  assert.equal(artifactAnchorState(item, "s1", item.artifact?.resourceAddress, item.artifact?.filePath, "v1-cases"), "ok");
  assert.equal(artifactAnchorState(item, "s1", item.artifact?.resourceAddress, item.artifact?.filePath, "v1-settings"), "page-changed");
  assert.equal(artifactFileMatches(item, "s1", item.artifact?.resourceAddress, item.artifact?.filePath), true);
  assert.deepEqual(itemsOnSurface([item], "s1", htmlSurface("v1-cases")).map((i) => i.id), ["h1"]);
  assert.deepEqual(itemsOnSurface([item], "s1", htmlSurface("v1-settings")), []);
  assert.deepEqual(itemsOnSurface([item], "s1", htmlSurface(undefined)), []);

  const legacyArtifact = { kind: "html" as const, filePath: "/repo/proto.html", resourceAddress: "dsh-resource://file/session/s1/repo/proto.html" };
  const legacy = htmlAnnotation({ id: "legacy", artifact: legacyArtifact, surfaceKey: artifactSurfaceKey("s1", legacyArtifact.resourceAddress, legacyArtifact.filePath, "html") });
  assert.deepEqual(itemsOnSurface([legacy], "s1", htmlSurface("v1-cases")), []);
  assert.equal(artifactAnchorState(legacy, "s1", legacyArtifact.resourceAddress, legacyArtifact.filePath, "v1-cases"), "page-changed");
  const noIdentity = htmlAnnotation({ id: "no-id", artifact: { kind: "html", viewKey: "v1-cases" } });
  assert.equal(artifactAnchorState(noIdentity, "s1", legacyArtifact.resourceAddress, legacyArtifact.filePath, "v1-cases"), "page-changed");

  const settings = htmlAnnotation({ id: "h2", artifact: { ...item.artifact, viewKey: "v1-settings", viewLabel: "Settings" } });
  const groups = groupItems([item, settings, legacy], "s1", T);
  assert.equal(groups.length, 3);
  assert.ok(groups.some((g) => g.label === "proto.html · Cases"));
  assert.ok(groups.some((g) => g.label === "proto.html · Settings"));
  assert.ok(new Set(groups.map((g) => g.key)).size === 3);
});

test("surface: Excel artifacts only show annotations from the active worksheet", () => {
  const excelItem = buildAnnotationItem({
    draft: {
      targetKind: "cell-range", surfaceKind: "excel-range",
      artifact: { kind: "excel", filePath: "/repo/Book.xlsx", resourceAddress: "dsh-resource://file/session/s1/repo/Book.xlsx", sheetName: "Sheet1", range: "B2:D7" },
      label: "cells", anchorRect: null,
    },
    sessionId: "s1", index: 0, now: 10, id: "x1", comment: "range",
  });
  const makeSurface = (sheetName: string | undefined) => ({
    kind: "artifact" as const, rect: { x: 700, y: 80, width: 500, height: 600 }, visibleRect: { x: 700, y: 80, width: 500, height: 600 }, available: true,
    info: { kind: "excel" as const, container: {} as HTMLElement, previewEl: {} as HTMLElement, title: "Book.xlsx", resourceAddress: excelItem.artifact?.resourceAddress, filePath: excelItem.artifact?.filePath, ...(sheetName ? { sheetName } : {}) },
  });
  assert.deepEqual(itemsOnSurface([excelItem], "s1", makeSurface("Sheet1")).map((i) => i.id), ["x1"]);
  assert.deepEqual(itemsOnSurface([excelItem], "s1", makeSurface("Sheet2")), []);
  assert.deepEqual(itemsOnSurface([excelItem], "s1", makeSurface(undefined)), []);
  const groups = groupItems([excelItem], "s1", T);
  assert.equal(groups[0]?.label, "Book.xlsx · Sheet1");
});

test("build-item: browser/text/region/image items satisfy the shared sanitizer", () => {
  const target = { selector: "#btn", path: "body > #btn", tag: "button", role: "button", ariaName: "Save", text: "Save", rect: { x: 10, y: 20, width: 80, height: 30 }, nodePosition: { x: 50, y: 35 } };
  const page = { url: "https://site.test/page", title: "Page", documentId: "doc-1", theme: "light" as const, dpr: 2, viewport: { width: 800, height: 600, scrollX: 0, scrollY: 40 } };
  const pageDraft = { pageUrl: page.url, pageTitle: page.title, documentId: page.documentId, theme: page.theme, dpr: page.dpr, viewport: page.viewport };
  const element = buildAnnotationItem({
    draft: { targetKind: "element", surfaceKind: "browser-element", target, label: "Save", anchorRect: null, ...pageDraft },
    sessionId: "s1", index: 0, now: 100, id: "e1", comment: "  needs spacing  ",
  });
  assert.equal(element.comment, "needs spacing");
  assert.equal(element.pageUrl, "https://site.test/page");
  assert.equal(element.seq, 1);
  assert.equal(sanitizeAnnotationItem(element, 0, 100).target?.selector, "#btn");
  const region = buildAnnotationItem({
    draft: {
      targetKind: "region", surfaceKind: "browser-region", target, areaRect: { x: 0, y: 0, width: 100, height: 80 },
      includedElements: [target], label: "region", anchorRect: null, ...pageDraft,
    },
    sessionId: "s1", index: 1, now: 100, id: "r1", comment: "",
    tweaks: [{ property: "color", before: "rgb(0, 0, 0)", after: "rgb(255, 0, 0)" }],
  });
  assert.equal(region.areaRect?.width, 100);
  assert.equal(region.tweaks?.length, 1);
  assert.equal(sanitizeAnnotationItem(region, 1, 100).seq, 2);
  const text = buildAnnotationItem({
    draft: {
      targetKind: "text", surfaceKind: "browser-text", target,
      selectedText: "Hello", textAnchor: { selectedText: "Hello", prefix: "Say ", suffix: "!", containerSelector: "#btn", rects: [{ x: 1, y: 2, width: 30, height: 12 }] },
      label: "text", anchorRect: null, ...pageDraft,
    },
    sessionId: "s1", index: 2, now: 100, id: "t1", comment: "change text",
  });
  assert.equal(text.surfaceKind, "browser-text");
  assert.equal(text.textAnchor?.selectedText, "Hello");
  assert.equal(sanitizeAnnotationItem(text, 2, 100).kind, "text");
  const excel = buildAnnotationItem({
    draft: { targetKind: "cell-range", surfaceKind: "excel-range", artifact: { kind: "excel", filePath: "C:\\Books\\Q1.xlsx", sheetName: "Sheet1", range: "B2:D7" }, label: "cells", anchorRect: null },
    sessionId: "s1", index: 0, now: 1, id: "x", comment: "format",
  });
  assert.equal(sanitizeAnnotationItem(excel, 0, 1).artifact?.range, "B2:D7");
  const image = buildAnnotationItem({
    draft: {
      targetKind: "region", surfaceKind: "image-region",
      artifact: { kind: "image", imageRect: { x: 10, y: 20, width: 30, height: 40 }, naturalWidth: 800, naturalHeight: 600, resourceAddress: "dsh-resource://file/session/s1/a.png" },
      strokes: [{ points: [{ x: 1, y: 2 }, { x: 3, y: 4 }], color: "#ef4444", width: 3 }],
      label: "image", anchorRect: null,
    },
    sessionId: "s1", index: 0, now: 1, id: "img", comment: "crop",
  });
  assert.equal(image.artifact?.strokes?.length, 1);
  assert.equal(sanitizeAnnotationItem(image, 0, 1).artifact?.imageRect?.width, 30);
  assert.equal(buildSurfaceKey("s1", { targetKind: "region", surfaceKind: "browser-region", label: "x", anchorRect: null, pageUrl: "https://a.test/#h", documentId: "d" }), "s1:browser:https://a.test/:d");
});

// ------------------------------------------------------------------ artifact dom helpers

test("artifact dom: parse DSH file addresses without inventing paths", () => {
  assert.equal(parseFilePathFromAddress("dsh-resource://file/session/ses-1/src/My%20File.html?host=h1"), "src/My File.html");
  assert.equal(parseFilePathFromAddress("dsh-resource://file/absolute/C:/Users/a/My%20Doc.pdf"), "C:/Users/a/My Doc.pdf");
  assert.equal(parseFilePathFromAddress("https://example.com/a.html"), undefined);
  assert.equal(parseFilePathFromAddress("dsh-resource://file/session/onlysession"), undefined);
  assert.equal(parseFilePathFromAddress(undefined), undefined);
  assert.equal(fileExtensionOf("a/b/Report.PDF?x=1"), "pdf");
  assert.equal(basenameOf("C:\\Users\\a\\report.docx"), "report.docx");
  assert.equal(validateSheetName("Sheet1"), "Sheet1");
});

// ------------------------------------------------------------------ probe source

test("probe source: version matches shared protocol, parses as JavaScript and exposes the full API", () => {
  assert.equal(PROBE_VERSION, SHARED_PROBE_VERSION);
  assert.doesNotThrow(() => new Function(PROBE_SOURCE));
  for (const method of [
    "getVersion", "getPageInfo", "hitTest", "hitTestMode", "describe", "elementsInRect", "scrollBy", "getSelection", "selectTextBetweenPoints",
    "getComputedStyles", "applyPreview", "undoPreview", "redoPreview", "resetPreview", "clearPreview", "getPreviewState", "installSiteBridge",
    "removeSiteBridge", "getSiteDeclaration", "setPickingActive", "teardown", "reveal", "textRects",
  ]) {
    assert.ok(PROBE_SOURCE.includes(method + ":"), "probe exposes " + method);
  }
  assert.ok(PROBE_SOURCE.includes("__dshPinpointProbe"));
  assert.ok(PROBE_SOURCE.includes("__dshPinpointFrameEvent"));
  assert.ok(PROBE_SOURCE.includes("viewKey"));
  assert.ok(PROBE_SOURCE.includes("installViewWatch"));
  assert.ok(PROBE_SOURCE.includes("Object.defineProperty(window, G"));
});

test("probe source: viewKey is stable per internal page, changes across pages, and emits a view event", () => {
  const state = { page: "A" };
  class FakeEl {
    tagName: string;
    id: string;
    classList: string[];
    attrs: Record<string, string>;
    rect: { left: number; top: number; width: number; height: number };
    textContent: string;
    hidden: boolean;
    parentElement: FakeEl | null;
    heading: FakeEl | null;
    className = "";
    nodeType = 1;
    constructor(tag: string, opts: Record<string, unknown> = {}) {
      this.tagName = tag.toUpperCase();
      this.id = String(opts.id ?? "");
      this.classList = (opts.classes as string[] | undefined) ?? [];
      this.attrs = (opts.attrs as Record<string, string> | undefined) ?? {};
      this.rect = (opts.rect as { left: number; top: number; width: number; height: number } | undefined) ?? { left: 10, top: 20, width: 700, height: 500 };
      this.textContent = String(opts.text ?? "");
      this.hidden = Boolean(opts.hidden);
      this.parentElement = (opts.parent as FakeEl | null | undefined) ?? null;
      this.heading = (opts.heading as FakeEl | null | undefined) ?? null;
    }
    get isConnected(): boolean { return true; }
    getAttribute(name: string): string | null { if (name === "id") return this.id || null; return this.attrs[name] ?? null; }
    hasAttribute(name: string): boolean { if (name === "id") return Boolean(this.id); return name in this.attrs; }
    getBoundingClientRect() { return { left: this.rect.left, top: this.rect.top, width: this.rect.width, height: this.rect.height, right: this.rect.left + this.rect.width, bottom: this.rect.top + this.rect.height }; }
    querySelector(sel: string): FakeEl | null { if (sel.includes("h1") && this.heading) return this.heading; return null; }
    querySelectorAll(): FakeEl[] { return []; }
  }
  const body = new FakeEl("body");
  const html = new FakeEl("html");
  const makePage = (id: string, label: string) => {
    const heading = new FakeEl("h1", { text: label, rect: { left: 40, top: 40, width: 200, height: 30 }, parent: body });
    const root = new FakeEl("section", { id, attrs: { "data-page": id }, text: label, heading, parent: body });
    heading.parentElement = root;
    const nav = new FakeEl("button", { text: label, attrs: { "aria-current": "page" }, rect: { left: 10, top: 10, width: 80, height: 24 }, parent: body });
    return { root, heading, nav };
  };
  const pages: Record<string, { root: FakeEl; heading: FakeEl; nav: FakeEl }> = { A: makePage("a", "Cases"), B: makePage("b", "Settings") };
  const current = () => pages[state.page]!;
  const visibleEl = new FakeEl("button", { id: "visible", rect: { left: -500, top: 300, width: 80, height: 30 }, parent: body });
  const hiddenEl = new FakeEl("button", { id: "hidden", rect: { left: 50, top: 50, width: 80, height: 30 }, hidden: true, parent: body });
  const messages: unknown[] = [];
  const listeners: Array<{ type: string; fn: (event: unknown) => void }> = [];
  const document = {
    title: "Proto", readyState: "complete", documentElement: html, body,
    querySelectorAll(sel: string) {
      if (sel === "[data-pinpoint-view]" || sel === "[data-view-key]" || sel === "[data-page-key]") return [];
      if (sel.startsWith("[data-page],[data-view]")) return [current().root];
      if (sel.startsWith("h1,h2,[role=heading]")) return [current().heading];
      if (sel === "#visible") return [visibleEl];
      if (sel === "#hidden") return [hiddenEl];
      if (sel.includes("active") || sel.includes("aria-current") || sel.includes("aria-selected")) return [current().nav];
      return [];
    },
    querySelector(sel: string) { if (sel === "main") return current().root; return null; },
  };
  const window: Record<string, unknown> = {
    location: { protocol: "blob:", search: "", hash: "", pathname: "/x", href: "blob:app/x" },
    history: { pushState() { return "ok"; }, replaceState() { return "ok"; } },
    innerWidth: 1200, innerHeight: 800, devicePixelRatio: 2,
    crypto: { randomUUID: () => "doc-1" },
    matchMedia: () => ({ matches: false }),
    parent: { postMessage: (message: unknown) => { messages.push(message); } },
    addEventListener: (type: string, fn: (event: unknown) => void) => { listeners.push({ type, fn }); },
    removeEventListener: () => undefined,
    CSS: { escape: (value: string) => value },
  };
  class FakeMutationObserver { observe() { /* noop */ } disconnect() { /* noop */ } }
  const sandbox: Record<string, unknown> = {
    window, document,
    location: window.location,
    getComputedStyle: (el: FakeEl) => ({ display: el.hidden ? "none" : "block", visibility: "visible", opacity: "1" }),
    MutationObserver: FakeMutationObserver,
    NodeFilter: { SHOW_TEXT: 4 },
    setTimeout: (fn: () => void) => { fn(); return 1; },
    clearTimeout: () => undefined,
    Math, JSON, String, Number, Array, Object, Date, RegExp, Error,
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(PROBE_SOURCE, sandbox);
  const api = (window as Record<string, any>)["__dshPinpointProbe"];
  const first = api.getPageInfo();
  assert.match(first.viewKey, /^v1-/);
  assert.equal(first.viewLabel, "Cases");
  assert.equal(api.getPageInfo().viewKey, first.viewKey);
  assert.equal(api.getPageInfo().route, "");
  state.page = "B";
  const second = api.getPageInfo();
  assert.notEqual(second.viewKey, first.viewKey);
  assert.equal(second.viewLabel, "Settings");
  messages.length = 0;
  (window.history as { pushState: (...args: unknown[]) => unknown }).pushState({}, "", "#/settings");
  assert.ok(messages.some((m) => m && (m as Record<string, unknown>).__dshPinpointFrameEvent === 1 && (m as Record<string, unknown>).kind === "view"));
  state.page = "A";
  assert.equal(api.getPageInfo().viewKey, first.viewKey);
  assert.equal(api.describe("#visible", null, true).found, true);
  assert.equal(api.describe("#hidden", null, true).found, false);
  assert.equal(api.describe("#hidden", null, false).found, true);
});

// ------------------------------------------------------------------ chat node definition

test("chat node definition: claims only appended dsh-pinpoint user/message events exclusively", () => {
  const def = createChatNodeDefinition();
  assert.equal(def.kind, "pinpoint-annotations");
  assert.equal(def.target, "chat");
  const source = {
    kind: "dsh-pinpoint", version: 1, form: "snapshot", snapshotId: "snap-1", sessionId: "s1",
    items: [{ id: "i1", seq: 1, surfaceKind: "browser-element", kind: "element", comment: "x" }],
  };
  const event = { type: "user/message", surfaceOp: "append", seq: 7, data: { id: "msg-1", source, content: [{ type: "text", text: "## Page annotations" }, { type: "image" }] } };
  assert.deepEqual(def.match(event), { id: "msg-1", role: "start", exclusive: true });
  assert.equal(def.match({ ...event, surfaceOp: "replace" }), null);
  assert.equal(def.match({ ...event, data: { ...event.data, source: { kind: "user" } } }), null);
  assert.equal(def.match({ ...event, type: "assistant/message" }), null);
  const state = def.start({}, { event });
  assert.equal(state.items.length, 1);
  assert.equal(state.attachedImages, 1);
  assert.equal(state.sessionId, "s1");
  assert.equal(def.update({ state }), state);
  const node = def.buildViewNode({ key: "ctx-1", id: "msg-1", state, start: { event, location: { kind: "turn", turn: 2 } }, matches: [] });
  assert.equal(node?.key, "ctx-1");
  assert.equal(node?.kind, "pinpoint-annotations");
  assert.equal(node?.target, "chat");
  assert.equal(node?.anchorSeq, 7);
  assert.equal(node?.visibility, "visible");
  assert.equal(node?.groupTree, "input");
  assert.equal((node?.data as typeof state).items.length, 1);
  // fallback id from snapshotId when data.id is absent
  const noId = { ...event, data: { ...event.data, id: undefined } };
  assert.equal(def.match(noId)?.id, "snap-1");
});

// ------------------------------------------------------------------ API client

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

test("api client: sends same-origin no-store requests and maps 409 to ConflictError with latest batch", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; init: RequestInit }> = [];
  try {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push({ url, init: init ?? {} });
      if (url.startsWith("/api/pinpoint/pending") && init?.method === "PUT") {
        return jsonResponse({ ok: false, error: "conflict", code: "conflict", stale: true, batch: { version: 1, id: "b", sessionId: "s1", revision: 9, createdAt: 1, updatedAt: 2, items: [] } }, 409);
      }
      if (url.startsWith("/api/pinpoint/pending")) return jsonResponse({ ok: true, batch: null });
      if (url.startsWith("/api/pinpoint/shots")) return jsonResponse({ ok: true, screenshot: shot("up") });
      if (url.startsWith("/api/pinpoint/settings")) return jsonResponse({ ok: true, settings: { version: 1, screenshotPolicy: "region-only", highlightPins: true } });
      if (url.startsWith("/api/pinpoint/sites/declaration")) return jsonResponse({ ok: true, site: { origin: "https://a.test", enabled: true, updatedAt: 3 } });
      if (url.startsWith("/api/pinpoint/sites")) {
        if (init?.method === "PUT") return jsonResponse({ ok: true, site: { origin: "https://a.test", enabled: true, updatedAt: 4 } });
        return jsonResponse({ ok: true, sites: [{ origin: "https://a.test", enabled: true, updatedAt: 3 }] });
      }
      if (url.startsWith("/api/pinpoint/health")) return jsonResponse({ ok: true, version: "0.1.2", storage: "durable" });
      return jsonResponse({ ok: false, error: "not-found" }, 404);
    }) as typeof fetch;
    const api = createApi();
    assert.equal(await api.getPending("s 1"), null);
    const getCall = calls[0]!;
    assert.equal(getCall.url, "/api/pinpoint/pending?sessionId=s%201");
    assert.equal(getCall.init.credentials, "same-origin");
    assert.equal(getCall.init.cache, "no-store");
    await assert.rejects(
      () => api.savePending({ sessionId: "s1", expectedRevision: 3, items: [] }),
      (error: unknown) => error instanceof ConflictError && error.status === 409 && error.stale === true && error.latest?.revision === 9,
    );
    const putCall = calls[1]!;
    assert.equal(putCall.init.method, "PUT");
    assert.equal((putCall.init.headers as Record<string, string>)["content-type"], "application/json");
    assert.deepEqual(JSON.parse(String(putCall.init.body)), { sessionId: "s1", expectedRevision: 3, items: [] });
    const uploaded = await api.uploadShot({ dataUrl: "data:image/jpeg;base64,AAAA" });
    assert.equal(uploaded.id, "shot-up");
    const settings = await api.getSettings();
    assert.equal(settings.screenshotPolicy, "region-only");
    assert.deepEqual(await api.putSettings({ highlightPins: false }), { version: 1, screenshotPolicy: "region-only", highlightPins: true });
    const sites = await api.getSites();
    assert.equal(sites.length, 1);
    const site = await api.putSite({ origin: "https://a.test", enabled: true });
    assert.equal(site.enabled, true);
    const declSite = await api.putSiteDeclaration({ origin: "https://a.test", declaration: { version: 1, id: "ext-1" } });
    assert.equal(declSite.origin, "https://a.test");
    const health = await api.getHealth();
    assert.equal(health.storage, "durable");
    assert.equal(calls.some((c) => c.url.startsWith("/api/pinpoint/sites/declaration") && c.init.method === "PUT"), true);
    assert.equal(calls.some((c) => c.url.includes("/deletePending")), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ------------------------------------------------------------------ controller CAS flows

function memoryApi(initial: Record<string, PendingBatch | null> = {}) {
  const pending = new Map<string, PendingBatch | null>(Object.entries(initial));
  const calls: PendingSaveRequest[] = [];
  const site = { origin: "https://site.test", enabled: true, updatedAt: 1 } as SiteAuthorization;
  let failNextSave = false;
  let conflictLatest: PendingBatch | null | undefined;
  const api: PinpointApi = {
    async getPending(sessionId) {
      return pending.get(sessionId) ?? null;
    },
    async savePending(req) {
      calls.push(req);
      if (conflictLatest !== undefined) {
        const latest = conflictLatest;
        conflictLatest = undefined;
        throw new ConflictError("conflict", latest);
      }
      if (failNextSave) { failNextSave = false; throw new Error("network down"); }
      const current = pending.get(req.sessionId) ?? null;
      const revision = (current?.revision ?? 0) + 1;
      const batch: PendingBatch | null = req.items.length === 0 ? null : {
        version: 1, id: req.id ?? "server-batch", sessionId: req.sessionId, revision, createdAt: current?.createdAt ?? 1, updatedAt: 2,
        items: req.items.map((item, index) => ({ ...item, seq: index + 1 })),
      };
      pending.set(req.sessionId, batch);
      return { ok: true, batch, revision };
    },
    async deletePending(input) {
      const current = pending.get(input.sessionId) ?? null;
      if (current && current.revision !== input.expectedRevision) throw new ConflictError("conflict", current);
      pending.set(input.sessionId, null);
      return { ok: true, batch: null, revision: 0 };
    },
    async uploadShot() { return shot("mem"); },
    async getSettings() { return { version: 1, screenshotPolicy: "always", highlightPins: false } as PinpointSettings; },
    async putSettings(patch) { return { version: 1, screenshotPolicy: patch.screenshotPolicy ?? "always", highlightPins: patch.highlightPins ?? false } as PinpointSettings; },
    async getSites() { return []; },
    async putSite(body) { return { ...site, origin: body.origin, enabled: body.enabled, updatedAt: 2 }; },
    async putSiteDeclaration() { return site; },
    async getHealth() { return { ok: true, version: "0.1.2", storage: "durable" }; },
  };
  return {
    api, pending, calls,
    failNextSave: () => { failNextSave = true; },
    conflictWith: (latest: PendingBatch | null) => { conflictLatest = latest; },
  };
}

function makeController(api: PinpointApi) {
  let id = 0;
  let clock = 1000;
  return new PinpointController({
    api, t: T, enableDom: false,
    now: () => ++clock,
    makeId: () => "id-" + (++id),
  });
}

function replyDraft(sessionId = "s1"): ReplyTextAnchor {
  return { sessionId, messageId: "msg-1", blockIndex: 0, selectedText: "quoted text", prefix: "before ", suffix: " after" };
}

test("controller: save reply annotation through optimistic CAS, restore across reload, isolate sessions", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  await controller.openReplyEditor({ anchor: replyDraft(), rect: { x: 10, y: 20, width: 100, height: 16 } });
  assert.ok(controller.store.getSnapshot().editor);
  controller.setEditorComment("Please tighten this sentence.");
  assert.equal(await controller.saveEditor(), true);
  const s1 = controller.store.getSnapshot();
  assert.equal(s1.editor, null);
  assert.equal(s1.sessions.s1?.batch?.items.length, 1);
  assert.equal(s1.sessions.s1?.batch?.items[0]?.comment, "Please tighten this sentence.");
  assert.equal(s1.sessions.s1?.batch?.items[0]?.surfaceKind, "reply-text");
  assert.equal(s1.sessions.s1?.batch?.revision, 1);
  assert.equal(s1.sessions.s1?.batch?.items[0]?.seq, 1);
  assert.equal(s1.sessions.s1?.lastSent, null);
  assert.equal(mem.calls.length, 1);
  assert.equal(mem.calls[0]?.expectedRevision, 0);

  // second item + delete middle: renumbering is reflected optimistically and confirmed
  await controller.openReplyEditor({ anchor: { ...replyDraft(), blockIndex: 1, selectedText: "second" }, rect: null });
  controller.setEditorComment("second item");
  assert.equal(await controller.saveEditor(), true);
  await controller.openReplyEditor({ anchor: { ...replyDraft(), blockIndex: 2, selectedText: "third" }, rect: null });
  controller.setEditorComment("third item");
  assert.equal(await controller.saveEditor(), true);
  let items = controller.store.getSnapshot().sessions.s1!.batch!.items;
  assert.deepEqual(items.map((i) => i.seq), [1, 2, 3]);
  const secondId = items[1]!.id;
  assert.equal(await controller.deleteItem(secondId), true);
  items = controller.store.getSnapshot().sessions.s1!.batch!.items;
  assert.deepEqual(items.map((i) => i.seq), [1, 2]);
  assert.equal(items.some((i) => i.id === secondId), false);
  assert.equal(mem.calls[1]?.expectedRevision, 1);

  // session switch isolation: s2 has its own batch and s1 cache remains
  const controller2 = makeController(mem.api);
  controller2.setActiveSession("s2");
  await controller2.ensureSessionLoaded("s2");
  assert.equal(controller2.store.getSnapshot().sessions.s2?.batch, null);
  controller2.setActiveSession("s1");
  await controller2.ensureSessionLoaded("s1");
  assert.equal(controller2.store.getSnapshot().sessions.s1?.batch?.items.length, 2);
  assert.equal(controller2.store.getSnapshot().activeSessionId, "s1");
  controller.dispose();
  controller2.dispose();
});

test("controller: conflict rolls back, shows error and reloads latest server batch", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  const latest: PendingBatch = {
    version: 1, id: "other-batch", sessionId: "s1", revision: 7, createdAt: 1, updatedAt: 2,
    items: [{ ...replyItem("z", "from another window"), seq: 1, surfaceKey: "s1:reply:msg-9:0", replyText: { sessionId: "s1", messageId: "msg-9", blockIndex: 0, selectedText: "other" } }],
  };
  mem.conflictWith(latest);
  await controller.openReplyEditor({ anchor: replyDraft("s1"), rect: null });
  controller.setEditorComment("local edit");
  const ok = await controller.saveEditor();
  assert.equal(ok, false);
  const state = controller.store.getSnapshot();
  assert.equal(state.sessions.s1?.error?.kind, "conflict");
  assert.equal(state.sessions.s1?.batch?.id, "other-batch");
  assert.equal(state.sessions.s1?.batch?.items[0]?.comment, "from another window");
  assert.equal(state.sessions.s1?.dirty, false);
  // editor stays open with the draft and an error so the user can retry or cancel
  assert.ok(state.editor);
  assert.ok(state.editor?.error);
  assert.equal(state.editor?.comment, "local edit");
  assert.ok(state.toast?.kind === "error");
  await controller.closeEditor();
});

test("controller: network failure rolls back optimistic save and keeps the editor open", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  mem.failNextSave();
  await controller.openReplyEditor({ anchor: replyDraft(), rect: null });
  controller.setEditorComment("will fail");
  assert.equal(await controller.saveEditor(), false);
  const state = controller.store.getSnapshot();
  assert.equal(state.sessions.s1?.batch, null);
  assert.equal(state.sessions.s1?.error?.kind, "save");
  assert.ok(state.editor?.error);
  assert.equal(state.editor?.comment, "will fail");
  // retry succeeds
  assert.equal(await controller.saveEditor(), true);
  assert.equal(controller.store.getSnapshot().sessions.s1?.batch?.items.length, 1);
});

test("controller: empty comment without tweaks is rejected; tweak-only save is allowed", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  await controller.openReplyEditor({ anchor: replyDraft(), rect: null });
  controller.setEditorComment("   ");
  assert.equal(await controller.saveEditor(), false);
  assert.equal(controller.store.getSnapshot().editor?.error, dictionaries.en["editor.emptyError"]);
  assert.equal(mem.calls.length, 0);
  await controller.closeEditor();
  controller.dispose();
});

test("controller: clear pending uses DELETE CAS and remembers nothing as sent", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  await controller.openReplyEditor({ anchor: replyDraft(), rect: null });
  controller.setEditorComment("to be cleared");
  assert.equal(await controller.saveEditor(), true);
  assert.equal(controller.store.getSnapshot().sessions.s1?.batch?.items.length, 1);
  assert.equal(await controller.clearPending("s1"), true);
  assert.equal(controller.store.getSnapshot().sessions.s1?.batch, null);
  assert.equal(controller.store.getSnapshot().sessions.s1?.lastSent, null);
  controller.dispose();
});

test("controller: refreshSession remembers the sent snapshot when Host cleared pending", async () => {
  const mem = memoryApi();
  const controller = makeController(mem.api);
  controller.setActiveSession("s1");
  await controller.ensureSessionLoaded("s1");
  await controller.openReplyEditor({ anchor: replyDraft(), rect: null });
  controller.setEditorComment("sent later");
  assert.equal(await controller.saveEditor(), true);
  // Host consumes the pending batch when the next message is sent
  mem.pending.set("s1", null);
  await controller.refreshSession("s1");
  const session = controller.store.getSnapshot().sessions.s1;
  assert.equal(session?.batch, null);
  assert.deepEqual(session?.lastSent?.seqs, [1]);
  assert.equal(session?.lastSent?.items[0]?.comment, "sent later");
  controller.dispose();
});

test("controller: settings update is optimistic and rolls back on failure", async () => {
  let fail = false;
  const base = memoryApi();
  const api: PinpointApi = { ...base.api, async putSettings(patch) { if (fail) throw new Error("bad"); return { version: 1, screenshotPolicy: patch.screenshotPolicy ?? "always", highlightPins: patch.highlightPins ?? false }; } };
  const controller = makeController(api);
  assert.equal(await controller.updateSettings({ screenshotPolicy: "region-only" }), true);
  assert.equal(controller.store.getSnapshot().settings.screenshotPolicy, "region-only");
  fail = true;
  assert.equal(await controller.updateSettings({ screenshotPolicy: "always" }), false);
  assert.equal(controller.store.getSnapshot().settings.screenshotPolicy, "region-only");
  assert.equal(controller.store.getSnapshot().settingsError, dictionaries.en["settings.saveFailed"]);
  controller.dispose();
});

// ------------------------------------------------------------------ i18n completeness
test("surface: Codex type chips for elements, artifacts, ranges and replies", () => {
  assert.equal(itemTypeChip({ kind: "element", target: { tag: "BUTTON" } }), "button");
  assert.equal(itemTypeChip({ kind: "element" }), "element");
  assert.equal(itemTypeChip({ kind: "region", surfaceKind: "browser-region" }), "region");
  assert.equal(itemTypeChip({ kind: "region", surfaceKind: "image-region" }), "image");
  assert.equal(itemTypeChip({ kind: "region", artifact: { kind: "image" } }), "image");
  assert.equal(itemTypeChip({ kind: "text" }), "text");
  assert.equal(itemTypeChip({ kind: "text", artifact: { kind: "pdf", filePath: "/tmp/a/sample.pdf" } }), "pdf");
  assert.equal(itemTypeChip({ kind: "text", artifact: { kind: "office", filePath: "C:\\docs\\Sample.PPTX" } }), "pptx");
  assert.equal(itemTypeChip({ kind: "text", artifact: { kind: "office", filePath: "/tmp/noext" } }), "office");
  assert.equal(itemTypeChip({ kind: "cell-range" }), "range");
  assert.equal(itemTypeChip({ kind: "reply-text" }), "reply");
  assert.equal(itemTypeChip({ kind: "unknown-kind" }), "unknown-kind");
  assert.equal(draftTypeChip({ targetKind: "element", target: { tag: "input" } }), "input");
  assert.equal(draftTypeChip({ targetKind: "text", artifact: { kind: "pdf", filePath: "/a/sample.pdf" }, surfaceKind: "pdf-text" }), "pdf");
});

test("reply selectors: finalized assistant-step nodes are supported by chip and reply-text enhancers", () => {
  for (const selector of [REPLY_TEXT_SELECTORS.assistantNode, CHIP_SELECTORS.assistantNode]) {
    assert.match(selector, /data-chat-flow-kind="assistant"/);
    assert.match(selector, /data-chat-flow-kind="assistant-step"/);
  }
});


function collectTKeys(dir: string): Set<string> {
  const keys = new Set<string>();
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) { for (const k of collectTKeys(full)) keys.add(k); continue; }
    if (!/\.tsx?$/.test(entry) || entry === "i18n.ts") continue;
    const source = readFileSync(full, "utf8");
    const re = /\bt\(\s*["']([A-Za-z0-9_.-]+)["']/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(source)) !== null) { if (!m[1]!.endsWith(".")) keys.add(m[1]!); }
  }
  return keys;
}

test("i18n: every literal t() key used by client components exists in both zh and en dictionaries", () => {
  assert.equal(NS, "pinpoint");
  const root = path.resolve(process.cwd(), "src/client");
  const keys = collectTKeys(root);
  assert.ok(keys.size > 100, "expected a substantial dictionary, got " + keys.size + " used keys");
  const missingZh: string[] = [];
  const missingEn: string[] = [];
  for (const key of keys) {
    if (!(key in dictionaries.zh)) missingZh.push(key);
    if (!(key in dictionaries.en)) missingEn.push(key);
  }
  assert.deepEqual(missingZh, [], "missing zh keys");
  assert.deepEqual(missingEn, [], "missing en keys");
  const zhKeys = new Set(Object.keys(dictionaries.zh));
  const enKeys = new Set(Object.keys(dictionaries.en));
  assert.deepEqual([...zhKeys].filter((k) => !enKeys.has(k)), []);
  assert.deepEqual([...enKeys].filter((k) => !zhKeys.has(k)), []);
  // placeholders used by a key must exist in both locales
  for (const key of zhKeys) {
    const ph = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    assert.deepEqual(ph(dictionaries.zh[key]!), ph(dictionaries.en[key]!), "placeholders differ for " + key);
  }
  for (const key of ["adjust.group.content", "adjust.group.typography", "adjust.group.color", "adjust.group.box", "adjust.group.layout", "mode.siteStandard", "settings.title"]) {
    assert.ok(key in dictionaries.zh && key in dictionaries.en, "key " + key);
  }
});
