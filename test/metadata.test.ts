import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.env.PINPOINT_TEST_ROOT || process.cwd();
const read = (rel: string) => readFile(path.join(root, rel), "utf8");

test("package version, exports and DSH manifest are complete", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.equal(pkg.name, "dsh-pinpoint");
  assert.equal(pkg.version, "0.1.3");
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.equal(pkg.engines.dsh, "^0.4.0-rc.1");
  assert.equal(pkg.exports["."], "./index.js");
  assert.equal(pkg.exports["./client"], "./client.js");
  assert.equal(pkg.exports["./icon"], "./icon.svg");
  assert.equal(pkg.dsh.bundle.patch, "./cordis.patch.yml");
  assert.equal(pkg.dsh.client.platform, "web");
  for (const pattern of ["index.js", "client.js", "cordis.patch.yml", "icon.svg", "locale/*.json", "docs"]) {
    assert.ok(pkg.files.includes(pattern), pattern);
  }
});

test("overlay portal root stays zero-sized so macOS window drag regions remain usable", async () => {
  const css = await read("src/client/styles.css");
  const rule = css.match(/\.pin-portal-root\s*\{([^}]*)\}/);
  assert.ok(rule, "missing .pin-portal-root rule");
  const body = rule[1]!;
  assert.match(body, /position:\s*fixed/);
  assert.match(body, /left:\s*0\b/);
  assert.match(body, /top:\s*0\b/);
  assert.match(body, /width:\s*0(?:px)?\b/);
  assert.match(body, /height:\s*0(?:px)?\b/);
  assert.ok(!/\binset\s*:/.test(body), "portal root must not span the viewport");

  const built = await read("client.js");
  assert.match(built, /\.pin-portal-root\{position:fixed;left:0;top:0;width:0;height:0;z-index:1100;pointer-events:none\}/, "built client.js is stale or portal root spans the viewport");
});

test("PRD keeps FR-01..FR-21 and A1..A24 complete", async () => {
  const prd = await read("docs/REQUIREMENTS.md");
  const frs = new Set([...prd.matchAll(/\| FR-(\d{2}) \|/g)].map((m) => m[1]));
  assert.deepEqual([...frs].sort(), Array.from({ length: 21 }, (_, i) => String(i + 1).padStart(2, "0")));
  const scenarios = new Set([...prd.matchAll(/\*\*A(\d{1,2}) /g)].map((m) => Number(m[1])));
  assert.deepEqual([...scenarios].sort((a, b) => a - b), Array.from({ length: 24 }, (_, i) => i + 1));
});

test("project docs use three-part versions and contain no placeholder markers", async () => {
  for (const file of ["README.md", "AGENTS.md", "docs/REQUIREMENTS.md", "docs/DESIGN.md", "docs/USER-GUIDE.md", "docs/VERIFICATION.md", "docs/DETAIL.md", "docs/DETAIL.zh.md"]) {
    const text = await read(file);
    const twoPart = text.match(/\bv\d+\.\d+(?![.\d])/g);
    assert.equal(twoPart, null, `${file} has two-part project version: ${twoPart?.join(",")}`);
    assert.ok(!text.includes("TODO"), `${file} has TODO`);
  }
});

test("local markdown links resolve", async () => {
  const files = ["README.md", "AGENTS.md", "docs/REQUIREMENTS.md", "docs/DESIGN.md", "docs/USER-GUIDE.md", "docs/VERIFICATION.md"];
  for (const file of files) {
    const text = await read(file);
    for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      let href = match[1]!.trim();
      if (/^[a-z]+:/i.test(href) || href.startsWith("#")) continue;
      href = href.split("#")[0]!.split("?")[0]!;
      if (!href) continue;
      const target = path.resolve(path.dirname(path.join(root, file)), href);
      const info = await stat(target).catch(() => null);
      assert.ok(info, `${file} has broken link ${match[1]}`);
    }
  }
});

test("icon and preview are self-contained SVG assets within limits", async () => {
  const iconPath = path.join(root, "icon.svg");
  const icon = await readFile(iconPath, "utf8");
  const iconStat = await stat(iconPath);
  assert.ok(iconStat.size <= 256 * 1024);
  assert.match(icon, /viewBox="0 0 36 36"/);
  for (const banned of ["<script", "<style", "onload=", "<image", "<foreignObject"]) assert.ok(!icon.includes(banned), banned);
  const previewPath = path.join(root, "docs/preview.svg");
  const preview = await readFile(previewPath, "utf8");
  const previewStat = await stat(previewPath);
  assert.ok(previewStat.size <= 1024 * 1024);
  assert.match(preview, /viewBox="0 0 640 360"/);
  for (const banned of ["<script", "<style", "<text", "<image", "<foreignObject"]) assert.ok(!preview.includes(banned), banned);
});

test("locale metadata points at existing single-image detail docs", async () => {
  for (const [locale, title] of [["zh", "Pinpoint 页面批注"], ["en", "Pinpoint page annotations"]]) {
    const dict = JSON.parse(await read(`locale/${locale}.json`));
    assert.equal(dict.meta.title, title);
    assert.equal(typeof dict.meta.description, "string");
    assert.ok(dict.meta.description.length > 40);
    const detailPath = path.join(root, dict.meta.detail);
    const detail = await readFile(detailPath, "utf8");
    const nonEmpty = detail.split("\n").filter((line) => line.trim() !== "");
    assert.equal(nonEmpty.length, 1, "details document must be a single image line");
    assert.match(nonEmpty[0]!, /^!\[[^\]]+\]\(preview\.svg\)$/);
  }
});

test("repository fixtures include browser and all artifact types", async () => {
  for (const file of ["test/fixtures/browser/main.html", "test/fixtures/browser/child.html", "test/fixtures/artifacts/sample.html", "test/fixtures/artifacts/sample.pdf", "test/fixtures/artifacts/sample.docx", "test/fixtures/artifacts/sample.pptx", "test/fixtures/artifacts/sample.xlsx", "test/fixtures/artifacts/sample.png"]) {
    const info = await stat(path.join(root, file));
    assert.ok(info.size > 20, file);
  }
});
