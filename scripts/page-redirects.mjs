// Pages removed on purpose (merged into a stronger page). GitHub Pages can't send
// server redirects, so this writes a small page at each old URL that redirects
// (meta refresh + canonical) to the page that replaced it.
// Run after editing the map: `node scripts/page-redirects.mjs`, then commit public/.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://joinvely.com";
// old path (no slashes at the ends) -> new path (no slashes at the ends)
const MAP = {
  // Dec 2026: city pages were near-duplicates of their country page and earned
  // almost no clicks, so each now points to its country page.
  "dating-app-in-new-york-city": "dating-app-for-couples-in-us",
  "dating-app-in-san-francisco": "dating-app-for-couples-in-us",
  "dating-app-in-austin": "dating-app-for-couples-in-us",
  "dating-app-in-london": "dating-app-for-couples-in-uk",
  "dating-app-in-manchester": "dating-app-for-couples-in-uk",
  "dating-app-in-toronto": "dating-app-for-couples-in-canada",
  "dating-app-in-vancouver": "dating-app-for-couples-in-canada",
  "dating-app-in-sydney": "dating-app-for-couples-in-australia",
  "dating-app-in-melbourne": "dating-app-for-couples-in-australia",
  "dating-app-in-brisbane": "dating-app-for-couples-in-australia",
  "dating-app-in-perth": "dating-app-for-couples-in-australia",
  "dating-app-in-singapore": "dating-app-for-couples",
  "dating-app-in-thailand": "dating-app-for-couples",
  "dating-app-in-bangkok": "dating-app-for-couples",
  "dating-app-in-pattaya": "dating-app-for-couples",
  // Dec 2026: the Vely vs Feeld post was merged into the Feeld alternative page.
  "blog/vely-vs-feeld": "feeld-alternative",
  // 24 Dec 2026: one page per country. Each singles page shared most of its text with
  // the couples page for the same country, so the two were merged (Ghana the other way).
  "dating-app-for-singles-in-us": "dating-app-for-couples-in-us",
  "dating-app-for-singles-in-uk": "dating-app-for-couples-in-uk",
  "dating-app-for-singles-in-canada": "dating-app-for-couples-in-canada",
  "dating-app-for-singles-in-australia": "dating-app-for-couples-in-australia",
  "dating-app-for-singles-in-philippines": "dating-app-for-couples-in-philippines",
  "dating-app-for-couples-in-ghana": "dating-app-for-singles-in-ghana",
};

for (const [oldPath, target] of Object.entries(MAP)) {
  const url = `${SITE}/${target}/`;
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>Moved | Vely</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
</head><body>
<p>This page has moved. <a href="${url}">Continue to the new page</a>.</p>
</body></html>
`;
  const dir = join("public", ...oldPath.split("/"));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}
console.log(`Wrote ${Object.keys(MAP).length} redirect pages`);
