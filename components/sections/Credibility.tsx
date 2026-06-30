import { BadgeCheck, Building2 } from "lucide-react";

const proof = [
  "Backend and product engineering experience.",
  "Payment systems experience.",
  "API and database-heavy systems.",
  "AI/LLM workflow experience.",
  "Operational thinking, not just UI generation.",
  "Focus on reusable launch systems, not endless consulting.",
];

export default function Credibility() {
  return (
    <section className="section-tight border-y border-[var(--border-soft)] bg-[var(--bg-secondary)]">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2>Backend adult supervision for AI-built apps.</h2>
            <p className="lead mt-5">
              Charcoal Labs is built for one specific moment: when a founder has moved
              fast with AI and now needs production discipline before launch.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-muted)] px-4 py-3 text-[var(--accent)]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
              <span className="font-bold">An IIT Alumni Initiative</span>
            </div>
          </div>

          <div className="lab-panel p-5 md:p-6">
            <ul className="grid gap-4">
              {proof.map((item) => (
                <li key={item} className="flex gap-3 text-[var(--text-secondary)]">
                  <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
