"use client";

import Link from "next/link";
import { bookingUrl, myGlimpsePath } from "@/app/site";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import WhoWeHelp from "@/components/sections/WhoWeHelp";
import WhyThisWorks from "@/components/sections/WhyThisWorks";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Pricing from "@/components/sections/Pricing";
import Footer from "@/components/sections/Footer";

// Google Form for Talent Applications
const TALENT_FORM_URL = "https://forms.gle/BgGQK3o2tJCiJosx9";

export default function Home() {
  const openTalentForm = () => {
    window.open(TALENT_FORM_URL, "_blank", "noopener,noreferrer");
  };

  const openCalendar = () => {
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="relative">
      <Navigation
        onBookCall={openCalendar}
        onApplyTalent={openTalentForm}
      />
      <Hero
        onBookCall={openCalendar}
        onApplyTalent={openTalentForm}
      />
      <div className="section-divider" />
      <WhoWeHelp />
      <section className="section">
        <div className="container max-w-3xl">
          <h2 className="mb-4 text-3xl font-bold">How we built MyGlimpse</h2>
          <p className="mb-6 text-lg text-[var(--text-secondary)]">
            We built the frontend and backend for Glimpse, a screen recorder that lets teams
            edit videos in the browser and share them with a link.
          </p>
          <Link href={myGlimpsePath} className="btn btn-secondary">Read the MyGlimpse case study</Link>
        </div>
      </section>
      <HowItWorks />
      <div className="section-divider" />
      <WhyThisWorks />
      <Testimonials onBookCall={openCalendar} />
      <div className="section-divider" />
      <FAQ />
      <Pricing onBookCall={openCalendar} />
      <Footer />

    </main>
  );
}
