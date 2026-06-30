"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

const stageOptions = ["Idea", "MVP", "Pre-launch", "Launched"];

export default function LeadMagnet() {
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();
    const techStack = String(formData.get("techStack") || "").trim();
    const stage = String(formData.get("stage") || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("");
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setStatus("Opening your email client with the checklist request.");

    const body = [
      "Please send me the free AI App Launch Checklist.",
      "",
      `Email: ${email}`,
      techStack ? `Tech stack: ${techStack}` : "Tech stack: not provided",
      stage ? `Stage: ${stage}` : "Stage: not provided",
    ].join("\n");

    window.location.href = `mailto:hello@charcoallabs.com?subject=${encodeURIComponent(
      "Free AI App Launch Checklist",
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="lead-magnet" className="section">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2>Get the free AI App Launch Checklist</h2>
            <p className="lead mt-5">
              A practical checklist for founders building with AI coding tools. See what
              to check before launch across auth, database, payments, APIs, LLM costs,
              deployment, and monitoring.
            </p>
          </div>

          <form className="lab-panel p-5 md:p-6" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  placeholder="founder@company.com"
                  autoComplete="email"
                  required
                  aria-describedby={error ? "lead-error" : undefined}
                />
              </div>

              <div>
                <label htmlFor="techStack" className="mb-2 block text-sm font-bold">
                  Tech stack optional
                </label>
                <input
                  id="techStack"
                  name="techStack"
                  className="input"
                  placeholder="Next.js, Supabase, Stripe, OpenAI"
                />
              </div>

              <div>
                <label htmlFor="stage" className="mb-2 block text-sm font-bold">
                  Stage optional
                </label>
                <select id="stage" name="stage" className="select" defaultValue="">
                  <option value="" disabled>
                    Select stage
                  </option>
                  {stageOptions.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>

              {error ? (
                <p id="lead-error" className="text-sm font-semibold text-[var(--danger)]">
                  {error}
                </p>
              ) : null}
              {status ? (
                <p className="text-sm font-semibold text-[var(--accent)]">{status}</p>
              ) : null}

              <button type="submit" className="btn btn-primary w-full">
                Send Me the Checklist <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
