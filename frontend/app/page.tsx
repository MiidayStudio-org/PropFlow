import React from "react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { ProblemSolutionSection } from "../components/ProblemSolutionSection";
import { ScraperEngineSection } from "../components/ScraperEngineSection";
import { AIIntelligenceSection } from "../components/AIIntelligenceSection";
import { WorkflowSection } from "../components/WorkflowSection";
import { FinalCTASection } from "../components/FinalCTASection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#070708] text-white font-sans selection:bg-[#FF7A45] selection:text-white overflow-x-hidden">
      {/* 1. Header Navigation with Centered Spotlight Bar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section + Interactive Kanban Mockup + Trusted By Strip */}
        <Hero />

        {/* 3. Split Feature Highlight ("Faster, Smarter Pipeline Management") */}
        <ProblemSolutionSection />

        {/* 4. Asymmetric 4-Card Bento Grid ("Save time and close more deals") */}
        <ScraperEngineSection />

        {/* 5. Project-Specific Live Scraped Inventory & AI MatchScore Simulator */}
        <AIIntelligenceSection />

        {/* 6. Project-Specific 4-Stage Real Estate Pipeline Workflow */}
        <WorkflowSection />

        {/* 7. Large Editorial Statement CTA */}
        <FinalCTASection />

        {/* 8. 4-Column Portrait Testimonial Cards */}
        <TestimonialsSection />
      </main>

      {/* 9. Minimal Dark Footer */}
      <Footer />
    </div>
  );
}
