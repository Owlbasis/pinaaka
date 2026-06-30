import Navigation from "@/components/Navigation";
import AudienceSection from "@/components/sections/AudienceSection";
import CheckScope from "@/components/sections/CheckScope";
import Credibility from "@/components/sections/Credibility";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import LeadMagnet from "@/components/sections/LeadMagnet";
import OfferLadder from "@/components/sections/OfferLadder";
import Pricing from "@/components/sections/Pricing";
import ProblemSection from "@/components/sections/ProblemSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ResourcesSection from "@/components/sections/ResourcesSection";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="relative">
        <Hero />
        <ProblemSection />
        <AudienceSection />
        <OfferLadder />
        <CheckScope />
        <Credibility />
        <ProcessSection />
        <ResourcesSection />
        <Pricing />
        <LeadMagnet />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
