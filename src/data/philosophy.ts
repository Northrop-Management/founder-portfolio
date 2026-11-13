
export type PhilosophyObject =
  | "layers"
  | "sphere"
  | "structure"
  | "network"
  | "growth";

export interface PhilosophyItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  object: PhilosophyObject;
}

export const philosophyData: PhilosophyItem[] = [
  {
    id: "integrity",
    number: "01",
    category: "INTEGRITY",
    title: "Ambition With Integrity",
    description:
      "Ambition and integrity are not competing forces. Sustainable progress demands the courage to pursue bold opportunities without compromising the principles that make success meaningful.",
    object: "sphere",
  },
  {
    id: "governance",
    number: "02",
    category: "GOVERNANCE",
    title: "Governance Before Growth",
    description:
      "Strong institutions are built on transparency, discipline, and accountability. Growth becomes truly valuable when supported by governance structures that inspire confidence and withstand scrutiny.",
    object: "structure",
  },
  {
    id: "judgment",
    number: "03",
    category: "JUDGMENT",
    title: "Facts Before Assumptions",
    description:
      "Meaningful decisions begin with evidence, independent judgment, and the willingness to question conventional wisdom. Clarity emerges when facts take precedence over narratives.",
    object: "network",
  },
  {
    id: "institutional-excellence",
    number: "04",
    category: "INSTITUTIONAL EXCELLENCE",
    title: "Build to Global Standards",
    description:
      "Indian institutions should aspire to operate as equals on the global stage, not merely benchmark themselves against established leaders. Excellence requires independent thinking, uncompromising rigour, and global fluency.",
    object: "layers",
  },
  {
    id: "long-term-value",
    number: "05",
    category: "LONG-TERM VALUE",
    title: "Growth That Moves Everyone Forward",
    description:
      "Lasting economic progress must extend beyond individual success. India's future depends on institutions that combine bold ambition with responsibility, creating opportunities and value across society.",
    object: "growth",
  },
];
