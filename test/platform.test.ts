import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { mkdtemp, readFile, mkdir, readdir, rm } from "node:fs/promises";
import { currentPlatform, resolveDataPaths, resolveDshHome, isPathInside, atomicReplace, safeUnlink } from "../src/platform/host.ts";
import { isImeComposing } from "../src/platform/shortcuts.ts";

const root = process.env.PINPOINT_TEST_ROOT || process.cwd();
const tmpRoot = path.join(root, "test-dist", "tmp");

test("platform mapping and DSH_HOME resolution", () => {
  assert.equal(currentPlatform("darwin"), "macos");
  assert.equal(currentPlatform("win32"), "windows");
  assert.equal(currentPlatform("linux"), "unsupported");
  assert.equal(resolveDshHome({ DSH_HOME: "/tmp/custom-home" }), path.resolve("/tmp/custom-home"));
  const paths = resolveDataPaths(path.resolve("/data/home"));
  assert.equal(paths.shotsDir, path.join(path.resolve("/data/home"), "pinpoint", "shots"));
});

test("path containment rejects traversal and sibling prefixes", () => {
  const rootPath = path.resolve("/tmp/pinpoint-root");
  assert.equal(isPathInside(rootPath, path.join(rootPath, "shots", "a.png")), true);
  assert.equal(isPathInside(rootPath, path.join(rootPath, "..", "outside.png")), false);
  assert.equal(isPathInside(rootPath, rootPath + "-evil/x"), false);
});

test("shortcuts: IME composition detection covers isComposing, keyCode 229 and Process", () => {
  assert.equal(isImeComposing({ isComposing: true }), true);
  assert.equal(isImeComposing({ isComposing: false, keyCode: 229 }), true);
  assert.equal(isImeComposing({ key: "Process" }), true);
  assert.equal(isImeComposing({ isComposing: false, keyCode: 13, key: "Enter" }), false);
  assert.equal(isImeComposing({}), false);
});

test("atomicReplace writes durably, overwrites, and leaves no staging files", async () => {
  await mkdir(tmpRoot, { recursive: true });
  const dir = await mkdtemp(path.join(tmpRoot, "atomic-"));
  try {
    const file = path.join(dir, "pending.json");
    await atomicReplace(file, "one");
    assert.equal(await readFile(file, "utf8"), "one");
    await atomicReplace(file, "two");
    assert.equal(await readFile(file, "utf8"), "two");
    assert.deepEqual(await readdir(dir), ["pending.json"]);
    assert.equal(await safeUnlink(file), true);
    assert.equal(await safeUnlink(file), false);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
