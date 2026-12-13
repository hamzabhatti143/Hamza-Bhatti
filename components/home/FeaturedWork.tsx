"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Project } from "@/lib/getPortfolio";
import Reveal from "@/components/ui/Reveal";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="flex-shrink-0 w-[360px] md:w-[380px] glass flex flex-col justify-between gap-4"
      style={{ minHeight: "340px" }}
    >
      <div>
        {/* Accent top line */}
        <div
          className="w-10 h-1 rounded-full mb-5"
          style={{ background: project.accentColor ?? "var(--a)" }}
          aria-hidden="true"
        />
        <span className="tag mb-3 inline-block">{project.category}</span>
        <h3 className="font-display text-lg font-bold text-ink mb-2 leading-snug">{project.title}</h3>
        <p className="font-body text-sm text-mute leading-relaxed line-clamp-3">{project.description}</p>
      </div>

      <div className="flex flex-col gap-3">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        {/* Links */}
        <div className="flex gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo (opens in new tab)`}
              className="font-mono text-xs text-mute hover:text-a transition-colors"
            >
              Live ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code (opens in new tab)`}
              className="font-mono text-xs text-mute hover:text-a transition-colors"
            >
              Source ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function AllProjectsCard() {
  return (
    <Link
      href="/projects"
      className="flex-shrink-0 w-[280px] flex flex-col items-center justify-center gap-4 rounded-3xl transition-all duration-300 hover:-translate-y-1"
      style={{ border: "1px solid var(--line)", background: "var(--glass)", minHeight: "340px" }}
      aria-label="View all projects"
    >
      <span className="font-display text-2xl font-bold text-ink">All projects</span>
      <span
        className="font-mono text-4xl transition-transform duration-300 group-hover:translate-x-2"
        style={{ color: "var(--a)" }}
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  );
}

export default function FeaturedWork({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const rafRef     = useRef<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let velX = 0, prevX = 0;

    const tick = () => {
      const rect  = section.getBoundingClientRect();
      const h     = section.offsetHeight - window.innerHeight;
      if (h <= 0) { rafRef.current = requestAnimationFrame(tick); return; }

      const progress = Math.max(0, Math.min(1, -rect.top / h));
      const maxX     = track.scrollWidth - window.innerWidth;
      if (maxX <= 0)  { rafRef.current = requestAnimationFrame(tick); return; }

      const targetX = -progress * maxX;

      if (reduced) {
        track.style.transform = `translateX(${targetX}px)`;
      } else {
        velX += (targetX - prevX - velX) * 0.12;
        prevX = targetX;
        const skew = Math.max(-3, Math.min(3, velX * 0.04));
        track.style.transform = `translateX(${targetX}px) skewX(${skew}deg)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const featured = projects.slice(0, 4);

  return (
    <section style={{ borderTop: "1px solid var(--line)" }}>
      <Reveal className="max-w-6xl mx-auto px-6 md:px-10 pt-20 pb-10">
        <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--a)" }}>
          Selected work
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">Featured projects</h2>
      </Reveal>

      {/* ── Desktop sticky horizontal scroll ── */}
      <div
        ref={sectionRef}
        className="hidden md:block relative"
        style={{ height: "330vh" }}
        aria-label="Horizontally scrollable project showcase"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            ref={trackRef}
            className="absolute top-1/2 -translate-y-1/2 left-0 flex items-stretch gap-6 px-24"
            style={{ willChange: "transform" }}
          >
            {featured.map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
            <AllProjectsCard />
          </div>
        </div>
      </div>

      {/* ── Mobile vertical grid ── */}
      <div className="md:hidden grid grid-cols-1 gap-6 px-6 pb-16">
        {featured.map((p, i) => (
          <ProjectCard key={i} project={p} />
        ))}
        <AllProjectsCard />
      </div>
    </section>
  );
}
