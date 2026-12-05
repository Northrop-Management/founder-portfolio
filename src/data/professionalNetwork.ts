export interface Company {
  id: number;
  name: string;
  category: string;
  description: string;
  logo: string;
  initials: string;
  details: CompanyDetails;
}

export interface CompanyDetails {
  title: string;
  subtitle?: string;
  byline?: string;
  paragraphs: string[];
  sectionTitle?: string;
  items?: {
    label: string;
    description?: string;
  }[];
  vision?: string;
  ctaLabel?: string;
}

export const companyPageContent = {
  label: "04 / COMPANIES",
  heading: "Three Entities.",
  highlightedHeading: "One Institutional Vision.",
  description:
    "Three distinct entities connected by a broader institutional vision, reflecting a commitment to professional excellence, independent thinking, and long-term value creation.",
};

const northropManagementDetails: CompanyDetails = {
  title: "Beyond Advisory. Building an Institution.",
  paragraphs: [
    "Northrop Management Private Limited is a management consulting and financial advisory firm focused on helping businesses navigate financial complexity, strengthen governance, manage risks, and make confident strategic decisions.",
    "Founded by Ashish Chaudhary, the firm brings together financial intelligence, independent judgment, and strategic thinking to support sustainable business growth and long-term value creation.",
  ],
  sectionTitle: "Our Core Expertise",
  items: [
    { label: "Management Consulting & Business Strategy" },
    { label: "Financial Advisory & Capital Planning" },
    { label: "Risk Management & Assurance" },
    { label: "Transaction Advisory & Due Diligence" },
    { label: "Financial Reporting & Governance" },
  ],
  ctaLabel: "Explore Northrop Management",
};

export const companies: Company[] = [
  {
    id: 1,
    name: "Northrop Management Private Limited",
    category: "Advisory & Consulting",
    description:
      "Financial intelligence, assurance, transaction advisory, risk, and governance solutions across India.",
    logo: "/images/companies/northrop-management.png",
    initials: "NM",
    details: northropManagementDetails,
  },
  {
    id: 2,
    name: "The Northrop Research Foundation",
    category: "Research Foundation",
    description:
      "Advancing knowledge and long-term value through research-led initiatives.",
    logo: "/images/companies/northrop-foundation.png",
    initials: "NR",
    details: {
      title: "NORTHROP RESEARCH FOUNDATION",
      subtitle: "Researching Today. Engineering Tomorrow.",
      byline: "An Initiative by Ashish Chaudhary",
      paragraphs: [
        "Northrop Research Foundation advances scientific research, emerging technologies, and engineering innovation.",
        "Its focus includes AI, drones, autonomous systems, aerospace, and defence technologies.",
      ],
      sectionTitle: "Key Research Areas",
      items: [
        {
          label: "Artificial Intelligence & Machine Learning",
          description: "AI-driven intelligent systems.",
        },
        {
          label: "Drone & UAV Technologies",
          description: "Unmanned aerial systems.",
        },
        {
          label: "Autonomous Systems & Robotics",
          description: "Robotics, automation, and navigation.",
        },
        {
          label: "Aerospace Engineering",
          description: "Advanced aviation and aerospace.",
        },
        {
          label: "Defence & Strategic Technologies",
          description: "Security and strategic innovation.",
        },
      ],
      vision:
        "Advance science, engineering, and future technologies through research and collaboration.",
      ctaLabel: "Explore Northrop Research Foundation",
    },
  },
  {
    id: 3,
    name: "Northrop LLP",
    category: "Limited Liability Partnership",
    description:
      "A distinct professional entity supporting Northrop's evolving institutional vision.",
    logo: "/images/companies/northrop-llp.png",
    initials: "NL",
    details: {
      ...northropManagementDetails,
      ctaLabel: "Explore Northrop LLP",
    },
  },
];