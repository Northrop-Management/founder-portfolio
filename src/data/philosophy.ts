
import {
  philosophyPerspectives,
  philosophyPageContent as newPageContent,
  type PhilosophyObjectType,
} from "@/data/philosophy.data";

export type PhilosophyObject = PhilosophyObjectType;

export interface PhilosophyItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  object: PhilosophyObject;
}

export const philosophyPageContent = {
  label: "05 / PHILOSOPHY",
  eyebrow: "THE FOUNDING PERSPECTIVE",
  heading: newPageContent.hero.subtitle,
  author: "Ashish Chaudhary",
};

export const philosophyData: PhilosophyItem[] = philosophyPerspectives.map(
  (perspective) => ({
    id: perspective.id,
    number: perspective.number,
    category: perspective.category,
    title: perspective.title,
    description: perspective.description,
    object: perspective.objectType,
  }),
);
