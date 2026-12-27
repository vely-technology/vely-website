// SEO checks on the built site (run `npm run build` first, then `node scripts/check-seo-output.mjs`).
// Reads every page in out/ and fails if any of these is true:
// - a page is missing og:title, og:description, og:type, og:url, og:image or og:site_name
// - og:url differs from the canonical
// - a title is over 70 characters or a description is over 160
// - an indexable page has fewer than two dofollow links from other indexable pages
// - a sitemap URL is missing, noindex or non-canonical
// - a blog post's dateModified differs from its sitemap lastmod
// - /socials/ or a /blog/category/* page has lost its noindex
// Redirect pages (meta refresh) and the legacy public/*.html files are skipped.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const SITE = "https://joinvely.com";
const NOINDEX_REQUIRED = [/^\/socials\/$/, /^\/blog\/category\/[^/]+\/$/];

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function walk(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, found);
    else if (name === "index.html") found.push(p);
  }
  return found;
}

const meta = (html, attr, key) => {
  const re = new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`);
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};

const pages = new Map(); // path -> info
for (const file of walk(OUT)) {
  const html = readFileSync(file, "utf8");
  if (/http-equiv="refresh"/.test(html)) continue; // redirect stub
  const path = "/" + file.slice(OUT.length + 1).replace(/index\.html$/, "");
  const robots = meta(html, "name", "robots") ?? "";
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) ?? [])[1] ?? null;
  const links = new Set();
  for (const a of html.matchAll(/<a\b([^>]*)>/g)) {
    const attrs = a[1];
    const href = (attrs.match(/href="([^"]+)"/) ?? [])[1];
    if (!href || /rel="[^"]*nofollow/.test(attrs)) continue;
    let target = href.startsWith(SITE) ? href.slice(SITE.length) || "/" : href;
    if (!target.startsWith("/") || target.startsWith("//")) continue;
    target = target.split("#")[0].split("?")[0];
    if (target) links.add(target);
  }
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const dateModified = (ld.join("").match(/"dateModified":"([^"]+)"/) ?? [])[1] ?? null;
  pages.set(path, {
    html,
    robots,
    noindex: /noindex/.test(robots),
    canonical,
    links,
    dateModified,
    title: decode((html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? ""),
    description: meta(html, "name", "description"),
  });
}

const errors = [];
const fail = (path, msg) => errors.push(`${path}  ${msg}`);

// inbound dofollow links from other indexable pages
const inbound = new Map();
for (const [from, p] of pages) {
  if (p.noindex) continue;
  for (const to of p.links) {
    if (to === from) continue;
    if (!inbound.has(to)) inbound.set(to, new Set());
    inbound.get(to).add(from);
  }
}

for (const [path, p] of pages) {
  if (path === "/404/" || path === "/_not-found/") continue; // not real pages
  for (const key of ["og:title", "og:description", "og:type", "og:url", "og:image", "og:site_name"]) {
    if (!meta(p.html, "property", key)) fail(path, `missing ${key}`);
  }
  const ogUrl = meta(p.html, "property", "og:url");
  if (ogUrl && p.canonical && ogUrl !== p.canonical) fail(path, `og:url ${ogUrl} != canonical ${p.canonical}`);
  if (p.title.length > 70) fail(path, `title ${p.title.length} chars: ${p.title}`);
  if (p.description && p.description.length > 160) fail(path, `description ${p.description.length} chars`);
  if (NOINDEX_REQUIRED.some((re) => re.test(path)) && !p.noindex) fail(path, "lost its noindex");
  if (!p.noindex) {
    const n = inbound.get(path)?.size ?? 0;
    if (n < 2) fail(path, `only ${n} dofollow link(s) from other indexable pages`);
  }
}

// sitemap
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
for (const m of sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  const [, loc, lastmod] = m;
  const path = loc.slice(SITE.length) || "/";
  const p = pages.get(path);
  if (!p) { fail(path, "in sitemap but no page (404 or redirect)"); continue; }
  if (p.noindex) fail(path, "in sitemap but noindex");
  if (p.canonical !== loc) fail(path, `in sitemap but canonical is ${p.canonical}`);
  if (path.startsWith("/blog/") && p.dateModified && p.dateModified.slice(0, 10) !== lastmod.slice(0, 10)) {
    fail(path, `dateModified ${p.dateModified.slice(0, 10)} != sitemap lastmod ${lastmod.slice(0, 10)}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s) on ${pages.size} pages`);
  process.exit(1);
}
console.log(`SEO output checks passed on ${pages.size} pages`);
