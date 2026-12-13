import Reveal, { CountUp } from "@/components/ui/Reveal";

interface HomeStatsProps {
  projectCount: number;
}

const STATS = (n: number) => [
  {
    num: n,
    suffix: "",
    prefix: "",
    label: "projects shipped",
    sub: "web apps, tools and AI platforms",
  },
  {
    num: 40,
    suffix: "%",
    prefix: "",
    label: "better matching accuracy",
    sub: "AgriTech AI — agentic model matching",
  },
  {
    num: 30,
    suffix: "%",
    prefix: "",
    label: "fewer production bugs",
    sub: "automated QA testing at N6N",
  },
];

export default function HomeStats({ projectCount }: HomeStatsProps) {
  const stats = STATS(projectCount);

  return (
    <section className="py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="text-center md:text-left">
            <p className="font-display text-5xl md:text-6xl font-bold" style={{ color: "var(--a)" }}>
              <CountUp value={s.num} suffix={s.suffix} prefix={s.prefix} delay={i * 100} />
            </p>
            <p className="font-body text-ink font-semibold mt-2 text-sm md:text-base">{s.label}</p>
            <p className="font-mono text-xs text-mute mt-1">{s.sub}</p>
          </Reveal>
        ))}

        {/* Top 10 — text stat, no countup */}
        <Reveal delay={300} className="text-center md:text-left">
          <p className="font-display text-5xl md:text-6xl font-bold" style={{ color: "var(--a)" }}>
            Top 10
          </p>
          <p className="font-body text-ink font-semibold mt-2 text-sm md:text-base">Innovista Hackathon</p>
          <p className="font-mono text-xs text-mute mt-1">Agentic AI, 100+ participants</p>
        </Reveal>
      </div>
    </section>
  );
}
