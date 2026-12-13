import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";

const CARDS = [
  {
    emoji: "⌨",
    title: "Build",
    body: "Typed, accessible interfaces and clean APIs. Everything gets a type, a test-able boundary, and an error state before it ships.",
  },
  {
    emoji: "⚙",
    title: "Automate",
    body: "Agents and n8n workflows with a human approving risky actions. Automation that's safe enough to run unsupervised on Monday morning.",
  },
  {
    emoji: "🚀",
    title: "Ship",
    body: "Docker, deploys and monitoring so it keeps working after launch. If it breaks at 2 am, the alert fires before the client does.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--a)" }}>
            About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-6">
            Hi, I&apos;m Hamza.
          </h2>
          <p className="font-body text-mute text-lg leading-relaxed">
            A full-stack developer in Karachi who started on the front end and moved into agentic AI. I freelance on Fiverr, compete in hackathons, and use Claude Code every day to ship faster without cutting corners.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <Tilt className="h-full">
                <div className="flex flex-col h-full">
                  <span className="text-3xl mb-4">{card.emoji}</span>
                  <h3 className="font-display text-xl font-bold text-ink mb-3">{card.title}</h3>
                  <p className="font-body text-mute text-sm leading-relaxed flex-1">{card.body}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
