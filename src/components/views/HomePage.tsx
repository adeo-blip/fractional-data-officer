"use client";

import { Hero } from "@/components/sections/Hero";
import {
  TrustedBy, Services, HowItWorks, AIFeatures, DashboardPreview,
  Statistics, PricingPreview, Testimonials, FAQ, ContactCTA,
} from "@/components/sections/HomeSections";

export function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <TrustedBy />
      <Services />
      <AIFeatures />
      <DashboardPreview />
      <Statistics />
      <PricingPreview />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
