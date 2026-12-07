import type { Metadata } from "next";
import InstitutionDetailsPage from "@/components/home/InstitutionDetailsPage";
import { companiesPageContent } from "@/data/companiesPage";

export const metadata: Metadata = {
  title: "Northrop Research Foundation | Companies",
  description:
    "Learn about Northrop Research Foundation's research-led institutional mission.",
};

export default function ResearchFoundationPage() {
  return (
    <InstitutionDetailsPage
      content={companiesPageContent.researchFoundationAbout}
      websiteHref="https://northropindia.com/"
    />
  );
}
