import ServicePage from "@/components/ServicePage";
import { approvalGuidePath, automationPath, mvpPath, pageMetadata } from "../site";

export const metadata = pageMetadata(
  "Business Process Automation Services | Charcoal Labs",
  "Replace spreadsheet tracking, manual approvals, and duplicate data entry with custom workflows. Learn how Charcoal Labs scopes, builds, and hands over automation.",
  automationPath,
);

export default function BusinessProcessAutomationPage() {
  return (
    <ServicePage
      title="Business process automation services"
      introduction="Replace spreadsheet trackers, chat-based approvals, and repetitive data entry with a workflow your team can see and manage. Charcoal Labs helps teams map the process, build the software, and roll it out."
      sections={[
        {
          heading: "Which workflow should you automate first?",
          paragraphs: [
            "Pick a process with a clear start and finish, frequent handoffs, and a team that can tell you where work gets stuck. Measure the current turnaround time or number of manual touches before deciding what to build.",
          ],
          items: [
            "Approvals. Capture a request once, route it to the right reviewer, and show who needs to act next.",
            "Intake. Collect the details your team needs up front and flag missing information before work gets assigned.",
            "Reporting. Track workflow status in one place so the team can spot overdue items without rebuilding a report by hand.",
          ],
        },
        {
          heading: "Can you keep the tools your team already uses?",
          paragraphs: [
            "Start by identifying which tool owns each piece of information. If a spreadsheet is the current source of truth, you may be able to keep it for reporting while moving intake and approvals into a shared workflow. Whether an integration is practical depends on the tool and the access it provides.",
            "Keep manual review for exceptions such as incomplete requests or decisions that require judgement. Define who can correct records, reroute work, and see its history.",
          ],
        },
        {
          heading: "How do you scope and roll out the first workflow?",
          paragraphs: [
            "Bring one anonymised example of a request and walk through who touches it, where data is copied, and what happens when the normal flow breaks. We use that to agree on what the first version should handle and how to measure improvement.",
            "Pilot the workflow with one team and compare the same measures you tracked before the change. Once the normal flow and exceptions are working, extend it to other teams or tools.",
          ],
        },
      ]}
      related={[
        { href: approvalGuidePath, label: "Guide to replacing spreadsheet approvals" },
        { href: mvpPath, label: "Explore MVP development for startups" },
      ]}
    />
  );
}
