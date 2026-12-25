"use client";

import { useState, type FormEvent } from "react";

const fields = [
  { name: "requests", label: "Requests per week", step: "1" },
  { name: "current", label: "Manual minutes per request today", step: "any" },
  { name: "target", label: "Manual minutes per request after the change", step: "any" },
] as const;

const numberFormat = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });

export default function ApprovalSavings() {
  const [weeklyHours, setWeeklyHours] = useState<number | null>(null);

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const requests = Number(formData.get("requests"));
    const current = Number(formData.get("current"));
    const target = Number(formData.get("target"));
    const hours = (requests * (current - target)) / 60;

    setWeeklyHours(Number.isFinite(hours) ? hours : null);
  }

  return (
    <form onSubmit={calculate} onChange={() => setWeeklyHours(null)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {fields.map(({ name, label, step }) => (
          <label className="grid content-between gap-2 font-semibold" key={name}>
            {label}
            <input className="input" name={name} type="number" min="0" step={step} required />
          </label>
        ))}
      </div>
      <button className="btn btn-secondary" type="submit">Estimate weekly time saved</button>
      <output className="block font-semibold" aria-live="polite">
        {weeklyHours !== null &&
          (weeklyHours < 0
            ? `Estimated additional manual work: ${numberFormat.format(-weeklyHours)} hours per week.`
            : `Estimated manual time saved: ${numberFormat.format(weeklyHours)} hours per week.`)}
      </output>
    </form>
  );
}
