export interface Company {
  id: number;
  name: string;
  category: string;
  description: string;
  logo: string;
  initials: string;
}

export const companies: Company[] = [
  {
    id: 1,
    name: "Northrop Management Private Limited",
    category: "Advisory & Consulting",
    description:
      "An advisory firm delivering financial intelligence, assurance, transaction advisory, risk consulting, and governance solutions to organizations across India.",
    logo: "/images/companies/northrop-management.png",
    initials: "NM",
  },
  {
    id: 2,
    name: "The Northrop Research Foundation",
    category: "Research Foundation",
    description:
      "A distinct entity within the Northrop ecosystem, contributing to a broader institutional vision built around knowledge and long-term value.",
    logo: "/images/companies/northrop-foundation.png",
    initials: "NR",
  },
  {
    id: 3,
    name: "Northrop LLP",
    category: "Limited Liability Partnership",
    description:
      "A separate professional entity within the Northrop ecosystem, reflecting its evolving institutional structure and long-term ambitions.",
    logo: "/images/companies/northrop-llp.png",
    initials: "NL",
  },
];