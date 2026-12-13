import type { Metadata } from "next";
import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { getAllPosts, formatDate } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "I write about full-stack development, Next.js, FastAPI, PostgreSQL, AI integration, and SEO — practical, first-person guides from real projects.",
  alternates: { canonical: "/blog" },
};

const ArrowIcon = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Hamza Bhatti — Blog",
    url: `${SITE_URL}/blog`,
    author: { "@type": "Person", name: SITE.name, url: SITE_URL },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      url: `${SITE_URL}/blog/${p.slug}`,
    })),
  };

  return (
    <PageFrame>
      <JsonLd data={blogSchema} />

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <PageHeader
          eyebrow="Blog"
          title={<>Notes from the build.</>}
          lead={
            <>
              I write about the things I actually work on — full-stack architecture, AI
              integration, PostgreSQL, and the SEO that most developers skip. Practical,
              first-person, and drawn from real projects.
            </>
          }
        />

        <ul className="mt-14 space-y-5" role="list">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 60}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block"
                  style={{ textDecoration: "none" }}
                >
                  <div className="glass transition-all group-hover:shadow-[0_26px_54px_-22px_var(--a)]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute mb-3">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-snug transition-colors group-hover:text-a">
                      {post.title}
                    </h2>

                    <p className="font-body text-mute mt-3 leading-relaxed max-w-2xl">
                      {post.description}
                    </p>

                    {post.tags.length > 0 && (
                      <ul className="flex flex-wrap gap-2 mt-5" role="list">
                        {post.tags.map((tag) => (
                          <li key={tag} className="tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs mt-5 transition-all group-hover:gap-2.5"
                      style={{ color: "var(--a)" }}
                    >
                      Read article
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}
