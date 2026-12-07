import type { Metadata } from "next";
import InstitutionDetailsPage from "@/components/home/InstitutionDetailsPage";
import { companiesPageContent } from "@/data/companiesPage";

export const metadata: Metadata = {
  title: "Northrop Management | Companies",
  description:
    "Learn about Northrop Management's approach to financial intelligence, advisory, technology, and execution.",
};

export default function NorthropManagementPage() {
  return (
    <InstitutionDetailsPage
      content={companiesPageContent.northropManagementAbout}
      websiteHref="https://northropindia.com/"
    />
  );
}
