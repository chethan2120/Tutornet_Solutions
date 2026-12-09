// Fails the build if a page would return 403 on Hostinger: a page.html whose
// same-named folder has no index.html (what happens without trailingSlash: true).
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync("out", { recursive: true }).map(String);
const broken = files.filter((f) => {
  const dir = join("out", f.replace(/\.html$/, ""));
  return f.endsWith(".html") && existsSync(dir) && !existsSync(join(dir, "index.html"));
});

if (!existsSync("out/index.html") || !existsSync("out/.htaccess") || broken.length) {
  console.error("Export check failed. out/ needs index.html and .htaccess, and these pages would return 403:", broken);
  process.exit(1);
}
console.log("Export check passed: no page folder is missing index.html.");
