import Marquee from "@/components/ui/Marquee";

const STACK = [
  "Next.js", "Agentic AI", "FastAPI", "OpenAI Agents SDK",
  "TypeScript", "RAG", "PostgreSQL", "n8n",
];

export default function HomeMarquee() {
  return (
    <div className="py-6 overflow-hidden" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <Marquee words={STACK} />
    </div>
  );
}
