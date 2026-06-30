const faqs = [
  {
    question: "Is this only for AI apps?",
    answer:
      "It is built mainly for AI-built apps and SaaS prototypes, especially products created quickly with AI coding tools. Many checks also apply to normal web apps.",
  },
  {
    question: "Do you build the app from scratch?",
    answer:
      "The main focus is launch readiness, hardening, and production systems. Custom builds are considered only when the scope is clear.",
  },
  {
    question: "Do I need to share my code?",
    answer:
      "For the checklist and Production Kit, no. For a Risk Report or Rescue Sprint, you may share repo access, a zip, architecture notes, or a structured onboarding form.",
  },
  {
    question: "Can non-technical founders use this?",
    answer:
      "Yes. The checklist and reports are written to be founder-friendly. The Production Kit includes technical templates for your developer or AI coding tool to apply.",
  },
  {
    question: "Which stacks do you support?",
    answer:
      "Common stacks include Next.js, Node.js, Python, Django, FastAPI, Supabase, Firebase, Postgres, MySQL, Stripe, Razorpay, OpenAI, Anthropic, Gemini, and similar systems.",
  },
  {
    question: "Is this a security audit?",
    answer:
      "It is a production-readiness audit, not a formal compliance/security certification. It focuses on practical launch risks: data access, payments, APIs, LLM costs, reliability, deployment, and observability.",
  },
  {
    question: "How fast can I get a report?",
    answer: "Reports are delivered within 48-72 hours.",
  },
  {
    question: "What happens after the report?",
    answer:
      "You get a prioritized fix roadmap. You can fix it yourself, use the Production Kit, or apply for a limited Rescue Sprint.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-tight border-y border-[var(--border-soft)] bg-[var(--bg-secondary)]">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2>FAQ</h2>
            <p className="lead mt-5">
              Clear answers before you share code, buy a kit, or request a report.
            </p>
          </div>

          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="card group p-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold">
                  <span>{faq.question}</span>
                  <span className="mono text-[var(--accent)] group-open:hidden">+</span>
                  <span className="mono hidden text-[var(--accent)] group-open:inline">-</span>
                </summary>
                <div className="border-t border-[var(--border-soft)] px-5 pb-5 pt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
