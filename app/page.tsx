import Navbar        from "@/components/Navbar";
import Hero          from "@/components/Hero";
import Footer        from "@/components/Footer";
import PageLoader    from "@/components/PageLoader";
import JsonLd        from "@/components/JsonLd";
import HomeMarquee   from "@/components/home/HomeMarquee";
import HomeStats     from "@/components/home/HomeStats";
import AboutSection  from "@/components/home/AboutSection";
import FeaturedWork  from "@/components/home/FeaturedWork";
import ProcessSection from "@/components/home/ProcessSection";
import HomeCta       from "@/components/home/HomeCta";
import { getPortfolio } from "@/lib/getPortfolio";
import { SITE, SITE_URL } from "@/lib/site";

export default async function Home() {
  const data = await getPortfolio();

  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: SITE.name,
      jobTitle: "Frontend Developer & Agentic AI Developer",
      url: SITE_URL,
      image: `${SITE_URL}/images/profile-pic.jpeg`,
      address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
      sameAs: [SITE.github, SITE.linkedin],
      knowsAbout: ["Next.js", "FastAPI", "PostgreSQL", "TypeScript", "SEO", "Technical SEO", "On-Page SEO", "AI Agents", "AI Automation"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Hamza Bhatti",
      url: SITE_URL,
    },
  ];

  return (
    <main className="min-h-screen">
      <JsonLd data={homeSchema} />
      <PageLoader />
      <Navbar personalInfo={data.personalInfo} navLinks={data.navLinks} />

      <Hero personalInfo={data.personalInfo} />
      <HomeMarquee />
      <HomeStats projectCount={data.projects.length} />
      <AboutSection />
      <FeaturedWork projects={data.projects} />
      <ProcessSection />
      <HomeCta />

      <Footer personalInfo={data.personalInfo} />
    </main>
  );
}
