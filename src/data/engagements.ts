
export interface Engagement {
  id: string;
  name: string;
  detail?: string;
}

export interface EngagementCategory {
  id: string;
  label: string;
  title: string;
  description: string;
  companies: Engagement[];
}

export const engagementPageContent = {
  label: "03 / PROJECTS",
  heading: "Experience Across",
  highlightedHeading: "Institutions.",
  description: "Selected professional engagements across diverse industries.",
  disclaimer:
    "Selected professional engagements — not necessarily direct clients.",
};

export const engagementHeroContent = {
  label: "03 — SELECTED ENGAGEMENTS",
  heading: {
    first: "Selected",
    second: "Engagements.",
  },
  tagline: "Experience. Perspective. Institutional understanding.",
};

export const behindTheWorkContent = {
  label: "BEHIND THE WORK",
  firstStatement: "Most people learn business from companies that worked.",
  secondStatement: "I learned it from companies that did not.",
  perspectiveLabel: "A PROFESSIONAL PERSPECTIVE",
  paragraphs: [
    "For three years I examined businesses under assignments from public sector banks and insolvency tribunals.",
    "Four vantage points on the same object: the company as it reports itself, as its lender sees it, as an investigator finds it, and as it looks once it has already failed.",
    "Very few people get all four, and the combination is worth more than any single one of them.",
  ],
  transition: "What follows is what the work actually taught me.",
  nextSectionId: "lessons-from-experience",
};

export const engagementCategories: EngagementCategory[] = [
  {
    id: "financial",
    label: "Financial",
    title: "Financial Institutions & Infrastructure",
    description:
      "Professional engagements involving financial institutions, NBFCs, and infrastructure financiers.",
    companies: [
      { id: "ptc", name: "PTC India Financial Services" },
      { id: "hero", name: "Hero FinCorp" },
      {
        id: "tfci",
        name: "Tourism Finance Corporation of India",
      },
      { id: "ifci", name: "IFCI Factors" },
      { id: "rec", name: "REC Limited" },
      {
        id: "aseem",
        name: "Aseem Infrastructure Finance",
      },
    ],
  },
  {
    id: "forensic",
    label: "Forensic",
    title: "Forensic & Insolvency",
    description:
      "Selected forensic and insolvency-related assignments undertaken across different professional capacities.",
    companies: [
      {
        id: "ballarpur",
        name: "Ballarpur Industries",
        detail: "CIRP Audit — Under RP: KPMG",
      },
      {
        id: "nimitaya",
        name: "Nimitaya Hotel & Resorts",
      },
      { id: "cmi", name: "CMI Limited" },
      { id: "scott", name: "Scott Garments" },
      {
        id: "tijaria",
        name: "Tijaria Polypipes Limited",
      },
      {
        id: "supreme",
        name: "Supreme Tex Mart",
      },
      {
        id: "eternity",
        name: "Eternity Petroleum Const.",
      },
      {
        id: "eci",
        name: "ECI Infra Towers",
      },
    ],
  },
  {
    id: "transactions",
    label: "Transactions",
    title: "Transaction & Corporate Advisory",
    description:
      "Experience involving post-merger work, financial due diligence, reporting, and buy-side advisory.",
    companies: [
      {
        id: "findi",
        name: "Findi–TSI",
        detail: "Post-merger advisory",
      },
      {
        id: "tsi",
        name: "Transaction Solutions International (India)",
        detail: "Statutory audit & group reporting",
      },
      {
        id: "bankit",
        name: "Bankit Services",
        detail: "Statutory audit & group reporting",
      },
      {
        id: "mdasinfra",
        name: "M DAS Infra",
        detail: "Buy-side due diligence & strategy",
      },
      {
        id: "mdasretails",
        name: "M DAS Retails LLP",
        detail: "Buy-side due diligence & strategy",
      },
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring",
    title: "Monitoring & Internal Audit",
    description:
      "Specialized monitoring and internal audit experience across operating businesses and infrastructure.",
    companies: [
      {
        id: "ptc-monitoring",
        name: "PTC India Finance",
      },
      {
        id: "galaxy",
        name: "Galaxy Automobiles",
      },
      {
        id: "focus",
        name: "Focus Energy",
      },
      {
        id: "pinkcity",
        name: "Pink City Expressway",
      },
    ],
  },
  {
    id: "social",
    label: "Social Sector",
    title: "Social Sector & Grant Advisory",
    description:
      "Northrop Management's grant management engagements supporting governance, impact assessment, and grant administration.",
    companies: [
      {
        id: "hrdya",
        name: "Hrdya Sara's Foundation",
      },
      {
        id: "luv",
        name: "Luv 2 Care Foundation",
      },
      {
        id: "canheal",
        name: "Canheal Foundation",
      },
      {
        id: "deepak",
        name: "Deepak Gupta Foundation",
      },
      {
        id: "motherhood",
        name: "Motherhood Foundation",
      },
      {
        id: "meals",
        name: "Meals of Happiness",
      },
    ],
  },
];
