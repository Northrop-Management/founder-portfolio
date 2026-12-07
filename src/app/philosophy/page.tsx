import type { Metadata } from "next";
import PhilosophyScrollExperience, {
  PhilosophyClosingSection,
} from "@/components/home/PhilosophyScrollExperience";

export const metadata: Metadata = {
  title: "Philosophy | Ashish Chaudhary",
  description:
    "Ten founding perspectives on competence, building, institutions, and the work of creating lasting outcomes.",
};

export default function PhilosophyPage() {
  return (
    <main>
      <PhilosophyScrollExperience />
     
    </main>
  );
}
