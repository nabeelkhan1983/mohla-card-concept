// Folds the Vite build into one self-contained page: ../docs/index.html
// (served by GitHub Pages) and a copy at ../Mohla-Card.html.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(app, "dist");
const docs = join(app, "..", "docs");
const read = (path) => readFileSync(join(dist, path), "utf8");
const types = { woff2: "font/woff2", png: "image/png" };

let html = read("index.html");

const script = /src="\.\/(assets\/[^"]+\.js)"/.exec(html)[1];
const style = /href="\.\/(assets\/[^"]+\.css)"/.exec(html)[1];
// The script moves to the end of <body>.
html = html.replace(/\s*<script type="module"[^>]*><\/script>/, "");

const css = read(style).replace(/url\((\.{1,2}\/[^)]+)\)/g, (_, url) => {
  const data = readFileSync(join(dist, dirname(style), url)).toString("base64");
  return `url(data:${types[url.split(".").pop()]};base64,${data})`;
});
const js = read(script).replace(/<\/script/gi, "<\\/script");

// Replacement functions, so "$" sequences in the bundle are copied literally.
html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);
html = html.replace("</body>", () => `<script type="module">${js}</script>\n  </body>`);

if (/(src|href)="\.\/assets/.test(html)) throw new Error("An asset was not inlined");

mkdirSync(docs, { recursive: true });
writeFileSync(join(docs, "index.html"), html);
writeFileSync(join(app, "..", "Mohla-Card.html"), html);
copyFileSync(join(dist, "Instrument-Sans-LICENSE.txt"), join(docs, "Instrument-Sans-LICENSE.txt"));
console.log(`docs/index.html  ${(Buffer.byteLength(html) / 1048576).toFixed(1)} MB`);
