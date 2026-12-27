import BookingLink from "@/components/BookingLink";
import Link from "next/link";
import { socialCardSize } from "../guideSocialCard";
import Footer from "@/components/sections/Footer";
import { mvpChecklistPath, mvpPath, myGlimpsePath, pageMetadata } from "../site";

export const metadata = pageMetadata(
  "MVP Development Checklist and Scope Template | Charcoal Labs",
  "Scope a startup MVP around a complete first-user workflow. Use a screen recording example, a release checklist, and a reusable one-page brief.",
  mvpChecklistPath,
  { url: `${mvpChecklistPath}/social-card`, ...socialCardSize, alt: "MVP development checklist with a free one-page scope template" },
);

export default function MvpScopeChecklistPage() {
  return (
    <>
      <main className="section">
        <article className="container max-w-3xl space-y-12">
          <nav aria-label="Breadcrumb">
            <Link href="/" className="underline">Charcoal Labs</Link>
            {" / "}
            <Link href={mvpPath} className="underline">MVP development</Link>
          </nav>
          <header>
            <h1 className="mb-6">MVP scope checklist for startup founders</h1>
            <p className="mb-5 text-xl text-[var(--text-secondary)]">
              Write a one-page brief that says who the first release is for, what they can
              finish with it, and how you will decide whether to keep building.
            </p>
            <a href="/templates/mvp-release-brief.md" download className="btn btn-secondary">
              Download the MVP release brief
            </a>
          </header>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Decide what a first user must be able to finish</h2>
            <p>Describe a real situation and the visible result. For a screen recording product, a support teammate might need to record a walkthrough, cut a mistake, and send a link a customer can open. A founder and an engineer can agree on whether that flow works before debating how many editing tools the product needs.</p>
            <p className="mt-4">Write down how the user handles the job today and what would make them switch. If the main uncertainty is whether anyone wants the result, test a prototype or deliver the result manually with a few pilot users before committing to software.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Write the release checklist</h2>
            <ol className="list-decimal space-y-3 pl-6">
              <li><strong>Pick the pilot group.</strong> Choose one user role and name the first people you can invite. Specify who can use the app, review the output, and administer it.</li>
              <li><strong>Walk through the task.</strong> Write the starting condition, required steps, and successful finish. Include the setup a first user needs without help from the builder.</li>
              <li><strong>Test the failure that would send the user back to the old tool.</strong> For a video app, an interrupted upload or a share link the recipient cannot open can make an otherwise useful recording worthless. Describe the recovery or error message the pilot needs.</li>
              <li><strong>Leave a named feature out.</strong> Put it in the brief along with the evidence that would bring it back into scope. A second device platform can wait until pilot users show where browser capture falls short.</li>
              <li><strong>Set a review date and a decision rule.</strong> Choose what you will count and what you will do next. An illustrative target is five of eight invited users sharing a recording within a week. Track where the others stop so you know which part to improve.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Separate the launch test from the product metric</h2>
            <p>The launch test asks whether a representative user can complete the workflow in the supported environment. The product metric asks whether invited users actually choose to do it. A bug-free demo can pass the first test while users still prefer their existing process. Record both tests in the brief before the build starts.</p>
            <p className="mt-4">For a real product example, see how Charcoal Labs built capture, editing, and sharing into one workflow in the <Link href={myGlimpsePath} className="underline">MyGlimpse case study</Link>.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold">Turn the brief into a development scope</h2>
            <p className="mb-5">Bring the brief, your target deadline, and any data or tools the pilot must use. We can use them to discuss the first release and the work you can defer.</p>
            <BookingLink className="btn btn-primary">Discuss your MVP scope</BookingLink>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
