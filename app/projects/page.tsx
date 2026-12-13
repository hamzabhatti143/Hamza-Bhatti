import type { Metadata } from "next";
import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import ProjectsGrid from "./ProjectsGrid";
import { getPortfolio } from "@/lib/getPortfolio";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of projects I've built — AI platforms, full-stack Next.js apps, developer tools, and WordPress sites, using Next.js, FastAPI, TypeScript, and agentic AI.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolio();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects — Hamza Bhatti",
    url: `${SITE_URL}/projects`,
    description: "A collection of web development and AI projects built by Hamza Bhatti.",
    hasPart: projects.map((p) => ({
      "@type": "SoftwareSourceCode",
      name: p.title,
      description: p.description,
      ...(p.githubUrl ? { codeRepository: p.githubUrl } : {}),
      ...(p.liveUrl ? { url: p.liveUrl } : {}),
    })),
  };

  return (
    <PageFrame>
      <JsonLd data={collectionSchema} />

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <PageHeader
          eyebrow={`Projects · ${projects.length} builds`}
          title={<>Things I&apos;ve built.</>}
          lead={
            <>
              Here are some of the projects I&apos;ve shipped — from agentic AI platforms
              and full-stack Next.js apps to developer CLIs and WordPress sites. Each one
              taught me something I now bring to client work.
            </>
          }
        />

        <ProjectsGrid projects={projects} />

        <div className="mt-16 glass p-8 md:p-10 text-center">
          <p className="font-body text-mute mb-6">
            Want something like this built for your business? I offer full-stack and
            AI-integration work as a service.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/services" className="btn btn-p">
              View Services
            </Link>
            <Link href="/contact" className="btn">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
