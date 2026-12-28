/* Tiny local fixture server for macOS manual testing. Pure Node; no dependencies. */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "test", "fixtures");
const host = process.env.PINPOINT_FIXTURE_HOST || "127.0.0.1";
const port = Number(process.env.PINPOINT_FIXTURE_PORT || 4173);
const types = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".pdf": "application/pdf", ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation" };
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url || "/", "http://localhost").pathname);
    const rel = path.normalize(pathname).replace(/^([/\\])+/, "");
    const full = path.resolve(root, rel);
    if (!full.startsWith(root + path.sep) && full !== root) { res.writeHead(403); res.end("forbidden"); return; }
    const data = await readFile(full);
    res.writeHead(200, { "content-type": types[path.extname(full).toLowerCase()] || "application/octet-stream", "cache-control": "no-store" });
    res.end(data);
  } catch { res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }); res.end("not found"); }
}).listen(port, host, () => { console.log(`Pinpoint fixtures: http://${host}:${port}/browser/main.html`); });
