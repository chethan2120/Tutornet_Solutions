// Serves the finished build in out/ the way the live host does: ready-made pages, compressed and
// cached. Use it to judge real page speed; `next dev` compiles pages as you open them.
// Run `npm run preview` to build and serve, or `npm start` to serve the last build.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = join(process.cwd(), "out");
const firstPort = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".xml": "application/xml", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".pdf": "application/pdf",
};
const compressible = new Set([".html", ".txt", ".js", ".css", ".json", ".xml", ".svg"]);
const zipped = new Map(); // path → { mtime, body }

if (!existsSync(join(root, "index.html"))) {
  console.error("No build found in out/. Run `npm run preview` (or `npm run build` first).");
  process.exit(1);
}

const isFile = (p) => existsSync(p) && statSync(p).isFile();

const server = createServer((req, res) => {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  let file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403).end();
    return;
  }
  let status = 200;
  if (!isFile(file)) {
    if (!path.endsWith("/") && isFile(join(file, "index.html"))) {
      // Built from the resolved path, so "//host" can never become a redirect to another site.
      res.writeHead(308, { Location: `/${path.replace(/^[/\\]+/, "")}/` }).end();
      return;
    }
    file = join(file, "index.html");
    if (!isFile(file)) {
      file = join(root, "404.html");
      status = 404;
    }
  }

  const ext = extname(file);
  const mtime = statSync(file).mtimeMs;
  const headers = {
    "Content-Type": types[ext] ?? "application/octet-stream",
    "Cache-Control": path.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache",
    ETag: `"${mtime.toString(36)}"`,
    Vary: "Accept-Encoding",
  };
  if (status === 200 && req.headers["if-none-match"] === headers.ETag) {
    res.writeHead(304, headers).end();
    return;
  }
  let body;
  if (compressible.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
    const hit = zipped.get(file);
    body = hit?.mtime === mtime ? hit.body : gzipSync(readFileSync(file));
    zipped.set(file, { mtime, body });
    headers["Content-Encoding"] = "gzip";
  } else body = readFileSync(file);
  res.writeHead(status, { ...headers, "Content-Length": body.length });
  res.end(req.method === "HEAD" ? undefined : body);
});

// If the port is taken (a dev server is often still running on 3000), use the next free one.
let port = firstPort;
server.on("error", (err) => {
  if (err.code !== "EADDRINUSE" || port >= firstPort + 20) throw err;
  server.listen(++port, "localhost");
});
server.on("listening", () => console.log(`\n  Site ready: http://localhost:${port}\n`));
server.listen(port, "localhost");
