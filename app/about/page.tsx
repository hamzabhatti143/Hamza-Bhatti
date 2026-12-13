import type { Metadata } from "next";
import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import { getPortfolio } from "@/lib/getPortfolio";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "I'm Hamza Bhatti, a full-stack developer with complete SEO expertise based in Karachi, Pakistan. I build Next.js and FastAPI apps with PostgreSQL and integrate AI using the OpenAI Agents SDK and RAG systems.",
  alternates: { canonical: "/about" },
};

const knowsAbout = [
  "Next.js",
  "FastAPI",
  "PostgreSQL",
  "SEO",
  "AI Agents",
  "TypeScript",
  "Tailwind CSS",
  "RAG Systems",
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Full-Stack Developer & Agentic AI Developer",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/profile-pic.jpeg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout,
};

const HOW_I_WORK = [
  {
    title: "Types first",
    body: "No any. No optional fields that shouldn't be optional. TypeScript strictness catches bugs before they can reach staging.",
  },
  {
    title: "Accessible by default",
    body: "WCAG contrast, semantic HTML, focus states and screen-reader text from the start — not retrofitted before launch.",
  },
  {
    title: "Agents with guardrails",
    body: "Every autonomous action has a human-approval path for high-stakes decisions. Automation that's safe enough to run unsupervised.",
  },
  {
    title: "Small releases",
    body: "One working feature per week to staging. You review real software, not mockups. Surprises surface early.",
  },
];

export default async function AboutPage() {
  const { skillCategories, education, experiences } = await getPortfolio();

  const bbit = education.find((e) => e.institution.includes("Virtual University"));
  const pftp = education.find((e) => e.institution.includes("PFTP"));
  const govInit = education.find((e) => e.institution.includes("Governor"));
  const techCrime = experiences.find((e) => e.company === "Technical Crime");
  const n6n = experiences.find((e) => e.company === "N6N");

  type TimelineEntry = {
    type: "edu" | "work";
    title: string;
    org: string;
    period?: string;
    body: string;
  };

  const timeline: TimelineEntry[] = [
    bbit && { type: "edu", title: bbit.degree, org: bbit.institution, body: bbit.description },
    pftp && { type: "edu", title: pftp.degree, org: pftp.institution, body: pftp.description },
    techCrime && {
      type: "work",
      title: techCrime.role,
      org: techCrime.company,
      period: techCrime.period,
      body: techCrime.points[0],
    },
    govInit && {
      type: "edu",
      title: govInit.degree,
      org: govInit.institution,
      body: govInit.description,
    },
    n6n && {
      type: "work",
      title: n6n.role,
      org: n6n.company,
      period: n6n.period,
      body: n6n.points[2],
    },
  ].filter(Boolean) as TimelineEntry[];

  const aiGroup = skillCategories.find((c) => c.category === "AI & Modern Tech");
  const webSkills = skillCategories
    .filter((c) => ["Frontend", "Languages", "Frameworks & Tools"].includes(c.category))
    .flatMap((g) => g.skills);

  return (
    <PageFrame>
      <JsonLd data={personSchema} />

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <PageHeader eyebrow="About" title="About me" />

        {/* Pull quote */}
        <Reveal className="mt-10 mb-16">
          <blockquote
            className="font-display text-2xl md:text-3xl font-bold leading-snug pl-6"
            style={{ color: "var(--a)", borderLeft: "3px solid var(--a)" }}
          >
            &ldquo;I build things that hold up long after launch.&rdquo;
          </blockquote>
        </Reveal>

        {/* My story + Quick facts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Reveal className="lg:col-span-2">
            <Tilt className="h-full">
              <h2
                className="font-mono text-xs tracking-[0.3em] uppercase mb-5"
                style={{ color: "var(--a)" }}
              >
                My story
              </h2>
              <div className="space-y-4 font-body text-base leading-relaxed text-mute">
                <p>
                  I&apos;m based in Karachi. I started with the fundamentals — HTML, CSS, then
                  JavaScript and TypeScript — before moving into Next.js and shipping my first client
                  sites as a freelancer on Fiverr.
                </p>
                <p>
                  After building production interfaces at{" "}
                  <strong className="text-ink">Technical Crime</strong> and{" "}
                  <strong className="text-ink">N6N</strong>, I moved into agentic AI: agents built on
                  the OpenAI Agents SDK, RAG pipelines grounded in real data, and n8n workflows that
                  remove manual steps from client operations.
                </p>
                <p>
                  I&apos;ve placed{" "}
                  <strong className="text-ink">Top 10 at the Innovista Agentic AI Hackathon</strong>{" "}
                  and{" "}
                  <strong className="text-ink">Top 50 at Lablab AI</strong> among hundreds of global
                  participants. My own AI products run alongside freelance work.
                </p>
              </div>
            </Tilt>
          </Reveal>

          <Reveal>
            <Tilt className="h-full">
              <h2
                className="font-mono text-xs tracking-[0.3em] uppercase mb-5"
                style={{ color: "var(--a)" }}
              >
                Quick facts
              </h2>
              <dl className="space-y-5 font-body text-sm">
                {(
                  [
                    ["Location", "Karachi, Pakistan"],
                    ["Work", "Remote, worldwide"],
                    ["Stack", "Next.js · FastAPI · PostgreSQL · TypeScript"],
                    ["Daily tools", "Claude Code · Docker · Git"],
                  ] as const
                ).map(([dt, dd]) => (
                  <div key={dt}>
                    <dt
                      className="font-mono text-[10px] tracking-widest uppercase mb-1"
                      style={{ color: "var(--mute)" }}
                    >
                      {dt}
                    </dt>
                    <dd className="text-ink leading-snug">{dd}</dd>
                  </div>
                ))}
              </dl>
            </Tilt>
          </Reveal>
        </div>

        {/* How I work */}
        <div className="mt-20">
          <Reveal className="mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">How I work</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_I_WORK.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <Tilt className="h-full">
                  <h3 className="font-display text-lg font-bold text-ink mb-3">{card.title}</h3>
                  <p className="font-body text-sm text-mute leading-relaxed">{card.body}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Journey timeline */}
        <div className="mt-20">
          <Reveal className="mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">Journey</h2>
          </Reveal>

          <div className="relative">
            <div
              className="absolute top-0 bottom-0 left-[11px] w-px"
              style={{ background: "var(--line)" }}
              aria-hidden="true"
            />
            <div className="space-y-6 pl-10">
              {timeline.map((entry, i) => (
                <Reveal key={i} delay={i * 80} className="relative">
                  <span
                    className="absolute top-5 w-[23px] h-[23px] rounded-full border-2"
                    style={{
                      left: "calc(-2.5rem - 0px)",
                      background: "var(--bg)",
                      borderColor: entry.type === "work" ? "var(--a)" : "var(--mute)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="glass p-5">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                      <h3 className="font-display text-base font-bold text-ink">{entry.title}</h3>
                      <span className="font-mono text-xs text-mute">{entry.org}</span>
                      {entry.period && (
                        <span className="font-mono text-xs" style={{ color: "var(--a)" }}>
                          {entry.period}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-sm text-mute leading-relaxed">{entry.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Toolbox */}
        <div className="mt-20">
          <Reveal className="mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">Toolbox</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiGroup && (
              <Reveal>
                <div className="glass p-6">
                  <h3
                    className="font-mono text-xs tracking-[0.3em] uppercase mb-5"
                    style={{ color: "var(--a)" }}
                  >
                    AI and agents
                  </h3>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {aiGroup.skills.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
            <Reveal>
              <div className="glass p-6">
                <h3
                  className="font-mono text-xs tracking-[0.3em] uppercase mb-5"
                  style={{ color: "var(--b)" }}
                >
                  Web and data
                </h3>
                <ul className="flex flex-wrap gap-2" role="list">
                  {webSkills.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* CTA */}
        <Reveal className="mt-20 text-center space-y-6">
          <p className="font-body text-mute text-lg">See what I&apos;ve shipped or get in touch.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/projects" className="btn btn-p">
              See my projects
            </Link>
            <Link href="/contact" className="btn">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>
    </PageFrame>
  );
}
