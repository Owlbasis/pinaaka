import { ArrowRight, Check } from "lucide-react";

const plans = [
  {
    name: "Free Checklist",
    price: "Free",
    bestFor: "Curious founders",
    includes: [
      "Basic launch-readiness checklist",
      "Auth, database, payments, API, LLM, deployment checks",
    ],
    cta: "Download Free Checklist",
    href: "#lead-magnet",
  },
  {
    name: "Checklist Pro",
    price: "$49",
    bestFor: "Solo builders",
    includes: [
      "150-point checklist",
      "Scoring sheet",
      "Priority matrix",
      "Issue tracker",
    ],
    cta: "Get Checklist Pro",
    href: "mailto:hello@charcoallabs.com?subject=Launch%20Checklist%20Pro",
  },
  {
    name: "Production Kit",
    price: "$199",
    bestFor: "Serious founders",
    includes: [
      "Templates",
      "Code patterns",
      "SOPs",
      "Fix recipes",
      "Launch scorecard",
    ],
    cta: "Get Production Kit",
    href: "mailto:hello@charcoallabs.com?subject=Production%20Kit",
    featured: true,
  },
  {
    name: "Risk Report",
    price: "$399",
    bestFor: "Pre-launch teams",
    includes: [
      "App risk score",
      "Production-readiness report",
      "Critical issues",
      "Top fix roadmap",
    ],
    cta: "Run Audit",
    href: "mailto:hello@charcoallabs.com?subject=AI%20App%20Risk%20Report",
  },
  {
    name: "Rescue Sprint",
    price: "From $3,000",
    bestFor: "Urgent launches",
    includes: [
      "Human-reviewed audit",
      "Hands-on hardening",
      "Launch support",
    ],
    cta: "Apply for Sprint",
    href: "mailto:hello@charcoallabs.com?subject=AI%20App%20Rescue%20Sprint",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section border-y border-[var(--border-soft)] bg-[var(--bg-secondary)]">
      <div className="container">
        <div className="max-w-3xl">
          <h2>Start with a checklist. Upgrade when the risk is real.</h2>
          <p className="lead mt-5">
            The funnel starts without a call. Choose the level of evidence and help your
            launch needs.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`card flex min-h-[420px] flex-col p-5 ${
                plan.featured ? "border-[var(--border-strong)] bg-[var(--accent-muted)]" : ""
              }`}
            >
              <div className="min-h-[155px]">
                <h3>{plan.name}</h3>
                <p className="mono mt-4 text-3xl font-black text-[var(--accent)]">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  Best for: {plan.bestFor}
                </p>
              </div>

              <ul className="mt-2 flex-1 space-y-3 text-sm text-[var(--text-secondary)]">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`btn mt-6 w-full ${plan.featured ? "btn-primary" : "btn-secondary"}`}
              >
                {plan.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
