const DEFAULT_WORDS = [
  "Design", "Frontend", "Craft", "Motion",
  "Precision", "React", "TypeScript", "AI", "Build", "Create",
];

export default function Marquee({ words = DEFAULT_WORDS }: { words?: string[] }) {
  const all = [...words, ...words]; // duplicate for seamless loop

  return (
    <div
      aria-hidden
      className="overflow-hidden whitespace-nowrap py-5 select-none"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="inline-flex gap-10" style={{ animation: "marqueeScroll 30s linear infinite" }}>
        {all.map((word, i) =>
          i % 2 === 0 ? (
            <span
              key={i}
              className="font-display text-4xl md:text-5xl text-ink"
              style={{ fontWeight: 800 }}
            >
              {word}
            </span>
          ) : (
            <span
              key={i}
              className="font-display text-4xl md:text-5xl"
              style={{ fontWeight: 800, WebkitTextStroke: "1px var(--a)", color: "transparent" }}
            >
              {word}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
