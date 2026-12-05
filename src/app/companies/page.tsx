import type { Metadata } from "next";
import CompaniesClosingCTA from "@/components/home/CompaniesClosingCTA";
import CompaniesInstitutions from "@/components/home/CompaniesInstitutions";
import CompaniesPageHero from "@/components/home/CompaniesPageHero";

export const metadata: Metadata = {
  title: "Companies | Ashish Chaudhary",
};

export default function CompaniesPage() {
  return (
    <main>
      <CompaniesPageHero />
      <CompaniesInstitutions />
      <CompaniesClosingCTA />
    </main>
  );
}
