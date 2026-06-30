import { AlertTriangle, ArrowRight, CheckCircle2, Gauge, Terminal } from "lucide-react";

const scoreRows = [
  { label: "Auth", status: "Needs review", tone: "status-risk" },
  { label: "Payments", status: "Webhook risk", tone: "status-danger" },
  { label: "Database", status: "Missing indexes", tone: "status-risk" },
  { label: "LLM cost controls", status: "Not configured", tone: "status-danger" },
  { label: "Observability", status: "Missing alerts", tone: "status-risk" },
];

const tools = [
  "Cursor",
  "Lovable",
  "Bolt",
  "Replit",
  "v0",
  "Claude Code",
  "Supabase",
  "Firebase",
  "Stripe",
  "Razorpay",
  "OpenAI",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32">
      <div className="container relative z-10">
        <div className="grid items-start gap-8 pb-14 md:min-h-[650px] md:grid-cols-[1.08fr_0.92fr] md:pb-16">
          <div>
            <div className="eyebrow mb-6">
              <span className="status-dot" />
              AI app launch readiness
            </div>
            <h1 className="max-w-[780px]">
              Your AI-built app is demo-ready. We make it launch-ready.
            </h1>
            <p className="lead mt-5 text-base md:text-lg">
              Charcoal Labs helps founders harden AI-built apps before launch - auth,
              database, payments, APIs, LLM costs, observability, deployment, and
              production risks.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#lead-magnet" className="btn btn-primary">
                Get the Free Launch Checklist <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#risk-report" className="btn btn-secondary">
                Run a Production Readiness Audit
              </a>
            </div>
            <p className="mt-5 max-w-[68ch] text-sm leading-7 text-[var(--text-muted)]">
              Built for founders using {tools.join(", ")}, and modern AI coding tools.
            </p>
          </div>

          <div className="lab-panel relative overflow-hidden p-4 md:p-5">
            <div className="absolute inset-0 opacity-55">
              <div className="h-full w-full bg-[linear-gradient(rgba(216,247,108,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(216,247,108,0.08)_1px,transparent_1px)] bg-[size:34px_34px]" />
            </div>
            <div className="relative rounded-lg border border-[var(--border-soft)] bg-[rgba(7,8,6,0.82)] p-4 md:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
                <div>
                  <p className="mono text-xs text-[var(--accent)]">launch-readiness.report</p>
                  <h2 className="mt-2 text-2xl md:text-3xl">Production risk scorecard</h2>
                </div>
                <Terminal className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
              </div>

              <div className="grid gap-3 py-5">
                {scoreRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg border border-[var(--border-soft)] bg-white/[0.025] p-3"
                  >
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`h-4 w-4 ${row.tone}`} aria-hidden="true" />
                      <span className="font-semibold">{row.label}</span>
                    </div>
                    <span className={`mono text-xs ${row.tone}`}>{row.status}</span>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 border-t border-[var(--border-soft)] pt-5 sm:grid-cols-[0.75fr_1.25fr]">
                <div className="rounded-lg bg-[var(--accent)] p-4 text-[var(--accent-ink)]">
                  <div className="flex items-center gap-2">
                    <Gauge className="h-5 w-5" aria-hidden="true" />
                    <span className="text-sm font-bold">Launch score</span>
                  </div>
                  <p className="mono mt-4 text-5xl font-black leading-none">62</p>
                  <p className="mono mt-1 text-sm font-bold">/100</p>
                </div>
                <div className="rounded-lg border border-[var(--border-soft)] bg-[var(--surface-muted)] p-4">
                  <div className="flex items-center gap-2 text-[var(--ok)]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-sm font-bold">Next fixes</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                    <li>1. Add webhook idempotency and replay logging</li>
                    <li>2. Review tenant-level ownership checks</li>
                    <li>3. Cap LLM spend per account before launch</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
