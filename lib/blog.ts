import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export type PostCategory =
  | "Couples"
  | "Singles"
  | "Safety"
  | "City Guides"
  | "Tips";

export interface PostMeta {
  slug: string;
  title: string;
  /** Optional shorter <title> tag text; the visible H1 always uses `title`. */
  seoTitle?: string;
  description: string;
  /** Optional shorter meta description; the page itself shows `description`. */
  seoDescription?: string;
  publishedAt: string; // ISO date string, e.g. "2026-08-27"
  /** Date of the last real content edit, if any (from git history, never the build date). */
  updatedAt?: string;
  category: PostCategory;
  tags: string[];
  image: string;
  author: string;
  readingTime: number; // minutes
  wordCount: number;
  /** false for template-generated placeholder posts; served but noindexed and left out of listings and the sitemap */
  indexable: boolean;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function wordsPerMinute(text: string): number {
  return Math.max(1, Math.ceil(countWords(text) / 200));
}

// Posts produced by scripts/generate-blogs.js share this sentence and have no real content.
const PLACEHOLDER_MARKER = "This comprehensive guide explores the topic in depth";

function isIndexable(content: string): boolean {
  return !content.includes(PLACEHOLDER_MARKER) && countWords(content) >= 120;
}

const DEFAULT_COVER = "/blog/covers/default.jpg";

/** Use the post's cover only if the file actually exists under public/, else the default cover. */
function resolveImage(image: unknown): string {
  if (typeof image === "string" && image.startsWith("/")) {
    if (fs.existsSync(path.join(process.cwd(), "public", image))) return image;
  }
  return DEFAULT_COVER;
}

/** Frontmatter + body -> PostMeta. One place, so listings, posts and the sitemap agree. */
function toPostMeta(slug: string, data: Record<string, unknown>, content: string): PostMeta {
  const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
  return {
    slug,
    title: text(data.title) ?? "Untitled",
    seoTitle: text(data.seoTitle),
    description: text(data.description) ?? "",
    seoDescription: text(data.seoDescription),
    publishedAt: text(data.publishedAt) ?? "2026-01-01",
    updatedAt: text(data.updatedAt),
    category: (data.category as PostCategory) ?? "Tips",
    tags: Array.isArray(data.tags) ? data.tags : [],
    image: resolveImage(data.image),
    author: text(data.author) ?? "Vely Team",
    readingTime: wordsPerMinute(content),
    wordCount: countWords(content),
    indexable: isIndexable(content),
  };
}

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));

  const posts: PostMeta[] = files.map((filename) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
    const { data, content } = matter(raw);

    return toPostMeta(slugFromFilename(filename), data, content);
  });

  // Sort newest first
  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const extensions = ["mdx", "md"];
  let filePath: string | null = null;

  for (const ext of extensions) {
    const candidate = path.join(POSTS_DIR, `${slug}.${ext}`);
    if (fs.existsSync(candidate)) {
      filePath = candidate;
      break;
    }
  }

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  const contentHtml = processed.toString();

  return { ...toPostMeta(slug, data, content), contentHtml };
}

/** Posts worth listing and indexing (excludes placeholder posts). */
export function getIndexablePosts(): PostMeta[] {
  return getAllPosts().filter((p) => p.indexable);
}

/** The one modified date for a post: schema dateModified, article:modified_time and sitemap lastmod. */
export function postModifiedAt(post: PostMeta): string {
  return post.updatedAt ?? post.publishedAt;
}

export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function getRelatedPosts(current: PostMeta, all: PostMeta[], limit = 3): PostMeta[] {
  const candidates = all.filter((p) => p.slug !== current.slug && p.indexable);

  // The posts just before and after this one in its category (oldest first, wrapping
  // round). Every post in a category of 3 or more is then picked by at least two
  // others, so no post depends on the noindex category pages for its links.
  const ring = all
    .filter((p) => p.indexable && p.category === current.category)
    .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt) || a.slug.localeCompare(b.slug));
  const picked: PostMeta[] = [];
  const i = ring.findIndex((p) => p.slug === current.slug);
  if (i >= 0 && ring.length >= 3) {
    for (const p of [ring[(i - 1 + ring.length) % ring.length], ring[(i + 1) % ring.length]]) {
      if (!picked.includes(p)) picked.push(p);
    }
  }

  // Fill the rest by score: shared category + shared tags.
  const scored = candidates
    .filter((p) => !picked.includes(p))
    .map((p) => {
      let score = 0;
      if (p.category === current.category) score += 3;
      current.tags.forEach((t) => { if (p.tags.includes(t)) score += 1; });
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.post);

  return [...picked, ...scored].slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
