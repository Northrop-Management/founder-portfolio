
export type JourneyChapter = {
  id: string;
  number: string;
  label: string;
  heading: string;
  description: string;
  highlights: string[];
  visual: "foundation" | "growth" | "leadership" | "northrop";
  accent: string;
  background: string;
};

export const journeyData = {
  eyebrow: "03 / PROFESSIONAL JOURNEY",

  heading: "THE JOURNEY.",

  subtitle: "From Experience to Leadership",

  description:
    "Every chapter brings a different perspective. Together, they shape the way he leads today.",

  chapters: [
    {
      id: "foundation",
      number: "01",
      label: "THE FOUNDATION",
      heading: "Where It Began.",
      description:
        "Before the leadership roles and business decisions came the foundations — learning how organisations work, how financial decisions are made, and why the details matter.",
      highlights: [
        "Education and early professional development",
        "Financial and business fundamentals",
        "A disciplined approach to problem-solving",
      ],
      visual: "foundation",
      accent: "#3B82F6",
      background: "#101827",
    },
    {
      id: "growth",
      number: "02",
      label: "PROFESSIONAL GROWTH",
      heading: "Learning Through Complexity.",
      description:
        "Experience brings a different kind of understanding. Working through demanding financial and business situations means learning to look beyond the immediate problem and consider what comes next.",
      highlights: [
        "Complex business environments",
        "Financial analysis and strategic evaluation",
        "Working with different stakeholders",
      ],
      visual: "growth",
      accent: "#5B9BFF",
      background: "#111A2B",
    },
    {
      id: "leadership",
      number: "03",
      label: "LEADERSHIP",
      heading: "From Analysis to Decisions.",
      description:
        "Over time, the work becomes less about finding an answer and more about understanding which questions need to be asked. Leadership requires judgement, accountability, and the ability to see the wider picture.",
      highlights: [
        "Strategic decision-making",
        "Governance and accountability",
        "Understanding wider business priorities",
      ],
      visual: "leadership",
      accent: "#00D9FF",
      background: "#0B1625",
    },
    {
      id: "northrop",
      number: "04",
      label: "NORTHROP MANAGEMENT",
      heading: "Building Something That Lasts.",
      description:
        "Northrop Management represents the next chapter — bringing experience, independent thinking, and a clear approach to complex business decisions into one advisory institution.",
      highlights: [
        "The thinking behind Northrop Management",
        "Clarity, governance and long-term value",
        "Building trusted professional relationships",
      ],
      visual: "northrop",
      accent: "#00D9FF",
      background: "#080E1B",
    },
  ] satisfies JourneyChapter[],
};
