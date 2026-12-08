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
  description: string[];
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
    description: [
      "Why should Indian advisory firms spend their existence measuring themselves against the global four? We should be building institutions with comparable rigour, global standards and the ambition to become the benchmark ourselves.",
      "India possesses the intellectual capital, professional expertise and entrepreneurial ambition necessary to build institutions of global significance. The challenge lies in moving beyond conventional service models and developing independent capabilities, stronger institutional frameworks and a culture of uncompromising excellence.",
    ],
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
    description: [
      "Poor financial reporting and weak assurance impose a cost on every honest Indian business. The market does not always call it a trust discount, but it prices that uncertainty into capital, valuations and investment decisions.",
      "When financial information lacks credibility, even well-managed businesses face higher scrutiny, increased borrowing costs and reduced investor confidence. Trust is not merely a matter of reputation; it is an economic asset that directly influences access to capital and long-term growth. Strengthening financial transparency, professional accountability and institutional integrity is therefore essential to creating a business environment where credible organisations are rewarded for their performance rather than penalised for the weaknesses of the wider system.",
    ],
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
    description: [
      "A profitable business is not necessarily a well-built business. If an organisation cannot operate without the promoter's constant intervention, it has not achieved institutional independence.",
      "Sustainable businesses are built on strong systems, capable leadership teams, clearly defined responsibilities and a culture of accountability. The role of a founder should evolve from managing every decision to creating an environment where people and processes consistently deliver results. Profitability may demonstrate commercial success, but institutional maturity is reflected in an organisation's ability to operate, adapt and grow independently. A truly well-built business creates lasting value beyond the presence, personality and individual capabilities of its founder.",
    ],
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
    description: [
      "We have enough people optimising their careers within established systems. We need more people willing to create institutions, intellectual property and businesses that solve problems rather than merely participate in existing markets.",
      "Meaningful progress requires individuals who are willing to challenge conventional thinking, take calculated risks and build capabilities that did not previously exist. The ambition should extend beyond personal success towards creating organisations that generate lasting economic and institutional value. A strong entrepreneurial ecosystem is built not simply by increasing the number of businesses, but by encouraging original thinking, innovation and the courage to pursue opportunities that others have yet to recognise.",
    ],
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
    description: [
      "Executive compensation, board independence and fiduciary responsibility deserve a more serious conversation. Seniority should not provide insulation from consequences.",
      "Leadership positions carry a responsibility that extends beyond financial performance to the protection of stakeholder interests, institutional integrity and long-term organisational sustainability. Executive rewards should reflect meaningful contributions and sustainable outcomes rather than designation or short-term achievements. Independent boards must exercise genuine oversight, challenge management decisions and uphold governance standards without compromise. A credible institution is one where authority and accountability remain inseparable, and where those entrusted with the greatest decision-making power are held to the highest standards of professional and ethical conduct.",
    ],
    artwork: "leadership",
  },
  {
    id: "indias-economic-model",
    number: "06",
    navigationTitle: "India's Economic Model",
    category: "India's Economic Model",
    heading: "India's economic model must be its own.",
    highlight: "its own.",
    description: [
      "India should not have to choose between copying the American model and the Chinese model. We should build an economy with global ambition, institutional integrity and prosperity that reaches beyond a handful of cities and businesses.",
      "Our economic development must reflect our own strengths, challenges and aspirations while creating opportunities across regions, industries and communities. Sustainable growth requires investment in indigenous innovation, productive enterprises, skilled human capital and institutions that inspire long-term confidence. The objective should not simply be to achieve higher economic growth, but to create an environment where entrepreneurship flourishes, opportunities are widely accessible and prosperity is broadly shared.",
    ],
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
    description: [
      "CSR funds, nonprofit capital and public-interest institutions deserve the same seriousness of financial oversight and accountability as commercial enterprises. Good intentions are not evidence of good outcomes.",
      "Organisations entrusted with resources for social development must demonstrate financial transparency, responsible governance and measurable impact. The absence of a profit motive should never become an excuse for weaker controls, inefficient resource allocation or limited accountability. Every contribution carries an obligation to ensure that resources are utilised effectively and deliver their intended purpose. The credibility of public-interest institutions depends not merely on the causes they represent, but on the discipline, integrity and transparency with which they pursue them.",
    ],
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
