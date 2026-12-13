#!/usr/bin/env node
/**
 * Package dist/cvt/ as a standalone site at dist-cvt/ for cvt.co.ug.
 * Run after: PUBLIC_CVT_BASE= PUBLIC_SITE_URL=https://cvt.co.ug npm run build
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const out = join(root, "dist-cvt");
const cvtSrc = join(dist, "cvt");

if (!existsSync(cvtSrc)) {
  console.error("Missing dist/cvt — run npm run build first");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(cvtSrc, out, { recursive: true });

for (const item of ["_astro", "favicon.svg", "favicon.png", "favicon.ico", "_headers"]) {
  const src = join(dist, item);
  if (existsSync(src)) {
    cpSync(src, join(out, item), { recursive: true });
  }
}

// Prefer CVT mark as PNG favicon when present under packaged assets
const packagedLogo = join(out, "logo.png");
const packagedFavicon = join(out, "favicon.png");
if (existsSync(packagedLogo) && !existsSync(packagedFavicon)) {
  cpSync(packagedLogo, packagedFavicon);
}

function rewriteHtml(html) {
  return html
    .replace(/href="\/cvt\//g, 'href="/')
    .replace(/href="\/cvt"/g, 'href="/"')
    .replace(/href="\/cvt#/g, 'href="/#')
    .replace(/src="\/cvt\//g, 'src="/')
    .replace(/https:\/\/cvt\.co\.ug\/cvt\/?/g, "https://cvt.co.ug/")
    .replace(/https:\/\/cvt\.co\.ug\/cvt\//g, "https://cvt.co.ug/")
    .replace(/content="https:\/\/jasilab\.net\/cvt/g, 'content="https://cvt.co.ug')
    .replace(/https:\/\/jasilab\.net\/cvt/g, "https://cvt.co.ug");
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".html")) {
      writeFileSync(path, rewriteHtml(readFileSync(path, "utf8")));
    }
  }
}

/** Collect URL paths for each index.html (e.g. /vision, /guides/insurance). */
function collectRoutes(dir, base = "") {
  const routes = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("_")) continue;
    const route = `${base}/${name}`;
    if (existsSync(join(path, "index.html"))) {
      routes.push(route);
    }
    routes.push(...collectRoutes(path, route));
  }
  return routes;
}

function writeRedirects(routes) {
  const lines = ["# cvt.co.ug — explicit HTML routes (non-trailing paths only)"];
  for (const route of routes.sort()) {
    lines.push(`${route} ${route}/index.html 200`);
  }
  writeFileSync(join(out, "_redirects"), `${lines.join("\n")}\n`);
}

const themeLabel = process.argv[2] ?? "default";
writeFileSync(join(out, ".cvt-build-theme"), `${themeLabel}\n`);

const indexHtml = readFileSync(join(out, "index.html"), "utf8");
if (!indexHtml.includes("CVT - Trust") && !indexHtml.includes("CVT — Trust")) {
  console.error("dist-cvt/index.html is not the CVT homepage — check build:cvt output");
  process.exit(1);
}
if (/HAY|CareHome|JasiLab — Research|Research · Products/i.test(indexHtml)) {
  console.error("dist-cvt/index.html contains JasiLab product content — wrong assets packaged");
  process.exit(1);
}

const routes = collectRoutes(out);
writeRedirects(routes);

const required = ["vision/index.html", "guides/index.html", "concepts/index.html", "map/index.html"];
for (const rel of required) {
  if (!existsSync(join(out, rel))) {
    console.error(`dist-cvt missing ${rel} — CVT build is incomplete`);
    process.exit(1);
  }
}

if (themeLabel === "superhuman" || themeLabel === "tesla") {
  if (!existsSync(join(out, "platform/index.html"))) {
    console.error(`dist-cvt missing platform/index.html for ${themeLabel} theme`);
    process.exit(1);
  }
  const platformHtml = readFileSync(join(out, "platform/index.html"), "utf8");
  if (/Redirecting to/i.test(platformHtml)) {
    console.error(`platform/index.html redirects — ${themeLabel} theme build misconfigured`);
    process.exit(1);
  }
  if (!existsSync(join(out, "tambla/index.html"))) {
    console.error(`dist-cvt missing tambla/index.html for ${themeLabel} theme`);
    process.exit(1);
  }
  const tamblaHtml = readFileSync(join(out, "tambla/index.html"), "utf8");
  if (/Redirecting to/i.test(tamblaHtml)) {
    console.error(`tambla/index.html redirects — ${themeLabel} theme build misconfigured`);
    process.exit(1);
  }
}

walk(out);

console.log(`Packaged CVT site → dist-cvt/ (${routes.length + 1} routes)`);
