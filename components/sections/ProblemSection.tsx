import { AlertOctagon, Banknote, CloudAlert, DatabaseZap, EyeOff, LockKeyhole } from "lucide-react";

const risks = [
  {
    title: "Auth leaks",
    copy: "Users can access data that does not belong to them.",
    icon: LockKeyhole,
    className: "lg:col-span-2",
  },
  {
    title: "Payment bugs",
    copy: "Stripe or Razorpay webhooks fail silently or process twice.",
    icon: Banknote,
    className: "",
  },
  {
    title: "Database chaos",
    copy: "Missing indexes, weak migrations, unsafe schema decisions.",
    icon: DatabaseZap,
    className: "",
  },
  {
    title: "LLM cost explosions",
    copy: "Every user action calls expensive models without limits.",
    icon: AlertOctagon,
    className: "lg:col-span-2",
  },
  {
    title: "No observability",
    copy: "Errors happen, but nobody knows until customers complain.",
    icon: EyeOff,
    className: "lg:col-span-2",
  },
  {
    title: "Fragile deployment",
    copy: "No staging, rollback plan, smoke tests, or incident process.",
    icon: CloudAlert,
    className: "",
  },
];

export default function ProblemSection() {
  return (
    <section className="section border-t border-[var(--border-soft)]">
      <div className="container">
        <div className="max-w-3xl">
          <p className="section-kicker mb-4">The launch gap</p>
          <h2>AI tools help you build fast. They do not guarantee production readiness.</h2>
          <p className="lead mt-5">
            AI coding tools are excellent at generating screens, flows, APIs, and prototypes.
            But production apps fail in boring places: permissions, webhooks, database rules,
            rate limits, background jobs, secrets, logs, retries, and cost controls.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {risks.map((risk) => {
            const Icon = risk.icon;
            return (
              <article key={risk.title} className={`card p-5 md:p-6 ${risk.className}`}>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <span className="mono text-sm text-[var(--text-muted)]">risk</span>
                  <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                </div>
                <h3>{risk.title}</h3>
                <p className="mt-3 text-[var(--text-secondary)]">{risk.copy}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <a href="#lead-magnet" className="btn btn-secondary">
            Get the Free Launch Checklist
          </a>
        </div>
      </div>
    </section>
  );
}
