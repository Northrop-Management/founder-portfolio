import type { Metadata } from "next";
import About from "@/components/home/About";
import AboutClosingCTA from "@/components/home/AboutClosingCTA";
import AboutExpertise from "@/components/home/AboutExpertise";
import AboutPageHero from "@/components/home/AboutPageHero";
import AboutStats from "@/components/home/AboutStats";

export const metadata: Metadata = {
  title: "About | Ashish Chaudhary",
};

export default function AboutPage() {
  return (
    <main className="bg-[#FAFAF8]">
      <AboutPageHero />
      <About />
      <AboutStats />
      <AboutExpertise />
      <AboutClosingCTA />
    </main>
  );
}
