import ServicePage from "@/components/ServicePage";
import { automationPath, mvpChecklistPath, mvpPath, myGlimpsePath, pageMetadata } from "../site";

export const metadata = pageMetadata(
  "MVP Development Services for Startups | Charcoal Labs",
  "Scope, build, and launch a startup MVP with Charcoal Labs. Learn what to include in the first release, what drives cost, and what to bring to a scoping call.",
  mvpPath,
);

export default function MvpDevelopmentPage() {
  return (
    <ServicePage
      title="MVP development services for startups"
      introduction="Get a working first release into the hands of real customers. Charcoal Labs helps founders define what to build, agree on scope, and take the product through development, launch, and handover."
      sections={[
        {
          heading: "What belongs in your first release?",
          paragraphs: [
            "Start with one user, one problem, and one task the product must help them finish. For a scheduling product, that might mean a customer chooses an available time, receives confirmation, and can cancel. Team calendars and advanced reporting can follow once you know people use the core flow.",
          ],
          items: [
            "Write down who the first users are, how they solve the problem today, and how you will recruit them.",
            "Define a success signal before development starts, such as first-time users completing a booking or returning the following week.",
            "Scope only the screens, data, integrations, and admin controls required to run that pilot.",
          ],
        },
        {
          heading: "Prototype or working MVP?",
          paragraphs: [
            "A clickable prototype is useful when you still need to test whether people understand the experience. A working MVP makes more sense when the learning depends on real behaviour, such as users saving their work, completing a transaction, or returning to use the product.",
            "If you already have a prototype, share it during scoping. We can use the flows you have tested to discuss what should become production software.",
          ],
        },
        {
          heading: "What affects the cost of MVP development?",
          paragraphs: [
            "The number of user roles, supported platforms, third-party integrations, and requirements for payments or sensitive data all affect the scope. A single browser-based workflow with one user role is easier to estimate than a marketplace with separate buyer, seller, and admin workflows.",
            "We agree on the scope and confirm pricing before work begins. Bring your must-have features, deadline, and any tools the first release needs to connect to.",
          ],
        },
        {
          heading: "What do you own after launch?",
          paragraphs: [
            "You own the code and assets on delivery. Discuss deployment access, documentation, and post-launch support during scoping so your team knows what handover includes.",
          ],
        },
      ]}
      related={[
        { href: mvpChecklistPath, label: "Use the MVP scope checklist" },
        { href: myGlimpsePath, label: "Read the MyGlimpse case study" },
        { href: automationPath, label: "Explore business process automation" },
      ]}
    />
  );
}
