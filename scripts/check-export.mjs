// Finishes the static export in out/, then fails the build if a page would return 403 on
// Hostinger: a page.html whose same-named folder has no index.html (what happens without
// trailingSlash: true).
import { copyFileSync, existsSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";

if (!existsSync("out/index.html")) {
  console.error("Export check failed. out/index.html is missing.");
  process.exit(1);
}

// Copied here rather than with `cp`, which does not exist in the Windows shell npm uses.
for (const f of [".htaccess", "vercel.json"]) copyFileSync(f, join("out", f));

// Build files change name whenever their content does, so browsers can keep them for a year.
writeFileSync("out/_next/static/.htaccess", '<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n');

// Links prefetch "__next.services.__PAGE__.txt", but a build on Windows writes
// "__next.services/__PAGE__.txt". Without this every prefetch is a 404 and every click waits.
const all = readdirSync("out", { recursive: true }).map(String);
const segmentDirs = all.filter((f) => basename(f).startsWith("__next.") && statSync(join("out", f)).isDirectory());
for (const d of segmentDirs) {
  const dir = join("out", d);
  for (const f of readdirSync(dir, { recursive: true }).map(String)) {
    if (statSync(join(dir, f)).isFile()) renameSync(join(dir, f), join(dirname(dir), `${basename(dir)}.${f.replace(/[\\/]/g, ".")}`));
  }
  rmSync(dir, { recursive: true });
}

const files = readdirSync("out", { recursive: true }).map(String);
const broken = files.filter((f) => {
  const dir = join("out", f.replace(/\.html$/, ""));
  return f.endsWith(".html") && existsSync(dir) && !existsSync(join(dir, "index.html"));
});
if (broken.length) {
  console.error("Export check failed. These pages would return 403:", broken);
  process.exit(1);
}
console.log("Export check passed: no page folder is missing index.html.");
