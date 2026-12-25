import BookingLink from "./BookingLink";
import Link from "next/link";

import Footer from "./sections/Footer";

type ServicePageProps = {
  title: string;
  introduction: string;
  sections: { heading: string; paragraphs?: string[]; items?: string[] }[];
  related: { href: string; label: string }[];
};

export default function ServicePage({ title, introduction, sections, related }: ServicePageProps) {
  return (
    <>
      <main className="section">
        <article className="container max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link href="/" className="underline">Charcoal Labs</Link>
          </nav>
          <h1 className="mb-6">{title}</h1>
          <p className="mb-8 text-xl text-[var(--text-secondary)]">{introduction}</p>
          <BookingLink className="btn btn-primary">Book a strategy call</BookingLink>
          {sections.map(({ heading, paragraphs, items }) => (
            <section key={heading} className="mt-12">
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">{heading}</h2>
              {paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mb-4 text-[var(--text-secondary)]">{paragraph}</p>
              ))}
              {items && (
                <ul className="list-disc space-y-2 pl-6 text-[var(--text-secondary)]">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <BookingLink className="btn btn-primary">Book a strategy call</BookingLink>
            {related.map(({ href, label }) => (
              <Link href={href} key={href} className="underline">{label}</Link>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
