import Link from "next/link";
import { socialCardSize } from "../guideSocialCard";
import Footer from "@/components/sections/Footer";
import { approvalGuidePath, automationPath, pageMetadata } from "../site";
import ApprovalSavings from "./ApprovalSavings";

export const metadata = pageMetadata(
  "How to Replace a Manual Approval Workflow | Charcoal Labs",
  "Move Excel or Google Sheets approvals into a trackable workflow. Use a worked purchase approval example, a workflow template, and a time-savings calculator.",
  approvalGuidePath,
  { url: `${approvalGuidePath}/social-card`, ...socialCardSize, alt: "Replace manual approvals with a workflow template and time-savings calculator" },
);

export default function ApprovalGuidePage() {
  return (
    <>
      <main className="section">
        <article className="container max-w-3xl space-y-12">
          <nav aria-label="Breadcrumb">
            <Link href="/" className="underline">Charcoal Labs</Link>
            {" / "}
            <Link href={automationPath} className="underline">Business process automation</Link>
          </nav>
          <header>
            <h1 className="mb-6">How to replace spreadsheet approvals</h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Move requests, decisions, and follow-ups into one workflow. Start with a single
              approval process and keep spreadsheet exports for people who still need them.
            </p>
          </header>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">Decide what needs to change</h2>
            <p>Keep the spreadsheet if it mostly stores data, has a clear owner, and reviewers can agree on status without checking chat or email. Consider a tracked workflow when multiple people edit status, managers receive requests in several places, or finance has to reconstruct who approved a purchase.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">Example workflow for purchase approvals</h2>
            <ol className="list-decimal space-y-3 pl-6">
              <li><strong>Submit.</strong> Capture vendor, amount, budget owner, business reason, and the supporting quote. Give each request a unique ID.</li>
              <li><strong>Route.</strong> Send the request to the budget owner first. Apply your own rules for a second review, such as the amount exceeding a documented threshold.</li>
              <li><strong>Decide.</strong> Record the reviewer, decision, timestamp, and reason. A request sent back for changes remains open and returns to the requester with the reason.</li>
              <li><strong>Close.</strong> Pass the approved request to finance and keep the final decision linked to the purchase reference. Export historical rows if finance needs a spreadsheet report.</li>
            </ol>
            <p className="mt-4">Before rollout, decide who takes over when an approver is away, whether an amount change triggers a new approval, and how to deal with requests already open in the sheet.</p>
            <a className="mt-4 inline-block underline" href="/templates/approval-workflow.csv" download>Download the approval workflow template (CSV)</a>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">Estimate manual time saved</h2>
            <p className="mb-5">Count the active time people spend entering, routing, reviewing, and chasing a request. Enter the expected active time after the change. The estimate multiplies the difference by weekly volume. Measure time waiting for decisions separately and account for implementation and support effort when deciding whether to proceed.</p>
            <ApprovalSavings />
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">Pilot the process before replacing the sheet</h2>
            <p>Choose one request type and a small group of reviewers. Test an approval, a rejection, a returned request, and a missing approver. Compare hands-on time and time from submission to decision before and after the pilot. At cutover, agree which system owns each open request and make the old tracker read-only once those requests are reconciled.</p>
            <Link className="mt-4 inline-block underline" href={automationPath}>Explore business process automation services</Link>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
