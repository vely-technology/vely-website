import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { getIndexablePosts, categorySlug, type PostCategory } from "@/lib/blog";
import { Icon } from "@/components/icons";
import { SITE_URL } from "@/lib/site";
import { BlogBrowser } from "@/components/blog-browser";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Dating Tips, Safety Guides & City Stories",
  description:
    "Advice, guides, and stories for singles and couples — from safety tips to city date ideas. The Vely blog covers connection, safety, and social discovery in India and beyond.",
  alternates: { canonical: `${SITE_URL}/blog/` },
  openGraph: {
    title: "Vely Blog — Tips for Singles & Couples",
    description: "Dating tips, safety guides, city stories, and more from the team behind Vely.",
    url: `${SITE_URL}/blog/`,
  },
});

const CATEGORIES: PostCategory[] = ["Couples", "Singles", "Safety", "City Guides", "Tips"];

const CATEGORY_DESCRIPTIONS: Record<PostCategory, string> = {
  Couples: "For couples exploring social discovery together",
  Singles: "For singles looking for real connections",
  Safety: "Staying safe online and in person",
  "City Guides": "Local guides for Indian cities",
  Tips: "Practical advice for better connections",
};

export default function BlogIndexPage() {
  const posts = getIndexablePosts();

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Vely Blog",
    description: "Dating tips, safety guides, and city stories from the Vely team.",
    url: `${SITE_URL}/blog/`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.publishedAt,
      author: { "@type": "Organization", name: p.author },
      url: `${SITE_URL}/blog/${p.slug}/`,
    })),
  };

  return (
    <main id="main-content">
      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="shell narrow">
          <span className="eyebrow">VELY BLOG</span>
          <h1>Connection, safety, and city life.</h1>
          <p>
            Guides for singles and couples navigating social discovery in India
            and beyond — from choosing a safe app to the best date spots in your city.
          </p>
        </div>
      </section>

      {/* ── Category strips ── */}
      <section className="section">
        <div className="shell">
          <BlogBrowser posts={posts} />
        </div>
      </section>

      {/* ── Category overview ── */}
      <section className="section section--tinted">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE COVER</span>
            <h2>Something for every reader.</h2>
          </div>
          <div className="blog-topics-grid">
            {CATEGORIES.map((cat) => (
              <Link key={cat} href={`/blog/category/${categorySlug(cat)}/`} className="blog-topic-card">
                <strong>{cat}</strong>
                <p>{CATEGORY_DESCRIPTIONS[cat]}</p>
              </Link>
            ))}
          </div>
          <div className="blog-discovery-links">
            <span className="eyebrow">EXPLORE VELY</span>
            <div className="inline-actions">
              <Link className="text-link" href="/dating-app-for-couples/">Dating app for couples <Icon name="arrow" size={16} /></Link>
              <Link className="text-link" href="/dating-app-for-singles-in-india/">Dating app for singles <Icon name="arrow" size={16} /></Link>
              <Link className="text-link" href="/open-minded-dating-app/">Open-minded dating <Icon name="arrow" size={16} /></Link>
              <Link className="text-link" href="/safe-dating-app-for-women/">Safe dating <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
    </main>
  );
}

