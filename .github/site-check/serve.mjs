// Local stand-in for Netlify: serves dist/ with clean URLs (/x -> x.html) and public/_redirects.
// Static files win over redirect rules, as on Netlify. Usage: node serve.mjs [port]
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("dist");
const port = Number(process.argv[2] || 8787);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".mp4": "video/mp4", ".woff2": "font/woff2" };
const redirectsFile = join(root, "_redirects");
const rules = (existsSync(redirectsFile) ? readFileSync(redirectsFile, "utf8") : "")
  .split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
  .map((l) => { const [from, to, status = "301"] = l.split(/\s+/); return { from, to, status: parseInt(status, 10) }; });

function file(path) {
  for (const p of [path, `${path}.html`, join(path, "index.html")]) {
    const f = join(root, p);
    if (f.startsWith(root + sep) && existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}
function send(res, f, status = 200) {
  res.writeHead(status, { "content-type": types[extname(f)] ?? "application/octet-stream" });
  res.end(readFileSync(f));
}

createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  const hit = file(path);
  if (hit) return send(res, hit);
  for (const r of rules) {
    const splat = r.from.endsWith("/*") ? r.from.slice(0, -1) : null;
    if (splat ? !path.startsWith(splat) : path !== r.from) continue;
    const to = splat ? r.to.replace(":splat", path.slice(splat.length)) : r.to;
    if (r.status === 200) { const f = file(to); if (f) return send(res, f); break; }
    res.writeHead(r.status, { location: to }).end(); return;
  }
  res.writeHead(404).end("Not found");
}).listen(port, "127.0.0.1");
