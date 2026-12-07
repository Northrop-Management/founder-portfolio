import type { Metadata } from "next";
import NorthropResearchFoundationDetails from "@/components/home/NorthropResearchFoundationDetails";

export const metadata: Metadata = {
  title: "Northrop Research Foundation | Companies",
  description:
    "Learn about Northrop Research Foundation's research-led institutional mission.",
};

export default function ResearchFoundationPage() {
  return <NorthropResearchFoundationDetails />;
}
