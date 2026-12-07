import type { Metadata } from "next";
import NorthropManagementDetails from "@/components/home/NorthropManagementDetails";
import { companiesPageContent } from "@/data/companiesPage";

export const metadata: Metadata = {
  title: "Northrop Management | Companies",
  description:
    "Learn about Northrop Management's approach to financial intelligence, advisory, technology, and execution.",
};

export default function NorthropManagementPage() {
  return (
    <NorthropManagementDetails
      content={companiesPageContent.northropManagementAbout}
      websiteHref="https://northropindia.com/"
    />
  );
}
