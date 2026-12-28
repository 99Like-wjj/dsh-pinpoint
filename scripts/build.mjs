import { build, transform } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const watch = process.argv.includes("--watch");

/** Keep client JavaScript readable while minifying the CSS text embedded in the bundle. */
const minifyCssSource = {
  name: "minify-css-source",
  setup(pluginBuild) {
    pluginBuild.onLoad({ filter: /\.css$/ }, async (args) => {
      const source = await readFile(args.path, "utf8");
      const result = await transform(source, { loader: "css", minify: true, legalComments: "none" });
      return { contents: "export default " + JSON.stringify(result.code) + ";", loader: "js" };
    });
  },
};

async function buildHost() {
  const result = await build({
    absWorkingDir: root,
    entryPoints: ["src/host/index.ts"],
    outfile: "index.js",
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node20",
    packages: "bundle",
    external: ["node:*"],
    sourcemap: false,
    legalComments: "none",
    logLevel: "info",
    banner: { js: "/* dsh-pinpoint host bundle v" + pkg.version + " - built from src/host */" },
  });
  return result;
}

async function buildClient() {
  const result = await build({
    absWorkingDir: root,
    entryPoints: ["src/client/index.tsx"],
    outfile: "client.js",
    bundle: true,
    write: false,
    format: "cjs",
    platform: "browser",
    target: "es2020",
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
    external: ["react", "react-dom"],
    plugins: [minifyCssSource],
    sourcemap: false,
    legalComments: "none",
    logLevel: "info",
    banner: { js: "/* dsh-pinpoint client bundle v" + pkg.version + " */" },
  });
  const code = result.outputFiles[0].text;
  const wrapped = [
    "/* dsh-pinpoint client bundle v" + pkg.version + ". React is provided by the DSH host module table. */",
    "window.__ModuleLoader__.load({",
    '  id: "dsh-pinpoint",',
    "  factory(require) {",
    "    const module = { exports: {} };",
    "    const exports = module.exports;",
    code,
    "    return module.exports;",
    "  },",
    "});",
    "",
  ].join("\n");
  await writeFile(path.join(root, "client.js"), wrapped, "utf8");
  return result;
}

await mkdir(root, { recursive: true });
await Promise.all([buildHost(), buildClient()]);
console.log("build complete: index.js, client.js (version " + pkg.version + ")");
if (watch) {
  const { watch: fsWatch } = await import("node:fs");
  let timer = null;
  fsWatch(path.join(root, "src"), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => { void Promise.all([buildHost(), buildClient()]).catch((e) => console.error(e)); }, 150);
  });
}
