import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="lab-panel overflow-hidden p-5 md:p-10">
          <div className="max-w-3xl">
            <h2>Launch fast. But do not launch blind.</h2>
            <p className="lead mt-5">
              Before real users touch your AI-built app, check the boring systems that
              decide whether it survives production.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#lead-magnet" className="btn btn-primary">
              Get the Free Launch Checklist <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#risk-report" className="btn btn-secondary">
              Run a Production Readiness Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
