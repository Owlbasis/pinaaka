import Image from "next/image";
import Link from "next/link";
import { myGlimpsePath } from "@/app/site";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import WhoWeHelp from "@/components/sections/WhoWeHelp";
import WhyThisWorks from "@/components/sections/WhyThisWorks";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Pricing from "@/components/sections/Pricing";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <div className="section-divider" />
      <WhoWeHelp />
      <HowItWorks />
      <div className="section-divider" />
      <WhyThisWorks />
      <section id="our-work" aria-labelledby="our-work-title" className="scroll-mt-24 py-12 md:py-16">
        <div className="container">
          <div className="grid items-center gap-8 rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 md:p-10 lg:grid-cols-2">
            <div>
              <h2 id="our-work-title" className="mb-4">MyGlimpse, from idea to launch</h2>
              <p className="mb-6 text-lg text-[var(--text-secondary)]">
                We built MyGlimpse so teams could record a walkthrough, polish it in their
                browser, and share it with one link.
              </p>
              <Link href={myGlimpsePath} className="btn btn-secondary">
                Read the MyGlimpse case study
              </Link>
            </div>
            <Image
              src="/images/myglimpse-editor.png"
              alt="MyGlimpse editor showing a video preview and captions"
              width={1200}
              height={630}
              sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 90vw"
              className="h-auto w-full rounded-2xl border border-[var(--border-soft)]"
            />
          </div>
        </div>
      </section>
      <Testimonials />
      <div className="section-divider" />
      <FAQ />
      <Pricing />
      <Footer />
    </main>
  );
}
