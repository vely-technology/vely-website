// Old blog URLs that Google still crawls but no longer exist (they returned 404).
// GitHub Pages can't send server redirects, so this writes a small page at each
// old URL that redirects (meta refresh + canonical) to the closest current post.
// Run after adding to the map: `node scripts/legacy-blog-redirects.mjs`, then commit public/blog/.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://joinvely.com";
const MAP = {
  "app-feature-utilization": "how-mutual-matching-works",
  "bio-prompts-answers": "best-dating-app-bio-examples",
  "conversation-flow-tips": "how-to-start-a-conversation-on-dating-apps",
  "date-planning-guide": "best-first-date-ideas-in-india",
  "dating-after-breakup": "dating-goals-clarity",
  "dating-app-retention": "",
  "dating-identity": "dating-goals-clarity",
  "dating-journal-benefits": "dating-goals-clarity",
  "dating-multiple-people": "what-is-enm-ethical-non-monogamy",
  "dating-trends-2026": "online-dating-in-india-2026",
  "dating-with-anxiety": "when-to-meet-in-person",
  "dealbreakers-identification": "red-flags-in-online-dating",
  "emotional-intimacy-steps": "green-flags-in-relationships",
  "finding-community-couples": "dating-app-for-couples-guide",
  "first-message-templates": "how-to-start-a-conversation-on-dating-apps",
  "follow-up-text-guide": "what-to-text-after-a-first-date",
  "gen-z-dating-habits": "online-dating-in-india-2026",
  "growing-together-apart": "long-distance-relationship-tips",
  "identifying-catfish": "how-to-avoid-dating-app-scams",
  "international-dating-trends": "online-dating-in-india-2026",
  "jealousy-management": "how-do-throuples-handle-jealousy",
  "moving-abroad-single": "dating-after-moving-to-a-new-city",
  "niche-dating-apps-growth": "best-open-minded-dating-apps-2026",
  "platonic-intimacy": "green-flags-in-relationships",
  "profile-photo-guide": "how-to-write-a-good-dating-profile",
  "profile-verification-benefits": "how-mutual-matching-makes-dating-apps-safer",
  "relationship-check-ins": "green-flags-in-relationships",
  "relationship-maintenance": "green-flags-in-relationships",
  "reporting-harassment": "dating-app-safety-checklist",
  "safe-word-system": "how-to-set-boundaries-in-a-throuple",
  "seasonal-dating-patterns": "online-dating-in-india-2026",
  "shared-hobbies-couples": "dating-app-for-couples-guide",
  "unmatching-etiquette": "dating-apps-without-unsolicited-messages",
  "vely-success-stories": "",
  "vely-vs-other-apps": "best-feeld-3fun-nymph-alternatives",
  "when-to-delete-apps": "dating-goals-clarity",
  "work-life-dating-balance": "dating-goals-clarity",
  "work-life-dating-balance2": "dating-goals-clarity",
};

for (const [oldSlug, target] of Object.entries(MAP)) {
  const url = `${SITE}/blog/${target ? `${target}/` : ""}`;
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>Moved | Vely</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
</head><body>
<p>This article has moved. <a href="${url}">Continue to the new page</a>.</p>
</body></html>
`;
  const dir = join("public", "blog", oldSlug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}
console.log(`Wrote ${Object.keys(MAP).length} redirect pages`);
