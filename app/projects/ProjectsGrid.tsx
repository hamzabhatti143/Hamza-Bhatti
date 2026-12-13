"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import type { Project } from "@/lib/getPortfolio";

type Filter = "All" | "AI" | "Web" | "CLI";
const FILTERS: Filter[] = ["All", "AI", "Web", "CLI"];

function matchFilter(category: string, filter: Filter): boolean {
  if (filter === "All") return true;
  if (filter === "AI") return category === "AI Platform";
  if (filter === "CLI") return category === "CLI";
  return category !== "AI Platform" && category !== "CLI";
}

const GitHubIcon = () => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const ExternalIcon = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

function ProjectCard({ project }: { project: Project }) {
  return (
    <Tilt className="h-full flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-ink leading-snug">{project.title}</h2>
        <span className="tag flex-shrink-0 text-[10px] tracking-wider uppercase whitespace-nowrap">
          {project.category}
        </span>
      </div>

      <p className="font-body text-sm text-mute leading-relaxed flex-1">{project.description}</p>

      <ul className="flex flex-wrap gap-1.5" role="list">
        {project.tech.map((t) => (
          <li key={t} className="tag text-[11px]">
            {t}
          </li>
        ))}
      </ul>

      <div
        className="flex items-center gap-4 pt-3"
        style={{ borderTop: "1px solid var(--line)" }}
      >
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
            style={{ color: "var(--a)" }}
            aria-label={`${project.title} live demo (opens in new tab)`}
          >
            <ExternalIcon />
            Live
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-mute hover:text-ink transition-colors"
            aria-label={`${project.title} source on GitHub (opens in new tab)`}
          >
            <GitHubIcon />
            Code
          </a>
        )}
        {project.npxPackage && !project.liveUrl && (
          <span className="font-mono text-[11px] text-mute">{project.runCommand}</span>
        )}
      </div>
    </Tilt>
  );
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All");

  const counts: Record<Filter, number> = {
    All: projects.length,
    AI: projects.filter((p) => matchFilter(p.category, "AI")).length,
    Web: projects.filter((p) => matchFilter(p.category, "Web")).length,
    CLI: projects.filter((p) => matchFilter(p.category, "CLI")).length,
  };

  const filtered = projects.filter((p) => matchFilter(p.category, active));

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mt-10 mb-10" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className="font-mono text-sm px-5 py-2 rounded-full border transition-all"
            style={
              active === f
                ? {
                    borderColor: "var(--a)",
                    color: "var(--a)",
                    background: "var(--glass)",
                    boxShadow: "0 0 0 1px var(--a)",
                  }
                : {
                    borderColor: "var(--line)",
                    color: "var(--mute)",
                    background: "transparent",
                  }
            }
          >
            {f}
            <span className="ml-2 opacity-50 text-[11px]">{counts[f]}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <Reveal key={project.title} delay={(i % 9) * 50}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
