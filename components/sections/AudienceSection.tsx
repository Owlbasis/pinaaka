const audiences = [
  {
    title: "Founder with an AI-built MVP",
    copy: "You used Cursor, Lovable, Bolt, Replit, v0, or Claude Code to build fast. Now you need to know what is unsafe before real users arrive.",
  },
  {
    title: "Small SaaS team",
    copy: "Your product works, but launch risks are scattered across auth, payments, database, APIs, and AI usage.",
  },
  {
    title: "Agency shipping AI MVPs",
    copy: "You build client apps quickly, but need a repeatable launch-readiness system before handoff.",
  },
  {
    title: "Technical founder moving fast",
    copy: "You can build, but you want a second brain/checklist for production risks before launch.",
  },
];

export default function AudienceSection() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2>Built for founders shipping with AI coding tools.</h2>
            <p className="lead mt-5">
              This is for the moment after the demo works and before real customers, real
              payments, and real production incidents arrive.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.title} className="card p-5">
                <h3>{audience.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {audience.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
