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
      "Financial intelligence, assurance, transaction advisory, risk, and governance solutions across India.",
    logo: "/images/companies/northrop-management.png",
    initials: "NM",
  },
  {
    id: 2,
    name: "The Northrop Research Foundation",
    category: "Research Foundation",
    description:
      "Advancing knowledge and long-term value through research-led initiatives.",
    logo: "/images/companies/northrop-foundation.png",
    initials: "NR",
  },
  {
    id: 3,
    name: "Northrop LLP",
    category: "Limited Liability Partnership",
    description:
      "A distinct professional entity supporting Northrop's evolving institutional vision.",
    logo: "/images/companies/northrop-llp.png",
    initials: "NL",
  },
];