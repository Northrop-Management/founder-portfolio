import type { Metadata } from "next";
import ArticlesAndOpinions from "@/components/home/ArticlesAndOpinions";
import OpinionsPageHero from "@/components/home/OpinionsPageHero";

export const metadata: Metadata = {
  title: "Opinions | Ashish Chaudhary",
  description:
    "Perspectives on governance, leadership, business building, and the questions most people avoid asking.",
};

export default function OpinionsPage() {
  return (
    <main>
      <OpinionsPageHero />
      <ArticlesAndOpinions />
    </main>
  );
}
