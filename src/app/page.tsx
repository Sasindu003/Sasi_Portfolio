import React from "react";
import { ContactCtaFooter } from "@/components/ContactCtaFooter";
import { FaqSection } from "@/components/FaqSection";
import { FeaturedWorks } from "@/components/FeaturedWorks";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { ProcessSection } from "@/components/ProcessSection";
import { RecognitionSection } from "@/components/RecognitionSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TechStrip } from "@/components/TechStrip";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <TechStrip />
        <IntroSection />
        <FeaturedWorks />
        <ServicesSection />
        <RecognitionSection />
        <ProcessSection />
        <FaqSection />
      </main>
      <ContactCtaFooter />
    </div>
  );
}
