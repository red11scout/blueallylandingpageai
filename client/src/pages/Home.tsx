/**
 * BlueAlly AI Landing Page
 * 
 * DESIGN PHILOSOPHY: "The Data Constellation" - Cosmic Minimalism
 * - Deep space navy backgrounds with luminescent data visualizations
 * - Electric cyan and teal accents for key statistics and CTAs
 * - Asymmetric layouts with scroll-triggered storytelling
 * - Space Grotesk + Inter typography for modern, authoritative feel
 */

import { motion } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import CrisisSection from "@/components/sections/CrisisSection";
import PitfallsSection from "@/components/sections/PitfallsSection";
import SolutionSection from "@/components/sections/SolutionSection";
import MethodologySection from "@/components/sections/MethodologySection";
import SuccessStoriesSection from "@/components/sections/SuccessStoriesSection";
import AdvantageSection from "@/components/sections/AdvantageSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      
      <main>
        <HeroSection />
        <CrisisSection />
        <PitfallsSection />
        <SolutionSection />
        <MethodologySection />
        <SuccessStoriesSection />
        <AdvantageSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
}
