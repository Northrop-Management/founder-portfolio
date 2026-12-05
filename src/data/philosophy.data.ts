export type PhilosophyObjectType =
  | "competence"
  | "building"
  | "competition"
  | "standards"
  | "comfort"
  | "institutions"
  | "failure"
  | "wealth"
  | "technology"
  | "india";

export type PhilosophyLayout = "text-left" | "object-left";
export type PhilosophyBackground = "off-white" | "pale-blue" | "navy";

export interface PhilosophyPerspective {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  background: PhilosophyBackground;
  layout: PhilosophyLayout;
  objectType: PhilosophyObjectType;
  modelPath: string | null;
  fallbackImage: string | null;
}

export const philosophyPageContent = {
  hero: {
    label: "05 — PHILOSOPHY",
    title: "Philosophy.",
    subtitle: "Thinking Beyond Convention.",
  },
  closing: {
    eyebrow: "FROM PERSPECTIVE TO PRACTICE",
    heading: ["Ideas shape institutions.", "Institutions shape outcomes."],
    description: "Explore the thinking behind the work.",
    links: [
      { label: "Explore Companies", href: "/companies" },
      { label: "Read Opinions", href: "/opinions" },
    ],
  },
};

export const philosophyPerspectives: PhilosophyPerspective[] = [
  {
    id: "competence",
    number: "01",
    category: "COMPETENCE",
    title: "On competence.",
    description:
      "Competence is the rarest form of capital. Money can be raised, people can be hired, technology can be bought. Judgment takes a decade and cannot be acquired on any other terms. Ambition without it is an expensive liability.",
    background: "off-white",
    layout: "text-left",
    objectType: "competence",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "building",
    number: "02",
    category: "BUILDING",
    title: "On building.",
    description:
      "Most businesses compete for a share of what already exists. I am interested in building what the market has not yet learned to expect. A good business earns revenue. An exceptional one changes the standard its industry is held to.",
    background: "pale-blue",
    layout: "object-left",
    objectType: "building",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "competition",
    number: "03",
    category: "COMPETITION",
    title: "On competition.",
    description:
      "A crowded market is not proof of opportunity. It is usually proof that nobody has found a better way and everybody has stopped looking. The openings are behind whatever an industry no longer questions.",
    background: "navy",
    layout: "text-left",
    objectType: "competition",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "standards",
    number: "04",
    category: "STANDARDS",
    title: "On standards.",
    description:
      "Standards are not aspirations, they are operating requirements. If excellence depends on who is watching, you do not have a culture of excellence. You have supervision.",
    background: "off-white",
    layout: "object-left",
    objectType: "standards",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "comfort",
    number: "05",
    category: "COMFORT",
    title: "On comfort.",
    description:
      "Every safe career is a slow transfer of your optionality onto someone else's balance sheet. Status is cheaper to issue than equity, which is why the professional track pays in it. I left while it was working, which is the only moment the decision carries information.",
    background: "off-white",
    layout: "text-left",
    objectType: "comfort",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "institutions",
    number: "06",
    category: "INSTITUTIONS",
    title: "On institutions.",
    description:
      "A business built around one exceptional person is a fragile business wearing a respectable name. The achievement is an organisation that produces exceptional outcomes without exceptional intervention every morning, and whose standards survive the people who set them.",
    background: "pale-blue",
    layout: "object-left",
    objectType: "institutions",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "failure",
    number: "07",
    category: "FAILURE",
    title: "On failure.",
    description:
      "Catastrophe almost never begins with one spectacular mistake. It begins with small compromises that harden into accepted practice, and by the time the problem is visible the organisation has built an entire system around it. Competence does not prevent collapse. It produces a better paper trail for it.",
    background: "navy",
    layout: "text-left",
    objectType: "failure",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "wealth",
    number: "08",
    category: "WEALTH",
    title: "On wealth.",
    description:
      "Capital is not the score, it is the permission structure. What it buys is the right to refuse the bad client, the bad transaction, the mandate that pays now and costs later. Anyone who has to say yes does not own a business, whatever the certificate says.",
    background: "off-white",
    layout: "object-left",
    objectType: "wealth",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "technology",
    number: "09",
    category: "TECHNOLOGY",
    title: "On technology.",
    description:
      "Technology should make competence more powerful, not make mediocrity cheaper. Codify the repeatable, automate the predictable, and reserve judgment for the problems where judgment is the entire product. Billing hours is a linear business wearing the language of expertise.",
    background: "pale-blue",
    layout: "text-left",
    objectType: "technology",
    modelPath: null,
    fallbackImage: null,
  },
  {
    id: "india",
    number: "10",
    category: "INDIA",
    title: "On India.",
    description:
      "We spent thirty years doing the world's work at a discount and called it growth. It was arbitrage, and arbitrage closes. The task is not to become a cheaper version of the developed world. It is to build something better, and the gap is nerve, not capability.",
    background: "off-white",
    layout: "object-left",
    objectType: "india",
    modelPath: null,
    fallbackImage: null,
  },
];
