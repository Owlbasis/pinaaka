import { ArrowRight, FileCheck2, Gauge, ListChecks, PackageCheck, Wrench } from "lucide-react";

const offers = [
  {
    id: "checklist",
    title: "Free AI App Launch Checklist",
    price: "Free",
    copy: "A founder-friendly checklist covering the most common production risks in AI-built apps.",
    cta: "Download Free Checklist",
    href: "#lead-magnet",
    icon: ListChecks,
    span: "lg:col-span-2",
  },
  {
    title: "Launch Checklist Pro",
    price: "$49",
    copy: "A 150-point launch-readiness checklist with scoring, priority matrix, and issue tracker.",
    cta: "Get Checklist Pro",
    href: "mailto:hello@charcoallabs.com?subject=Launch%20Checklist%20Pro",
    icon: FileCheck2,
    span: "",
  },
  {
    id: "production-kit",
    title: "VibeCode to Production Kit",
    price: "$199",
    copy: "Templates, code patterns, SOPs, and checklists for auth, payments, database, LLM cost controls, API safety, observability, and deployment.",
    cta: "View Production Kit",
    href: "mailto:hello@charcoallabs.com?subject=VibeCode%20to%20Production%20Kit",
    icon: PackageCheck,
    span: "",
  },
  {
    id: "risk-report",
    title: "AI App Risk Report",
    price: "$399",
    copy: "Submit your stack and repo details. Get a production-readiness report with risk score, critical issues, and top fixes.",
    cta: "Run an Audit",
    href: "mailto:hello@charcoallabs.com?subject=AI%20App%20Risk%20Report",
    icon: Gauge,
    span: "lg:col-span-2",
  },
  {
    id: "rescue-sprint",
    title: "AI App Rescue Sprint",
    price: "Starts at $3,000",
    copy: "Limited human-reviewed sprint for founders who need hands-on hardening before launch.",
    cta: "Apply for Sprint",
    href: "mailto:hello@charcoallabs.com?subject=AI%20App%20Rescue%20Sprint",
    icon: Wrench,
    span: "",
  },
];

export default function OfferLadder() {
  return (
    <section className="section border-y border-[var(--border-soft)] bg-[var(--bg-secondary)]">
      <div className="container">
        <div className="max-w-3xl">
          <h2>The AI App Launch Guard System</h2>
          <p className="lead mt-5">
            A practical production-readiness system for AI-built apps.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <article
                key={offer.title}
                id={offer.id}
                className={`card flex min-h-[280px] flex-col p-5 md:p-6 ${offer.span}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  <span className="mono rounded-lg bg-[var(--accent-muted)] px-3 py-1 text-sm font-bold text-[var(--accent)]">
                    {offer.price}
                  </span>
                </div>
                <h3 className="mt-8">{offer.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text-secondary)]">
                  {offer.copy}
                </p>
                <a href={offer.href} className="btn btn-secondary mt-6 w-fit">
                  {offer.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
