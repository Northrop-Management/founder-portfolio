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
      "Competence is the rarest form of capital. Money can be raised, people can be hired, and technology can be bought. Judgment, however, takes a decade of experience, discipline, and continuous learning to develop, and cannot be acquired on any other terms. True competence lies in the ability to navigate complexity, make sound decisions under uncertainty, and recognise opportunities where others see obstacles. Ambition without competence is an expensive liability, while ambition grounded in sound judgment becomes the foundation for sustainable growth and lasting institutional value.",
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
      "Most businesses compete for a share of what already exists. I am interested in building what the market has not yet learned to expect. True entrepreneurship lies not merely in identifying opportunities but in creating them through independent thinking, strategic clarity, and the courage to challenge established conventions. A good business earns revenue and delivers value to its customers. An exceptional one goes beyond commercial success, redefines expectations, and changes the standard its industry is held to. The ultimate ambition should be to build institutions that remain relevant, influential, and valuable long after their initial success.",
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
      "A crowded market is not proof of opportunity. It is usually proof that nobody has found a better way and everybody has stopped looking. Real opportunities emerge when conventional thinking is challenged, established practices are questioned, and overlooked problems are approached with a fresh perspective. The openings are behind whatever an industry no longer questions. Meaningful innovation requires the courage to look beyond existing competition, identify structural inefficiencies, and develop solutions that redefine what customers and institutions have come to expect.",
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
      "Standards are not aspirations; they are operating requirements. If excellence depends on who is watching, you do not have a culture of excellence. You have supervision. True excellence is reflected in the consistency of decisions, the discipline of everyday operations, and the willingness to uphold principles even when no one is watching. Strong institutions are built when accountability becomes an inherent responsibility rather than an imposed obligation. The highest standards are not demonstrated through occasional achievements, but through a sustained commitment to quality, integrity, and continuous improvement.",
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
      "only moment the decision carries information.Every safe career is a slow transfer of your optionality onto someone else's balance sheet. Status is cheaper to issue than equity, which is why the professional track pays in it. Over time, the comfort of predictable progression can quietly diminish the freedom to make independent choices, take meaningful risks, and build something of one's own. I left while it was working, which is the only moment the decision carries information. The decision was not driven by dissatisfaction but by the conviction that genuine independence requires the willingness to exchange established certainty for ownership, responsibility, and the possibility of creating lasting value.",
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
      "A business built around one exceptional person is a fragile business wearing a respectable name. The achievement is an organisation that produces exceptional outcomes without exceptional intervention every morning, and whose standards survive the people who set them. True institutional strength lies in building reliable systems, developing capable teams, and embedding accountability into everyday operations. Leadership should create independence rather than dependency, ensuring that knowledge, judgment, and responsibility are distributed throughout the organisation. The ultimate measure of a successful institution is not how effectively it functions under its founder, but how consistently it continues to deliver excellence in their absence.",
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
      "Catastrophe almost never begins with one spectacular mistake. It begins with small compromises that harden into accepted practice, and by the time the problem is visible, the organisation has built an entire system around it. Repeated exceptions gradually become conventions, accountability weakens, and warning signs are overlooked in favour of short-term convenience. The greatest institutional risks often emerge not from a lack of intelligence, but from the collective willingness to tolerate what should never have been acceptable. Without integrity, independent judgment, and the courage to challenge established practices, even the most capable organisations become vulnerable. Competence does not prevent collapse. It produces a better paper trail for it.",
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
      " Capital is not the score; it is the permission structure. What it buys is the right to refuse the bad client, the bad transaction, and the mandate that pays now and costs later. Financial independence provides the freedom to make decisions based on conviction rather than necessity, to protect institutional integrity, and to prioritise long-term value over immediate commercial gains. The true strength of capital lies not in how much an organisation accumulates, but in how effectively it preserves its independence and negotiating power. Anyone who has to say yes does not own a business, whatever the certificate says.",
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
      "Technology should make competence more powerful, not make mediocrity cheaper. Codify the repeatable, automate the predictable, and reserve judgment for the problems where judgment is the entire product. The real value of technology lies in its ability to amplify human expertise, eliminate operational inefficiencies, and create systems that deliver consistent outcomes at scale. Organisations should invest in technology not simply to reduce costs, but to increase the quality, precision, and impact of their work. Expertise becomes truly valuable when it can generate outcomes beyond the limitations of individual time and effort. Billing hours is a linear business wearing the language of expertise.",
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
      "We spent thirty years doing the world's work at a discount and called it growth. It was arbitrage, and arbitrage closes. Sustainable progress cannot depend indefinitely on cost advantages, outsourced expertise, or the execution of ideas conceived elsewhere. The next chapter must be defined by original thinking, technological innovation, intellectual ownership, and the creation of institutions capable of setting global standards. India has the talent, resources, and intellectual capacity to move beyond being a service provider and become a creator of globally significant businesses. The task is not to become a cheaper version of the developed world. It is to build something better, and the gap is nerve, not capability.",
    background: "off-white",
    layout: "object-left",
    objectType: "india",
    modelPath: null,
    fallbackImage: null,
  },
];
