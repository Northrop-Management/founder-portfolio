
export type ImpactItem = {
  id: string;
  number: string;
  suffix: string;
  title: string;
  description: string;
  object: "finance" | "network" | "globe" | "structure";
  numeric: boolean;
};

export const impactData: ImpactItem[] = [
  {
    id: "balance-sheets",
    number: "6",
    suffix: "B+",
    title: "Balance Sheets",
    description: "Financial scale under advisory experience.",
    object: "finance",
    numeric: true,
  },
  {
    id: "engagements",
    number: "100",
    suffix: "+",
    title: "Advisory Engagements",
    description: "Across financial and business challenges.",
    object: "network",
    numeric: true,
  },
  {
    id: "global",
    number: "Global",
    suffix: "",
    title: "Professional Perspective",
    description: "Experience across different business environments.",
    object: "globe",
    numeric: false,
  },
  {
    id: "complexity",
    number: "Complex",
    suffix: "",
    title: "Business Environments",
    description: "Navigating decisions, governance and risk.",
    object: "structure",
    numeric: false,
  },
];
