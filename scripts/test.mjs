import { build } from "esbuild";
import { mkdir, readdir, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const testDir = path.join(root, "test");
const outDir = path.join(root, "test-dist", "run-" + process.pid);
const filterArg = process.argv.find((arg) => arg.startsWith("--filter="));
const filter = filterArg ? filterArg.slice("--filter=".length) : "";

async function listTests(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return []; }
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "fixtures") files.push(...await listTests(full));
    else if (entry.isFile() && /\.test\.(ts|mjs|js)$/.test(entry.name)) files.push(full);
  }
  return files.sort();
}

let testFiles = await listTests(testDir);
if (filter) testFiles = testFiles.filter((file) => path.relative(testDir, file).replace(/\\/g, "/").includes(filter));
if (testFiles.length === 0) { console.error("No tests found in test/" + (filter ? " matching " + filter : "")); process.exit(1); }
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
const built = [];
try {
  for (const file of testFiles) {
    const relative = path.relative(testDir, file).replace(/\\/g, "/");
    const outfile = path.join(outDir, relative.replace(/\.(ts|mjs|js)$/, ".test.mjs"));
    await mkdir(path.dirname(outfile), { recursive: true });
    await build({
      absWorkingDir: root, entryPoints: [file], outfile, bundle: true, format: "esm", platform: "node",
      target: "node20", external: ["node:*"], sourcemap: "inline", logLevel: "warning",
    });
    built.push(outfile);
  }
  const env = { ...process.env, PINPOINT_TEST_ROOT: root };
  const result = spawnSync(process.execPath, ["--test", ...built], { cwd: root, env, stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(outDir, { recursive: true, force: true }).catch(() => {});
}
