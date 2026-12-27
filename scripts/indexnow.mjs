// Tell Bing (and other IndexNow engines) which pages changed, right after a deploy.
// Sends the sitemap URLs whose <lastmod> date is within the last DAYS days, so
// unchanged pages aren't resubmitted on every push. Dates are compared as whole
// UTC days: lastmod is midnight, so a time-based cutoff skipped pages changed
// DAYS days ago (the 2026-12-27 deploy sent nothing for pages dated 2026-12-24).
// Usage: node scripts/indexnow.mjs   (run by deploy-pages.yml after deploy)
const SITE = "https://joinvely.com";
const KEY = process.env.INDEXNOW_KEY;
const DAYS = Number(process.env.INDEXNOW_DAYS || 7);

if (!KEY) {
  console.log("INDEXNOW_KEY not set, skipping");
  process.exit(0);
}

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const cutoffDay = new Date(Date.now() - DAYS * 86400000).toISOString().slice(0, 10);
const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, block]) => ({
    loc: block.match(/<loc>(.*?)<\/loc>/)?.[1],
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  }))
  .filter(({ loc, lastmod }) => loc && lastmod && lastmod.slice(0, 10) >= cutoffDay)
  .map(({ loc }) => loc);

if (urls.length === 0) {
  console.log("No pages changed in the last", DAYS, "days");
  process.exit(0);
}

if (process.env.DRY_RUN) {
  urls.forEach((u) => console.log(" ", u));
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "joinvely.com",
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URL(s)`);
urls.forEach((u) => console.log(" ", u));
// 200/202 = accepted. Don't fail the deploy over IndexNow.
