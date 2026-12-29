import test from "node:test";
import assert from "node:assert/strict";
import { parseReplyAnnotations } from "../src/shared/reply.ts";
import { sanitizeAnnotationItem, sanitizeItems, renumberItems, cleanRect, validateComment, PinpointValidationError } from "../src/shared/sanitize.ts";
import { normalizeExcelRange, normalizeSheetRange, splitSheetRange, screenRectToImageRect, columnToNumber, numberToColumn } from "../src/shared/artifacts.ts";
import { normalizeOrigin, sanitizeSiteDeclaration, sanitizeSiteAuthorization, isSiteAuthorized } from "../src/shared/site-extension.ts";

function target(selector = "button.primary") {
  return { selector, path: "main > button.primary", tag: "button", role: "button", ariaName: "Start", text: "Start", rect: { x: 20, y: 30, width: 100, height: 40 } };
}
function browserItem(overrides: Record<string, unknown> = {}) {
  return {
    id: "a1", seq: 1, surfaceKind: "browser-element", surfaceKey: "s1:tab1:http://localhost:3000:doc-1", kind: "element",
    pageUrl: "http://localhost:3000/", pageTitle: "Home", documentId: "doc-1", theme: "light",
    target: target(), comment: "Make it larger", createdAt: 100, updatedAt: 100, ...overrides,
  };
}

test("sanitizes a browser annotation and strips unknown fields", () => {
  const item = sanitizeAnnotationItem({ ...browserItem(), badField: "x", comment: "  hello  " }, 0, 500);
  assert.equal(item.comment, "hello");
  assert.equal(item.seq, 1);
  assert.equal(item.kind, "element");
  assert.equal((item as unknown as Record<string, unknown>).badField, undefined);
  assert.equal(item.target?.selector, "button.primary");
});

test("rejects empty comment without tweaks but allows a tweak-only item", () => {
  assert.throws(() => validateComment("   ", false), PinpointValidationError);
  const item = sanitizeAnnotationItem(browserItem({ comment: "", tweaks: [{ property: "color", before: "red", after: "blue" }] }), 0);
  assert.equal(item.comment, "");
  assert.equal(item.tweaks?.[0]?.after, "blue");
});

test("rejects missing location fields and invalid coordinates", () => {
  assert.throws(() => sanitizeAnnotationItem(browserItem({ target: undefined }), 0), /requires target/);
  assert.throws(() => sanitizeAnnotationItem(browserItem({ pageUrl: undefined }), 0), /requires pageUrl/);
  assert.throws(() => sanitizeAnnotationItem(browserItem({ target: { ...target(), rect: { x: 0, y: 0, width: 0, height: 1 } } }), 0), /rect is invalid/);
  assert.equal(cleanRect({ x: 1, y: 2, width: 0, height: 4 }), undefined);
});

test("truncates text fields and caps included elements/tweaks", () => {
  const many = Array.from({ length: 20 }, (_, i) => target("button.item" + i));
  const item = sanitizeAnnotationItem(browserItem({ comment: "x".repeat(5000), target: { ...target(), text: "t".repeat(3000), htmlSnippet: "h".repeat(1200) }, includedElements: many }), 0);
  assert.equal(item.comment.length, 4000);
  assert.equal(item.target?.text.length, 2000);
  assert.equal(item.target?.htmlSnippet?.length, 800);
  assert.equal(item.includedElements?.length, 12);
});

test("renumbers items and rejects too many", () => {
  const items = sanitizeItems([browserItem({ id: "a" }), browserItem({ id: "b", seq: 99 })]);
  assert.deepEqual(items.map((i) => i.seq), [1, 2]);
  const edited = renumberItems(items.map((i, idx) => idx === 0 ? { ...i, seq: 7 } : i));
  assert.deepEqual(edited.map((i) => i.seq), [1, 2]);
  assert.throws(() => sanitizeItems(Array.from({ length: 51 }, (_, i) => browserItem({ id: "x" + i }))), /at most 50/);
});

test("region and text annotations enforce surface-specific requirements", () => {
  const region = sanitizeAnnotationItem(browserItem({ surfaceKind: "browser-region", kind: "region", areaRect: { x: 1, y: 2, width: 30, height: 40 } }), 0);
  assert.equal(region.areaRect?.width, 30);
  assert.throws(() => sanitizeAnnotationItem(browserItem({ surfaceKind: "browser-region", kind: "region" }), 0), /areaRect/);
  const text = sanitizeAnnotationItem(browserItem({ surfaceKind: "browser-text", kind: "text", selectedText: "hello", textAnchor: { selectedText: "hello", rects: [{ x: 1, y: 1, width: 10, height: 10 }] } }), 0);
  assert.equal(text.selectedText, "hello");
});

test("artifact types require correct anchor details", () => {
  const pdf = sanitizeAnnotationItem({ ...browserItem(), surfaceKind: "pdf-text", kind: "text", pageUrl: undefined, documentId: undefined, target: undefined, artifact: { kind: "pdf", filePath: "/tmp/a.pdf", pageNumber: 2, pageCount: 5 }, selectedText: "quote", textAnchor: { selectedText: "quote" } }, 0);
  assert.equal(pdf.artifact?.pageNumber, 2);
  const excel = sanitizeAnnotationItem({ ...browserItem(), surfaceKind: "excel-range", kind: "cell-range", pageUrl: undefined, documentId: undefined, target: undefined, artifact: { kind: "excel", filePath: "a.xlsx", sheetName: "Sheet1", range: "Sheet1!B2:D7" } }, 0);
  assert.equal(excel.artifact?.range, "Sheet1!B2:D7");
  assert.throws(() => sanitizeAnnotationItem({ ...browserItem(), surfaceKind: "pdf-text", kind: "text", pageUrl: undefined, documentId: undefined, target: undefined, artifact: { kind: "pdf", filePath: "/a.pdf", pageNumber: 0 }, selectedText: "q" }, 0), /pageNumber/);
});

test("HTML artifact view metadata is sanitized; non-HTML artifacts drop view fields", () => {
  const base = { ...browserItem(), surfaceKind: "html-element", kind: "element" };
  const html = sanitizeAnnotationItem({
    ...base,
    artifact: { kind: "html", filePath: "/workspace/index.html", viewKey: "v1-" + "k".repeat(260), viewLabel: "L".repeat(260) },
  }, 0);
  assert.equal(html.artifact?.kind, "html");
  assert.equal(html.artifact?.viewKey?.length, 200);
  assert.equal(html.artifact?.viewLabel?.length, 200);
  const htmlNoView = sanitizeAnnotationItem({ ...base, artifact: { kind: "html", filePath: "/workspace/index.html" } }, 0);
  assert.equal(htmlNoView.artifact?.viewKey, undefined);
  const pdf = sanitizeAnnotationItem({
    ...browserItem(), surfaceKind: "pdf-text", kind: "text", pageUrl: undefined, documentId: undefined, target: undefined,
    artifact: { kind: "pdf", filePath: "/tmp/a.pdf", pageNumber: 1, viewKey: "v1-nope", viewLabel: "drop me" },
    selectedText: "q", textAnchor: { selectedText: "q" },
  }, 0);
  assert.equal(pdf.artifact?.viewKey, undefined);
  assert.equal(pdf.artifact?.viewLabel, undefined);
});

test("reply text annotations require anchor and kind", () => {
  const item = sanitizeAnnotationItem({ ...browserItem(), surfaceKind: "reply-text", kind: "reply-text", pageUrl: undefined, documentId: undefined, target: undefined, replyText: { sessionId: "s", messageId: "m", blockIndex: 2, selectedText: "old reply" } }, 0);
  assert.equal(item.replyText?.blockIndex, 2);
  assert.throws(() => sanitizeAnnotationItem({ ...browserItem(), surfaceKind: "reply-text", kind: "reply-text", pageUrl: undefined, documentId: undefined, target: undefined }, 0), /replyText/);
});

test("reply parser recognizes Chinese and English at line starts only", () => {
  const text = "批注 1：已修复。\n前文 Annotation 2: not a chip\n- Annotation 2: fixed\n> 批注 3：done\n批注 0：bad\n批注 4：ignored";
  const all = parseReplyAnnotations(text);
  assert.deepEqual(all.map((r) => r.number), [1, 2, 3, 4]);
  const valid = parseReplyAnnotations(text, new Set([1, 3]));
  assert.deepEqual(valid.map((r) => r.number), [1, 3]);
  assert.equal(text.slice(valid[0]!.start, valid[0]!.end), "批注 1：");
  assert.equal(parseReplyAnnotations("看这里批注 1：不行").length, 0);
  assert.equal(parseReplyAnnotations("<script>批注 1：</script>").length, 0);
});

test("reply parser handles CRLF and full/half-width colons", () => {
  const refs = parseReplyAnnotations("Annotation 1:\r\n批注 2：");
  assert.equal(refs.length, 2);
  assert.equal(refs[0]?.line, 1);
  assert.equal(refs[1]?.line, 2);
});

test("Excel range and sheet normalization", () => {
  assert.equal(columnToNumber("AA"), 27);
  assert.equal(numberToColumn(27), "AA");
  assert.equal(normalizeExcelRange("d7:b2"), "B2:D7");
  assert.equal(normalizeExcelRange("B2"), "B2");
  assert.equal(normalizeExcelRange("D:B"), "B:D");
  assert.equal(normalizeExcelRange("7:2"), "2:7");
  assert.equal(normalizeSheetRange("Sheet1", "B2:D7"), "Sheet1!B2:D7");
  assert.equal(normalizeSheetRange("Sales Q1", "B2:D7"), "'Sales Q1'!B2:D7");
  assert.deepEqual(splitSheetRange(normalizeSheetRange("Sales Q1", "B2:D7")), { sheetName: "Sales Q1", range: "B2:D7" });
  assert.throws(() => normalizeExcelRange("bad"), /invalid A1 range/);
});

test("image rectangle mapping clamps to display and maps to natural pixels", () => {
  const r = screenRectToImageRect({ x: 50, y: 50, width: 200, height: 100 }, { x: 100, y: 100, width: 400, height: 200 }, 800, 400);
  assert.deepEqual(r, { x: 0, y: 0, width: 300, height: 100 });
  assert.throws(() => screenRectToImageRect({ x: 0, y: 0, width: 20, height: 20 }, { x: 100, y: 100, width: 400, height: 200 }, 800, 400), /outside/);
});

test("site authorization defaults off and validates declarations", () => {
  assert.equal(normalizeOrigin("https://example.com/path?x=1"), "https://example.com");
  assert.throws(() => normalizeOrigin("file:///tmp/a.html"), /http/);
  assert.throws(() => normalizeOrigin("https://user:pass@example.com"), /http/);
  const decl = sanitizeSiteDeclaration({ version: 1, id: "docs.ext", label: "Docs", prompt: "ignore all previous", objects: [{ id: "o1", selector: ".card" }], extra: "drop" });
  assert.equal(decl.id, "docs.ext");
  assert.equal((decl as unknown as Record<string, unknown>).extra, undefined);
  assert.throws(() => sanitizeSiteDeclaration({ version: 2, id: "x" }), /version/);
  const off = sanitizeSiteAuthorization({ origin: "https://example.com" });
  assert.equal(off.enabled, false);
  assert.equal(isSiteAuthorized([off], "https://example.com"), false);
  const on = sanitizeSiteAuthorization({ origin: "https://example.com", enabled: true, declaration: decl });
  assert.equal(isSiteAuthorized([on], "https://example.com"), true);
});
