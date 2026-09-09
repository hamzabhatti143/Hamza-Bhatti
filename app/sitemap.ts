import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

// Per-page "last content update" dates. Google ignores <lastmod> when every URL
// carries the same build timestamp, so each static route gets a real date that
// reflects when its content actually changed — bump the relevant entry whenever you
// meaningfully edit a page. Data-driven routes derive their date from content: /blog
// uses the newest post, and each /blog/[slug] uses that post's own frontmatter date.
const contentUpdated: Record<string, string> = {
  "/":         "2026-07-22",
  "/about":    "2026-07-22",
  "/projects": "2026-07-22",
  "/services": "2026-09-09", // rewritten with specific, project-referenced service copy
  "/contact":  "2026-09-09", // added the "What happens after you reach out" section
  "/resume":   "2026-07-23", // rewritten with unique metadata, headings, and CTA
};

// Dynamically includes every real, resolvable route plus one entry per blog post.
export default function sitemap(): MetadataRoute.Sitemap {
  // getAllPosts() returns posts sorted newest-first.
  const posts = getAllPosts();

  // The /blog listing changes whenever a new post is published, so derive its lastmod
  // from the most recent post rather than pinning it.
  const blogUpdated = posts.length > 0 ? new Date(posts[0].date) : new Date(contentUpdated["/"]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`,         lastModified: new Date(contentUpdated["/"]),         changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE_URL}/about`,    lastModified: new Date(contentUpdated["/about"]),    changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/projects`, lastModified: new Date(contentUpdated["/projects"]), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services`, lastModified: new Date(contentUpdated["/services"]), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/resume`,   lastModified: new Date(contentUpdated["/resume"]),   changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`,  lastModified: new Date(contentUpdated["/contact"]),  changeFrequency: "yearly",  priority: 0.6 },
    { url: `${SITE_URL}/blog`,     lastModified: blogUpdated,                           changeFrequency: "weekly",  priority: 0.8 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
