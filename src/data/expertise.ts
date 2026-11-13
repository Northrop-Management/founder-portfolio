
export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  areas: string[];
}

export const expertiseData: ExpertiseItem[] = [
  {
    id: "assurance-reporting",
    number: "01",
    title: "Assurance & Financial Reporting",
    description:
      "Statutory audits, group reporting, financial oversight, and assurance engagements that strengthen reporting integrity and institutional confidence.",
    areas: [
      "Statutory Audit",
      "Group Reporting",
      "Financial Assurance",
    ],
  },
  {
    id: "forensic-insolvency",
    number: "02",
    title: "Forensic & Insolvency Advisory",
    description:
      "Experience across forensic reviews, insolvency-related audits, and complex corporate situations requiring evidence-led assessment and independent judgment.",
    areas: [
      "Forensic Reviews",
      "CIRP Audits",
      "Investigations",
    ],
  },
  {
    id: "transaction-advisory",
    number: "03",
    title: "Transaction Advisory & Due Diligence",
    description:
      "Financial due diligence, buy-side assessments, post-merger advisory, and transaction support to help organizations evaluate risk and make informed investment decisions.",
    areas: [
      "Financial Due Diligence",
      "M&A",
      "Buy-Side Advisory",
    ],
  },
  {
    id: "risk-monitoring",
    number: "04",
    title: "Risk, Monitoring & Internal Audit",
    description:
      "Specialized monitoring, internal audits, and risk-focused reviews across financial services, infrastructure, and operating businesses.",
    areas: [
      "Internal Audit",
      "Monitoring",
      "Risk Assessment",
    ],
  },
  {
    id: "governance-strategy",
    number: "05",
    title: "Corporate Governance & Strategic Advisory",
    description:
      "Advisory perspectives connecting governance, accountability, financial intelligence, and business strategy to support responsible institutional growth.",
    areas: [
      "Governance",
      "Strategy",
      "Institutional Advisory",
    ],
  },
  {
    id: "social-sector",
    number: "06",
    title: "Social Sector & Grant Advisory",
    description:
      "Grant administration, governance oversight, and impact assessment for non-profit organizations, helping strengthen transparency and responsible use of funds.",
    areas: [
      "Grant Management",
      "NGO Governance",
      "Impact Assessment",
    ],
  },
];
