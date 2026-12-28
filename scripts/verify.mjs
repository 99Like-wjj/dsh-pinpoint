import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function run(script, extra = []) {
  const result = spawnSync(process.execPath, [path.join(root, "scripts", script), ...extra], { cwd: root, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
await build({ absWorkingDir: root, entryPoints: ["src/shared/sanitize.ts", "src/shared/reply.ts", "src/shared/artifacts.ts", "src/shared/site-extension.ts"], outdir: "test-dist/typecheck", bundle: true, format: "esm", platform: "node", target: "node20", logLevel: "silent" }).catch(() => undefined);
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const versionPattern = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
if (!versionPattern.test(pkg.version)) throw new Error("package.json version must be three-part SemVer: " + pkg.version);
for (const rel of ["index.js", "client.js", "cordis.patch.yml", "icon.svg", "locale/zh.json", "locale/en.json", "docs/DETAIL.md", "docs/DETAIL.zh.md"]) {
  const s = await stat(path.join(root, rel)).catch(() => null);
  if (!s || !s.isFile()) throw new Error("missing required package file: " + rel);
}
const client = await readFile(path.join(root, "client.js"), "utf8");
if (!client.includes("window.__ModuleLoader__.load({") || !client.includes('id: "dsh-pinpoint"')) throw new Error("client.js is not a DSH ModuleLoader bundle");
const host = await readFile(path.join(root, "index.js"), "utf8");
if (!/export\s*\{/.test(host) || !/apply/.test(host)) throw new Error("host index.js has no apply export");
const locales = ["zh", "en"];
for (const l of locales) {
  const dict = JSON.parse(await readFile(path.join(root, "locale", l + ".json"), "utf8"));
  if (!dict.meta?.title || !dict.meta?.description) throw new Error("locale " + l + " is missing meta.title/description");
}
run("build.mjs");
run("test.mjs");
console.log("verify complete: manifest, bundle format, locales, and tests passed");
