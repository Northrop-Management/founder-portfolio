import type { Metadata } from "next";
import CompaniesInstitutions from "@/components/home/CompaniesInstitutions";

export const metadata: Metadata = {
  title: "Companies | Ashish Chaudhary",
};

export default function CompaniesPage() {
  return (
    <main>
      <CompaniesInstitutions />
    </main>
  );
}
