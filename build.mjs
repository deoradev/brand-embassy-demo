/* Brand Embassy: page builder. Run `node build.mjs`. No installs needed.
   Reads src/ + data/, writes plain .html files that work on any host.
   Run it after editing anything in src/, or after adding/removing a product.
   Price changes in data/products.js do NOT need a rebuild (the page updates itself). */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
await import("./data/products.js");
await import("./data/store.js");
const { default: layout } = await import("./src/layout/theme.mjs");
const { default: pages } = await import("./src/pages/index.mjs");
const { default: ASSET_DATA } = await import("./src/snippets/assets-data.mjs");

// Cache-busting: every asset gets ?v=<hash of its content>, so a changed file is always re-downloaded.
const seen = {};
const v = (file) => (seen[file] ??= crypto.createHash("sha1").update(fs.readFileSync(path.join(root, file))).digest("hex").slice(0, 8));

fs.rmSync(path.join(root, "products"), { recursive: true, force: true });
let n = 0;
for (const page of pages()) {
  const rel = "../".repeat(page.file.split("/").length - 1);
  const asset = (file) => ASSET_DATA[file] || `${rel}${file}?v=${v(file)}`;
  const ctx = { ...page, rel, asset, store: globalThis.BE_STORE, products: globalThis.BE_PRODUCTS };
  const out = path.join(root, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, layout(ctx).replace(/\n\s*\n+/g, "\n"));
  n++;
}
console.log(`Built ${n} pages.`);
