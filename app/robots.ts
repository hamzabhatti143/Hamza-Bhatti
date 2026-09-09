import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Only /api and the /admin panel are disallowed. Every AI/LLM crawler is explicitly
// welcomed so this portfolio can be indexed and cited by LLM-powered search tools —
// and the `User-Agent: *` rule already allows any AI bot not named here.
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    // OpenAI
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    // Anthropic
    "ClaudeBot",
    "anthropic-ai",
    "Claude-Web",
    // Google (Gemini / Vertex training)
    "Google-Extended",
    // Common Crawl (feeds many LLMs)
    "CCBot",
    // Perplexity
    "PerplexityBot",
    "Perplexity-User",
    // Apple Intelligence
    "Applebot-Extended",
    // Amazon
    "Amazonbot",
    // ByteDance
    "Bytespider",
    // Cohere
    "cohere-ai",
    // Meta AI
    "FacebookBot",
    "Meta-ExternalAgent",
    // Others
    "Diffbot",
    "YouBot",
    "Timpibot",
    "Omgilibot",
    "ImagesiftBot",
    "DuckAssistBot",
  ];

  const disallow = ["/api/", "/admin"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
