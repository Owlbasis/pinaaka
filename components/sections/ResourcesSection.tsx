const resources = [
  "AI app launch checklist",
  "Stripe webhook checklist",
  "Supabase RLS checklist",
  "LLM cost control for SaaS",
];

export default function ResourcesSection() {
  return (
    <section id="resources" className="section-tight">
      <div className="container">
        <div className="lab-panel grid gap-8 p-5 md:grid-cols-[0.85fr_1.15fr] md:p-8">
          <div>
            <h2 className="text-3xl md:text-4xl">Resources for launch risk checks</h2>
            <p className="mt-4 text-[var(--text-secondary)]">
              Start with the free checklist, then use stack-specific checks when the
              risk is real.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {resources.map((resource) => (
              <a
                key={resource}
                href="#lead-magnet"
                className="rounded-lg border border-[var(--border-soft)] bg-white/[0.025] p-4 font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {resource}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
