import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    body: "Agree on the goal, the user, and what done looks like. No code until the success criteria is written down.",
  },
  {
    n: "02",
    title: "Design",
    body: "Architecture first — data model, API contracts, service boundaries. Then screens and component structure to match.",
  },
  {
    n: "03",
    title: "Build",
    body: "Small weekly releases to a staging URL. Real feedback on real software, not Figma files or slide decks.",
  },
  {
    n: "04",
    title: "Ship",
    body: "Deploy, monitor, then improve from actual usage data. Launch is the beginning of the feedback loop, not the end.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="max-w-xl mb-16">
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--a)" }}>
            How I work
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
            From idea to production
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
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
    </section>
  );
}
