import type { MetadataRoute } from "next";
import { getIndexablePosts, categorySlug } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const SITE_UPDATED_AT = new Date("2026-11-12");

// Pages changed after SITE_UPDATED_AT. Add a route here with the date you change it,
// so the sitemap tells Google which pages are actually new.
const ROUTE_UPDATED_AT: Record<string, string> = {
  "/feeld-alternative": "2026-12-15",
  "/vely-app": "2026-12-18",
  "/app-for-couples-looking-for-a-third": "2026-12-19",
  "/3fun-alternative": "2026-12-15",
  "/nymph-alternative": "2026-12-15",
  "/blog/best-feeld-3fun-nymph-alternatives": "2026-12-15",
  "/dating-app-for-couples-in-us": "2026-12-15",
  "/dating-app-for-couples-in-uk": "2026-12-15",
  "/dating-app-for-couples-in-canada": "2026-12-15",
  "/dating-app-for-couples-in-australia": "2026-12-15",
  "/dating-app-for-singles-in-uk": "2026-12-15",
  "/dating-app-for-singles-in-canada": "2026-12-15",
  "/dating-app-for-singles-in-australia": "2026-12-15",
  "/dating-app-for-singles-in-philippines": "2026-12-04",
  "/best-dating-app-in-india": "2026-12-04",
  "/dating-app-for-married-couples": "2026-12-04",
};
const updatedAt = (route: string) =>
  ROUTE_UPDATED_AT[route] ? new Date(ROUTE_UPDATED_AT[route]) : SITE_UPDATED_AT;

const staticRoutes = [
  "",
  "/about",
  "/safety",
  "/support",
  "/privacy",
  "/terms",
  "/delete-account",
  "/child-safety",
  "/socials",
];

const seoRoutes = [
  "/vely-app",
  "/app-for-couples-looking-for-a-third",
  "/best-dating-app-in-india",
  "/dating-app-for-couples",
  "/dating-app-for-singles-in-india",
  "/safe-dating-app-for-women",
  "/safe-dating-app-in-india",
  "/dating-tips-for-introverts",
  // New pages
  "/open-minded-dating-app",
  "/couples-dating-app",
  "/dating-app-for-couples-in-us",
  "/dating-app-for-singles-in-us",
  "/dating-app-for-couples-in-uk",
  "/dating-app-for-singles-in-uk",
  "/dating-app-for-couples-in-canada",
  "/dating-app-for-singles-in-canada",
  "/singles-and-couples-dating-app",
  "/dating-app-for-couples-in-australia",
  "/dating-app-for-singles-in-australia",
  "/dating-app-for-couples-in-philippines",
  "/dating-app-for-singles-in-philippines",
  "/dating-app-for-couples-in-ghana",
  "/dating-app-for-singles-in-ghana",
  "/dating-app-for-couples-in-india",
  "/dating-app-for-married-couples",
  "/dating-app-for-30-plus-singles",
  // Competitor comparison pages
  "/feeld-alternative",
  "/3fun-alternative",
  "/nymph-alternative",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const static_: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route === "" ? "/" : route + "/"}`,
    lastModified: SITE_UPDATED_AT,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const seo: MetadataRoute.Sitemap = seoRoutes.map((route) => ({
    url: `${SITE_URL}${route === "" ? "/" : route + "/"}`,
    lastModified: updatedAt(route),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Blog index
  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog/`,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // Individual blog posts — dynamically sourced from content/blog/
  const posts = getIndexablePosts();
  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: ROUTE_UPDATED_AT[`/blog/${post.slug}`]
      ? new Date(ROUTE_UPDATED_AT[`/blog/${post.slug}`])
      : new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const blogCategories: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${SITE_URL}/blog/category/${categorySlug(c)}/`,
    lastModified: SITE_UPDATED_AT,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...static_, ...seo, ...blogIndex, ...blogCategories, ...blogPosts];
}

