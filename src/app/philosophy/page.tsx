import type { Metadata } from "next";
import PhilosophyHero from "@/components/home/PhilosophyHero";
import PhilosophyPerspectiveSection from "@/components/home/PhilosophyPerspectiveSection";
import PhilosophyClosingCTA from "@/components/home/PhilosophyClosingCTA";
import { philosophyPerspectives } from "@/data/philosophy.data";

export const metadata: Metadata = {
  title: "Philosophy | Ashish Chaudhary",
  description:
    "Ten founding perspectives on competence, building, institutions, and the work of creating lasting outcomes.",
};

export default function PhilosophyPage() {
  return (
    <main>
      <PhilosophyHero />
      {philosophyPerspectives.map((perspective) => (
        <PhilosophyPerspectiveSection
          key={perspective.id}
          perspective={perspective}
        />
      ))}
      <PhilosophyClosingCTA />
    </main>
  );
}
