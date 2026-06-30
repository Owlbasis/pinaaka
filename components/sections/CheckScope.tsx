const checks = [
  {
    title: "Auth & permissions",
    copy: "Ownership checks, admin routes, RBAC, tenant isolation, session handling, OAuth edge cases.",
  },
  {
    title: "Database & migrations",
    copy: "Schema risks, indexes, migrations, backups, soft deletes, data consistency.",
  },
  {
    title: "Payments",
    copy: "Stripe/Razorpay webhooks, idempotency, retries, failed payments, refunds, subscription state.",
  },
  {
    title: "APIs",
    copy: "Validation, rate limits, pagination, CORS, file uploads, unsafe endpoints.",
  },
  {
    title: "LLM usage",
    copy: "Per-user cost tracking, prompt versioning, fallback models, abuse limits, budget caps.",
  },
  {
    title: "Observability",
    copy: "Error tracking, structured logs, alerts, slow queries, launch dashboards.",
  },
  {
    title: "Deployment",
    copy: "Environment separation, secrets, rollback plan, smoke tests, release checklist.",
  },
  {
    title: "Incident readiness",
    copy: "What happens when payments fail, AI calls timeout, jobs retry, or the database slows down.",
  },
];

export default function CheckScope() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-3xl">
          <h2>What we check before you launch</h2>
          <p className="lead mt-5">
            The checklist is intentionally boring: the work real products need when demo
            traffic turns into production usage.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[var(--border-soft)] bg-[var(--border-soft)] sm:grid-cols-2 lg:grid-cols-4">
          {checks.map((check) => (
            <article key={check.title} className="bg-[var(--surface)] p-5">
              <p className="mono mb-6 text-xs text-[var(--text-muted)]">check</p>
              <h3 className="text-lg">{check.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                {check.copy}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href="#risk-report" className="btn btn-secondary">
            Run a Production Readiness Audit
          </a>
        </div>
      </div>
    </section>
  );
}
