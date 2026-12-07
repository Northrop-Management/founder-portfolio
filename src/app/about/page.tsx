import type { Metadata } from "next";
import About from "@/components/home/About";
import AboutExpertise from "@/components/home/AboutExpertise";
import AboutStats from "@/components/home/AboutStats";

export const metadata: Metadata = {
  title: "About | Ashish Chaudhary",
};

export default function AboutPage() {
  return (
    <main className="bg-[#FAFAF8]">
      <About />
      <AboutStats />
      <AboutExpertise />
    </main>
  );
}
