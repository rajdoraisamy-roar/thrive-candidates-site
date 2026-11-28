// Multi-page build: renders every page in PAGES with its own content file.
// Design lives in src/. Content lives in content/. Pages CMS edits content only.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import nunjucks from "nunjucks";

const ROOT = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const DIST = join(ROOT, "dist");
const SITE = JSON.parse(readFileSync(join(ROOT, "content", "site.json"), "utf8"));

// Manifest: slug -> template. slug "" is the home page. Order sets nav order.
const PAGES = [
  { slug: "",            template: "home.njk",    file: "home.json" },
  { slug: "program",     template: "program.njk", file: "program.json" },
  { slug: "record",      template: "record.njk",  file: "record.json" },
  { slug: "apply",       template: "apply.njk",   file: "apply.json" },
  { slug: "faq",         template: "faq.njk",     file: "faq.json" }
];

nunjucks.configure(join(ROOT, "src"), { autoescape: true, noCache: true });

mkdirSync(DIST, { recursive: true });
const built = [];

for (const p of PAGES) {
  const page = JSON.parse(readFileSync(join(ROOT, "content", "pages", p.file), "utf8"));
  const depth = p.slug === "" ? 0 : 1;
  const ctx = {
    ...SITE,
    ...page,
    page: { ...page, slug: p.slug, path: p.slug === "" ? "" : p.slug + "/" },
    root: "../".repeat(depth)
  };
  const html = nunjucks.render(p.template, ctx);
  const outDir = p.slug === "" ? DIST : join(DIST, p.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  built.push(`${p.slug || "/"} (${html.length.toLocaleString()} bytes)`);
}

cpSync(join(ROOT, "src", "style.css"), join(DIST, "style.css"));
const assets = join(ROOT, "assets");
if (existsSync(assets)) {
  mkdirSync(join(DIST, "assets"), { recursive: true });
  cpSync(assets, join(DIST, "assets"), { recursive: true });
}

console.log(`Built ${built.length} pages:`);
for (const b of built) console.log("  " + b);
