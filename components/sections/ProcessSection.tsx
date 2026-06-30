const steps = [
  {
    title: "Score the app",
    copy: "Use the free checklist or submit your app for a production-readiness report.",
  },
  {
    title: "Fix the critical risks",
    copy: "Follow the Production Kit or use the Rescue Sprint for hands-on help.",
  },
  {
    title: "Launch with guardrails",
    copy: "Add observability, cost controls, rollback plans, and incident checklists before real users arrive.",
  },
];

export default function ProcessSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-3xl">
          <h2>From prototype to launch-ready in three steps</h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="card p-5 md:p-6">
              <p className="mono text-sm text-[var(--accent)]">0{index + 1}</p>
              <h3 className="mt-8">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                {step.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
