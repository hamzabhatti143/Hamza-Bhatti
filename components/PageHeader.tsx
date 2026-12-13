export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p
        className="font-mono text-xs tracking-[0.3em] uppercase mb-6 flex items-center gap-3"
        style={{ color: "var(--a)" }}
      >
        <span aria-hidden="true" className="inline-block w-8 h-px opacity-70" style={{ background: "var(--a)" }} />
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-ink">
        {title}
      </h1>
      {lead && (
        <p className="font-body text-lg md:text-xl font-light text-mute mt-6 leading-relaxed">
          {lead}
        </p>
      )}
    </header>
  );
}
