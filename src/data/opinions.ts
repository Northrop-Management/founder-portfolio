export type OpinionArtwork =
  | "institution"
  | "trust"
  | "founder"
  | "business"
  | "leadership"
  | "economy"
  | "governance";

export type Opinion = {
  id: string;
  number: string;
  navigationTitle: string;
  category: string;
  heading: string;
  highlight: string;
  description: string;
  artwork: OpinionArtwork;
  articleTitle?: string;
  articleUrl?: string;
};

export const opinionIntroduction = {
  label: "06 / Opinions & Perspectives",
  heading: ["Opinions &", "Perspectives."],
  statement:
    "I share perspectives on governance, leadership, business building, and the questions most people avoid asking.",
};

export const opinions: Opinion[] = [
  {
    id: "institution-building",
    number: "01",
    navigationTitle: "Institution Building",
    category: "Institution Building",
    heading: "Indian institutions should set the benchmark.",
    highlight: "benchmark.",
    description:
      "Why should Indian advisory firms spend their existence measuring themselves against the global four? We should be building institutions with comparable rigour, global standards and the ambition to become the benchmark ourselves.India possesses the intellectual capital, professional expertise and entrepreneurial ambition necessary to build institutions of global significance. The challenge lies in moving beyond conventional service models and developing independent capabilities, stronger institutional frameworks and a culture of uncompromising excellence.",
    artwork: "institution",
    articleTitle: "Indian Businesses Aren't Built to Go Global",
    articleUrl: "https://www.linkedin.com/in/ashish-chaudhary-md/",
  },
  {
    id: "trust-economics",
    number: "02",
    navigationTitle: "Trust & Economics",
    category: "Trust & Economics",
    heading: "Trust is an economic asset.",
    highlight: "economic asset.",
    description:
      "Poor financial reporting and weak assurance impose a cost on every honest Indian business. The market does not always call it a trust discount, but it prices that uncertainty into capital, valuations and investment decisions.",
    artwork: "trust",
    articleTitle:
      "Before GST, Before Customs, Indian Business Pays an Older Tax: Disbelief",
    articleUrl: "https://www.linkedin.com/in/ashish-chaudhary-md/",
  },
  {
    id: "founder-dependency",
    number: "03",
    navigationTitle: "Founder Dependency",
    category: "Founder Dependency",
    heading:
      "Most businesses are more dependent on their founders than they admit.",
    highlight: "dependent on their founders",
    description:
      "A profitable business is not necessarily a well-built business. If an organisation cannot operate without the promoter's constant intervention, it has not achieved institutional independence.",
    artwork: "founder",
    articleTitle: "Is Your Dream Business Actually a Nightmare to Run?",
    articleUrl: "https://www.linkedin.com/in/ashish-chaudhary-md/",
  },
  {
    id: "building-businesses",
    number: "04",
    navigationTitle: "Building Businesses",
    category: "Building Businesses",
    heading: "India needs more builders and fewer spectators.",
    highlight: "builders",
    description:
      "We have enough people optimising their careers within established systems. We need more people willing to create institutions, intellectual property and businesses that solve problems rather than merely participate in existing markets.",
    artwork: "business",
  },
  {
    id: "leadership-accountability",
    number: "05",
    navigationTitle: "Leadership & Accountability",
    category: "Leadership & Accountability",
    heading:
      "Leadership must carry accountability alongside authority.",
    highlight: "accountability",
    description:
      "Executive compensation, board independence and fiduciary responsibility deserve a more serious conversation. Seniority should not provide insulation from consequences.",
    artwork: "leadership",
  },
  {
    id: "indias-economic-model",
    number: "06",
    navigationTitle: "India's Economic Model",
    category: "India's Economic Model",
    heading: "India's economic model must be its own.",
    highlight: "its own.",
    description:
      "India should not have to choose between copying the American model and the Chinese model. We should build an economy with global ambition, institutional integrity and prosperity that reaches beyond a handful of cities and businesses.",
    artwork: "economy",
    articleTitle:
      "Why India Cannot Grow at Par with China or the United States Until Economic Activity Stops Sitting in Ten Cities",
    articleUrl: "https://www.linkedin.com/in/ashish-chaudhary-md/",
  },
  {
    id: "governance-integrity",
    number: "07",
    navigationTitle: "Governance & Integrity",
    category: "Governance & Integrity",
    heading:
      "Governance matters most where scrutiny is weakest.",
    highlight: "scrutiny is weakest.",
    description:
      "CSR funds, nonprofit capital and public-interest institutions deserve the same seriousness of financial oversight and accountability as commercial enterprises. Good intentions are not evidence of good outcomes.",
    artwork: "governance",
    articleTitle:
      "CSR in India Doesn't Fund the Best NGOs. It Funds the Best-Presenting Ones.",
    articleUrl: "https://www.linkedin.com/in/ashish-chaudhary-md/",
  },
];

export const disagreementNote = {
  paragraphs: [
    "These are my opinions, not institutional declarations or claims of universal truth. I am comfortable being challenged, provided the argument is supported by evidence and reasoning.",
    "I have no interest in making every reader agree with me. I would rather have a serious disagreement than comfortable agreement built on an unexamined assumption.",
  ],
  closing:
    "The objective is not to have the last word. It is to ask better questions, challenge weak assumptions and make a case for building better institutions.",
};
