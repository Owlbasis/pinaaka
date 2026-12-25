import BookingLink from "@/components/BookingLink";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { mvpChecklistPath, mvpPath, myGlimpsePath, pageMetadata } from "../../site";

const productUrl = "https://www.myglimpse.io/";
const editorImage = {
  url: "/images/myglimpse-editor.png",
  width: 1200,
  height: 630,
  alt: "Glimpse video editor showing a recording preview, cursor controls, and a transcript",
};
const metadataBase = pageMetadata(
  "MyGlimpse Case Study: From Idea to Launch | Charcoal Labs",
  "How Charcoal Labs took MyGlimpse from idea to launch, bringing screen recording, video editing, and sharing into one product.",
  myGlimpsePath,
);

export const metadata = {
  ...metadataBase,
  openGraph: { ...metadataBase.openGraph, type: "article" as const, images: [editorImage] },
  twitter: { ...metadataBase.twitter, card: "summary_large_image" as const, images: [editorImage.url] },
};

export default function MyGlimpseCaseStudyPage() {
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
            <p className="mb-3 font-semibold">Product development case study</p>
            <h1 className="mb-6">MyGlimpse, from idea to launch</h1>
            <p className="text-xl text-[var(--text-secondary)]">
              We took MyGlimpse from idea to launch. It gives teams one place to record a
              walkthrough, clean it up, and share it with customers or colleagues.
            </p>
          </header>

          <figure>
            <Image
              src={editorImage.url}
              width={editorImage.width}
              height={editorImage.height}
              alt={editorImage.alt}
              sizes="(max-width: 768px) 100vw, 768px"
              className="rounded-2xl"
            />
            <figcaption className="mt-3 text-sm text-[var(--text-secondary)]">
              The Glimpse editor showing a demo project.
            </figcaption>
          </figure>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">The problem</h2>
            <p>Teams use screen recordings for product demos, support walkthroughs, and project updates. Making one of those videos can mean recording in one app, cleaning it up in another, and uploading it somewhere people can watch. Feedback often comes back in a separate thread.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">What Charcoal Labs built</h2>
            <ul className="list-disc space-y-3 pl-6">
              <li><strong>Capture.</strong> Record your screen and camera in the browser. The desktop app can also suggest zooms based on where you clicked.</li>
              <li><strong>Editing.</strong> Cut pauses, rearrange clips, and add captions in the browser before sharing or downloading the video.</li>
              <li><strong>Projects and media.</strong> Save recordings as projects and return to them when you need to make changes.</li>
              <li><strong>Sharing and feedback.</strong> Share a link, choose who can watch, and let viewers leave comments at the moment they want to discuss.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">The details that make editing easier</h2>
            <p>When you cut a pause, the zooms still need to land on the right clicks. We made those effects follow the edited footage so they stay in place in the preview and the downloaded video.</p>
            <p className="mt-4">After a desktop recording, you can open the editor while the files upload and start watching the clips that are ready.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">The result</h2>
            <p>MyGlimpse is live. A support team can record an answer, trim the rough parts, add captions, and send one link to a customer.</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a href={productUrl} className="btn btn-secondary">Visit MyGlimpse</a>
              <BookingLink className="btn btn-primary">Discuss your product</BookingLink>
              <Link href={mvpChecklistPath} className="underline">Use the MVP scope checklist</Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
