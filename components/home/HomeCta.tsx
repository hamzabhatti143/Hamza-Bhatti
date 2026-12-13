import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function HomeCta() {
  return (
    <section
      className="py-24 md:py-32 px-6 md:px-10 text-center"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <Reveal className="max-w-2xl mx-auto flex flex-col items-center gap-8">
        <p className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: "var(--a)" }}>
          Get in touch
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight">
          Have something to build?
        </h2>
        <p className="font-body text-mute text-lg max-w-md leading-relaxed">
          Whether it&apos;s a new product, an AI workflow, or a codebase that needs untangling — let&apos;s talk.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn btn-p">
            Start a conversation
          </Link>
          <Link href="/resume" className="btn">
            View my resume
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
