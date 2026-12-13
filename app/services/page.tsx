import type { Metadata } from "next";
import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "I offer full-stack web development (Next.js + FastAPI), AI-integrated applications, complete SEO (technical, on-page, and content), and WordPress development. Here's how I help clients ship.",
  alternates: { canonical: "/services" },
};

type ServiceCard = {
  id: string;
  title: string;
  desc: string;
  bullets: [string, string, string];
  tags: string[];
};

const SERVICES: ServiceCard[] = [
  {
    id: "custom-web-apps",
    title: "Custom web apps",
    desc: "A complete Next.js and FastAPI product: responsive UI, typed API, PostgreSQL, and Docker deployment — built to scale and safe to refactor six months from now.",
    bullets: [
      "Typed end-to-end from schema to component",
      "Core Web Vitals–optimised frontend",
      "Containerised, documented deploy",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "TypeScript", "Docker"],
  },
  {
    id: "ai-agents",
    title: "AI agents",
    desc: "Goal-driven agents built on the OpenAI Agents SDK. Each ships with guardrails, a human-approval step for high-stakes actions, and an evaluation suite so you can trust the output.",
    bullets: [
      "OpenAI Agents SDK with multi-agent patterns",
      "Human-in-the-loop for risky decisions",
      "Evaluation suite so you can trust the output",
    ],
    tags: ["OpenAI Agents SDK", "Python", "FastAPI", "Guardrails"],
  },
  {
    id: "rag-chatbots",
    title: "RAG chatbots",
    desc: "Chatbots grounded in your own documents. Ingestion pipeline, vector search, and source-backed answers — no hallucinated facts.",
    bullets: [
      "Ingestion and chunking pipeline for your content",
      "Vector search with source citations in every answer",
      "Integrates into any existing stack via API",
    ],
    tags: ["RAG", "Vector Search", "OpenAI", "FastAPI", "PostgreSQL"],
  },
  {
    id: "workflow-automation",
    title: "Workflow automation",
    desc: "n8n workflows that connect your tools, sync your CRM, run AI steps in the middle, and alert you when something breaks.",
    bullets: [
      "n8n workflows with AI decision nodes",
      "CRM and third-party API sync",
      "Error monitoring and human escalation paths",
    ],
    tags: ["n8n", "API Integration", "AI Automation", "Webhooks"],
  },
  {
    id: "mvp-saas",
    title: "MVP and SaaS builds",
    desc: "Architecture and scoping first so you don't pay to rebuild. Auth, role-based access, Docker deploys, and a codebase any developer can extend.",
    bullets: [
      "Architecture review before writing a line of code",
      "Auth, role-based access, subscription hooks",
      "Docker + CI deploy with handover docs",
    ],
    tags: ["Next.js", "FastAPI", "Docker", "Auth", "PostgreSQL"],
  },
  {
    id: "wordpress-sites",
    title: "WordPress sites",
    desc: "Responsive, SEO-ready WordPress sites built to be maintained by the owner — not locked to a developer for every small change.",
    bullets: [
      "Custom theme or page-builder setup",
      "On-page SEO and Core Web Vitals tuning",
      "Full handover with editing guide",
    ],
    tags: ["WordPress", "PHP", "CSS3", "On-page SEO"],
  },
];

const HOW = [
  {
    n: "01",
    title: "Tell me the goal",
    body: "Send a short message about what you're building and who it's for. No form, no questionnaire — a paragraph is enough.",
  },
  {
    n: "02",
    title: "Align on scope",
    body: "We agree on the goal, the users, and what done looks like before any code. No surprises later.",
  },
  {
    n: "03",
    title: "Build in releases",
    body: "Small, reviewable releases every week to a staging URL. Real software to look at, not mockups or slide decks.",
  },
  {
    n: "04",
    title: "Ship and iterate",
    body: "Deploy, monitor live usage, then improve from actual feedback. Launch is the beginning of the feedback loop, not the end.",
  },
];

const GOOD_FIT = [
  "You have a real problem to solve — not just an app to tick a box.",
  "You want one developer who owns the interface, the API and the data.",
  "You'd rather see working software than a deck of wireframes.",
];

const FAQ = [
  {
    q: "Do you work with international clients?",
    a: "Yes — I'm based in Karachi but work with clients worldwide. Everything is async-friendly and timezone-flexible.",
  },
  {
    q: "What's your stack?",
    a: "Next.js, FastAPI, PostgreSQL and TypeScript for web apps. OpenAI Agents SDK and n8n for AI and automation. Docker and GitHub Actions for deploys.",
  },
  {
    q: "Can you add AI to an existing product?",
    a: "In most cases, yes. I add AI via API so the parts of your stack that are already working don't need to change.",
  },
  {
    q: "How do we start?",
    a: "Head to the contact page and describe what you're building, who it's for, and what you've tried already. That's enough to have a useful first conversation.",
  },
];

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    className="flex-shrink-0 mt-0.5"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    style={{ color: "var(--a)" }}
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function ServicesPage() {
  const serviceSchemas = SERVICES.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.desc,
    serviceType: s.title,
    url: `${SITE_URL}/services#${s.id}`,
    areaServed: "Worldwide",
    provider: {
      "@type": "Person",
      name: SITE.name,
      url: SITE_URL,
    },
  }));

  return (
    <PageFrame>
      <JsonLd data={serviceSchemas} />

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <PageHeader
          eyebrow="Services"
          title={<>How I can help.</>}
          lead="From a landing page to a tool-using AI agent. You get one developer who owns the interface, the API and the intelligence."
        />

        {/* Service cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} id={s.id} delay={i * 80} className="scroll-mt-28">
              <Tilt className="h-full flex flex-col gap-5">
                <h2 className="font-display text-xl font-bold text-ink">{s.title}</h2>
                <p className="font-body text-sm text-mute leading-relaxed flex-1">{s.desc}</p>
                <ul className="space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 font-body text-sm text-mute">
                      <CheckIcon />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: "1px solid var(--line)" }}>
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        {/* How we'll work */}
        <div className="mt-24" style={{ borderTop: "1px solid var(--line)", paddingTop: "5rem" }}>
          <Reveal className="mb-12 max-w-xl">
            <p
              className="font-mono text-xs tracking-[0.3em] uppercase mb-4"
              style={{ color: "var(--a)" }}
            >
              The process
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              How we&apos;ll work
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW.map((step, i) => (
              <Reveal key={step.n} delay={i * 100}>
                <Tilt className="h-full">
                  <div className="flex flex-col h-full gap-4">
                    <span
                      className="font-mono text-4xl font-bold leading-none"
                      style={{ color: "var(--a)", opacity: 0.5 }}
                      aria-hidden="true"
                    >
                      {step.n}
                    </span>
                    <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                    <p className="font-body text-sm text-mute leading-relaxed flex-1">{step.body}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>

        {/* A good fit if */}
        <Reveal className="mt-20">
          <div className="glass p-8 md:p-10 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-ink mb-7">A good fit if&hellip;</h2>
            <ul className="space-y-4">
              {GOOD_FIT.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-mute leading-relaxed">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* FAQ */}
        <div className="mt-20">
          <Reveal className="mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
              Common questions
            </h2>
          </Reveal>
          <div className="space-y-4 max-w-3xl">
            {FAQ.map((item) => (
              <Reveal key={item.q}>
                <details className="glass group">
                  <summary
                    className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex justify-between items-center gap-4 p-6"
                    style={{ userSelect: "none" }}
                  >
                    <span className="font-display text-base font-bold text-ink">{item.q}</span>
                    <span
                      className="font-mono text-mute flex-shrink-0 text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p
                    className="font-body text-sm text-mute leading-relaxed px-6 pb-6 pt-0"
                    style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem", marginTop: "-0.25rem" }}
                  >
                    {item.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Reveal className="mt-24">
          <div
            className="rounded-2xl p-10 md:p-14 text-center"
            style={{ background: "var(--glass)", border: "1px solid var(--a)", opacity: 1 }}
          >
            <p
              className="font-mono text-xs tracking-[0.3em] uppercase mb-6"
              style={{ color: "var(--a)" }}
            >
              Get started
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">
              Have something to build?
            </h2>
            <p className="font-body text-mute max-w-md mx-auto mb-8 leading-relaxed">
              Tell me what you&apos;re working on and I&apos;ll tell you honestly how I can help.
            </p>
            <Link href="/contact" className="btn btn-p inline-flex items-center gap-3">
              Start a conversation
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageFrame>
  );
}
