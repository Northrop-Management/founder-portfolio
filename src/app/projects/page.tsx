import type { Metadata } from "next";
import BehindTheWork from "@/components/home/BehindTheWork";
import LessonsFromExperience from "@/components/home/LessonsFromExperience";
import ProjectsClosingPerspective from "@/components/home/ProjectsClosingPerspective";
import ProjectsPageHero from "@/components/home/ProjectsPageHero";
import SelectedEngagements from "@/components/home/SelectedEngagements";

export const metadata: Metadata = {
  title: "Projects | Ashish Chaudhary",
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsPageHero />
      <SelectedEngagements />
      <BehindTheWork />
      <LessonsFromExperience />
      <ProjectsClosingPerspective />
    </main>
  );
}
