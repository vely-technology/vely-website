import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Vely, the dating app for singles and couples",
};

type OpenGraphInput = { title?: string; description?: string; type?: string; url?: string };

/**
 * Completes a page's metadata so every page has full Open Graph and Twitter tags.
 *
 * In the App Router a page's `openGraph` object replaces the layout's completely (it is not
 * merged field by field), so a page that set only title/description/url lost og:type,
 * og:image and og:site_name, and a page with no `openGraph` inherited the homepage's og:url.
 * This keeps whatever the page sets (title, description, robots, keywords...) and fills in
 * the rest. og:url is always the page's canonical.
 */
export function pageMetadata(meta: Metadata): Metadata {
  const canonical = meta.alternates?.canonical;
  if (typeof canonical !== "string") {
    throw new Error(`pageMetadata: page "${String(meta.title)}" needs alternates.canonical`);
  }
  if (typeof meta.title !== "string" || typeof meta.description !== "string") {
    throw new Error(`pageMetadata: page "${canonical}" needs a plain title and description`);
  }
  const og = (meta.openGraph ?? {}) as OpenGraphInput;
  const title = og.title ?? `${meta.title} | Vely`;
  const description = og.description ?? meta.description;
  return {
    ...meta,
    openGraph: {
      type: "website",
      siteName: "Vely",
      ...meta.openGraph,
      title,
      description,
      url: canonical,
      images: [OG_IMAGE],
    } as Metadata["openGraph"],
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
