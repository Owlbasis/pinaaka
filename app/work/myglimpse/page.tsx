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
  "MyGlimpse Case Study: Screen Recording SaaS | Charcoal Labs",
  "How Charcoal Labs built the frontend and backend for MyGlimpse, a SaaS product for screen recording, browser-based video editing, and sharing.",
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
            <h1 className="mb-6">Building MyGlimpse, a screen recording and video editing SaaS</h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Charcoal Labs built the frontend and backend for Glimpse. Teams can record a
              walkthrough, edit it in their browser, and send a link for viewers to watch and
              respond.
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
            <p>Teams use screen recordings for product demos, support walkthroughs, and project updates. Getting a useful video to a viewer can mean switching between a recorder, a video editor, and a hosting tool. Feedback then arrives separately from the part of the video it refers to. Glimpse brings that workflow into one product.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">What Charcoal Labs built</h2>
            <ul className="list-disc space-y-3 pl-6">
              <li><strong>Capture.</strong> Users can record screen and camera in the browser. The optional desktop recorder captures cursor movement separately so the editor can use click positions to suggest zooms.</li>
              <li><strong>Editing.</strong> The web editor lets users reorder clips, cut pauses, adjust cursor effects, add captions, and change the layout before exporting.</li>
              <li><strong>Projects and media.</strong> The backend supports accounts, video projects, and media uploads so recordings can be opened again for additional editing and sharing.</li>
              <li><strong>Sharing and feedback.</strong> A share link opens a viewer that supports access settings, playback, and comments tied to moments in the video.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">The engineering challenge</h2>
            <p>A desktop recording carries both the video and timing data for cursor movement. Edits such as cutting a pause change when an event appears in the finished project. The editor and export use the same project timeline so timing-sensitive effects can stay aligned with the edited footage.</p>
            <p className="mt-4">Desktop uploads can also finish at different times. The editor can open while recordings are still uploading, show which clips are ready, and let users play a ready clip while other clips finish.</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">The result</h2>
            <p>Glimpse is available as a live product. Users can capture a screen recording, finish it in the web editor, and share a viewer link from the same project.</p>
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
