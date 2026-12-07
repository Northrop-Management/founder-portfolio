import type { Metadata } from "next";
import BehindTheWork from "@/components/home/BehindTheWork";
import LessonsFromExperience from "@/components/home/LessonsFromExperience";
import ProjectsClosingPerspective from "@/components/home/ProjectsClosingPerspective";
import SelectedEngagements from "@/components/home/SelectedEngagements";

export const metadata: Metadata = {
  title: "Projects | Ashish Chaudhary",
};

export default function ProjectsPage() {
  return (
    <main>
      <SelectedEngagements />
      <BehindTheWork />
      <LessonsFromExperience />
      
    </main>
  );
}
