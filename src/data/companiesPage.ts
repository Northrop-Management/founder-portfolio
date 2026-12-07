export type CompanyCopyBlock =
  | string
  | {
      before?: string;
      emphasized: string;
      after?: string;
    };

export type InstitutionDetailsContent = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  introduction: CompanyCopyBlock[];
  sections: {
    heading: string;
    paragraphs?: CompanyCopyBlock[];
    items?: {
      heading: string;
      paragraphs: CompanyCopyBlock[];
    }[];
  }[];
};

export const companiesPageContent = {
  hero: {
    label: "04 — COMPANIES",
    heading: "Companies.",
    tagline: "Building institutions with purpose and perspective.",
  },
  introduction: {
    label: "COMPANIES",
    selectedLabel: "SELECTED VENTURES",
    heading: {
      first: "Building what",
      highlighted: "matters.",
    },
  },
  closing: {
    eyebrow: "LOOKING FORWARD",
    heading: {
      first: "Building for today.",
      highlighted: "Thinking beyond tomorrow.",
    },
    description: "Independent thinking. Lasting institutional value.",
    buttonLabel: "Explore Philosophy",
    href: "/philosophy",
  },
  northropManagementAbout: {
    id: "northrop-management",
    eyebrow: "NORTHROP MANAGEMENT",
    title: "Old problems deserve better solutions.",
    subtitle:
      "Combining professional expertise, strategic thinking and emerging technology to solve complex business problems.",
    introduction: [
      "Businesses today are operating in an environment where the complexity of decision-making is growing faster than the systems supporting it.",
      "Financial information is scattered across systems. Critical business data remains underutilised. Reporting is often manual, fragmented and retrospective. Organisations invest in technology without always knowing which problems they are trying to solve. And important decisions continue to depend on information that is difficult to access, reconcile or interpret.",
      "We believe this needs to change.",
      {
        before:
          "Northrop Management is being built around a simple conviction: ",
        emphasized:
          "the next generation of professional services will be defined by the combination of human expertise, intelligent technology and the ability to execute.",
      },
      "We bring together financial and management expertise, strategic advisory, data capabilities and technology to address problems that businesses have struggled with for decades.",
    ],
    sections: [
      {
        heading: "WHAT WE ARE TRYING TO CHANGE",
        items: [
          {
            heading:
              "01. From fragmented information to reliable intelligence.",
            paragraphs: [
              "Businesses generate enormous amounts of financial and operational data, yet much of it remains scattered, inconsistent or difficult to use.",
              "We want to help organisations clean, structure, reconcile and integrate their data, creating reliable information systems that support better reporting, monitoring and decision-making.",
            ],
          },
          {
            heading: "02. From manual processes to intelligent operations.",
            paragraphs: [
              "Traditional accounting, financial reporting, reconciliation, compliance and monitoring processes consume significant time and resources.",
              "We aim to combine professional expertise with automation, artificial intelligence and machine learning to reduce repetitive work, improve accuracy and allow people to focus on higher-value decisions.",
            ],
          },
          {
            heading:
              "03. From retrospective reporting to continuous financial intelligence.",
            paragraphs: [
              "A monthly report can tell a business what happened. It should also be able to help explain why it happened and identify what may require attention.",
              "We want to develop technology-enabled financial monitoring, analytical dashboards and intelligent reporting systems that help management, lenders and investors identify risks and opportunities earlier.",
            ],
          },
          {
            heading:
              "04. From conventional consulting to technology-enabled problem-solving.",
            paragraphs: [
              "Many business challenges cannot be solved through advice alone.",
              "They require better systems, redesigned processes, technology implementation and measurable execution.",
              "Our approach combines strategic thinking, professional knowledge and technology to move from identifying a problem to implementing a practical solution.",
            ],
          },
          {
            heading:
              "05. From disconnected systems to integrated business infrastructure.",
            paragraphs: [
              "Businesses need systems that communicate with one another.",
              "We are interested in building and implementing solutions across CRM, enterprise workflows, financial management, business intelligence, data infrastructure and AI-enabled applications.",
              "The objective is to make technology work around the business, rather than forcing businesses to work around disconnected technology.",
            ],
          },
        ],
      },
      {
        heading: "WHERE WE ARE BUILDING CAPABILITIES",
        paragraphs: [
          "Our work and long-term development are centred around six interconnected areas:",
        ],
        items: [
          {
            heading: "Financial & Institutional Advisory",
            paragraphs: [
              "Financial advisory, forensic investigations, transaction support, institutional credit monitoring, assurance, governance and management consulting.",
            ],
          },
          {
            heading: "Data Engineering & Intelligence",
            paragraphs: [
              "Data cleansing, data reconciliation, data transformation, integration, analytics and building reliable information environments for businesses.",
            ],
          },
          {
            heading: "Artificial Intelligence & Machine Learning",
            paragraphs: [
              "Applying AI and ML to financial analysis, anomaly detection, intelligent document processing, predictive analytics, workflow automation and decision support.",
            ],
          },
          {
            heading: "Enterprise Technology & Digital Transformation",
            paragraphs: [
              "CRM systems, ERP integrations, HRMS, workflow management, business process automation and customised enterprise applications.",
            ],
          },
          {
            heading: "Strategic & Management Consulting",
            paragraphs: [
              "Business strategy, operating models, performance improvement, process redesign, growth strategy and technology-led transformation.",
            ],
          },
          {
            heading: "Technology Infrastructure & Emerging Systems",
            paragraphs: [
              "Exploring opportunities in data centres, cloud infrastructure, scalable computing environments, cybersecurity and emerging enterprise technologies.",
            ],
          },
        ],
      },
      {
        heading: "OUR APPROACH",
        paragraphs: [
          "We do not believe technology should replace professional judgement. Nor should professional expertise remain dependent on outdated processes.",
          "The opportunity lies in bringing the two together.",
          "A financial problem may require an accountant's understanding, a data engineer's ability to structure information, an analyst's ability to identify patterns and an AI system capable of automating repetitive work.",
          "A business transformation may require strategic thinking, process redesign, technology implementation and people who understand how organisations actually operate.",
          "We want Northrop to bring these capabilities together.",
        ],
      },
      {
        heading: "THE LARGER AMBITION",
        paragraphs: [
          "Our ambition is to build a new-age Indian professional services and technology institution.",
          "A firm that can advise a promoter on capital allocation, help a lender monitor financial exposure, assist a company in transforming its data infrastructure, implement intelligent business systems and solve complex operational problems.",
          "We want to move beyond selling individual services and towards building long-term capabilities, technology and institutional relationships.",
          {
            emphasized:
              "Professional expertise gives us the understanding. Technology gives us the leverage. Execution creates the value.",
          },
          "That is the Northrop we are building.",
        ],
      },
    ],
  } satisfies InstitutionDetailsContent,
  researchFoundationAbout: {
    id: "northrop-research-foundation",
    eyebrow: "ABOUT NRF",
    title: "Northrop Research Foundation",
    subtitle:
      "Unmanned aerial systems, propulsion, and human protection",
    introduction: [
      "India designs aircraft. It imports the engines. And it treats the safety of the people it sends into danger as a procurement line rather than an engineering problem.",
      "Those are two versions of the same failure. A country can draw an airframe, write a flight control stack and still lack the capability that matters, because the capability sits in propulsion, in autonomy, and in the institutional patience to pursue either for twenty years without a visible result. The same is true of protection: survivability is specified by price, bought at the lowest compliant bid, and almost never treated as a research domain in its own right. We have never been short of engineers. We have been short of institutions willing to fund a programme longer than the career of the person who started it.",
      "The Foundation exists for that gap, across three domains: unmanned aerial systems, jet propulsion, and human protection and safety.",
    ],
    sections: [
      {
        heading: "The hard part is never the airframe",
        paragraphs: [
          "Airframes are a solved discipline, and the fact that they look like the aircraft is why they attract the attention and the funding. Propulsion, thermal management, materials under sustained load, autonomy that holds when the link drops, and certification evidence a regulator will actually accept: these are where programmes die. They are also where almost nobody in India is doing sustained institutional work, which is the reason to go there.",
        ],
      },
      {
        heading:
          "Protection is an engineering problem that India buys instead of solving",
        paragraphs: [
          "Every institution that puts people in harm's way, military, paramilitary, police, disaster response, industrial, eventually decides how much their survival is worth and writes it into a tender. Protective equipment, situational awareness, and defence against the cheap aerial systems now available to anyone are treated as commodities to source rather than capabilities to build.",
          "They are not commodities. Human protection sits at the intersection of materials, sensing and autonomy, which is the same intersection as the aerial work. Research in either strengthens the other. A country that can build autonomous aerial systems and cannot protect its own people from them has solved the easier half of the problem.",
        ],
      },
      {
        heading: "Capability compounds, procurement does not",
        paragraphs: [
          "Every imported system is a capability you have rented rather than acquired. The purchase closes the gap this year and widens it over a decade, because the knowledge of how to build the thing accumulates somewhere else. India cannot indefinitely outsource critical capability, aerial or protective, and describe the arrangement as progress.",
        ],
      },
      {
        heading: "Twenty-year problems need institutions, not companies",
        paragraphs: [
          "A company cannot credibly commit to a research horizon longer than its funding cycle. An institution can. That is the argument for a foundation rather than a startup as the vehicle for the research, with commercial work carried separately by entities built to bear it.",
        ],
      },
    ],
  } satisfies InstitutionDetailsContent,
  institutions: [
    {
      id: "northrop-management",
      number: "VENTURE 01",
      name: "Northrop Management Private Limited",
      displayName: "Northrop Management",
      description:
        "Providing financial intelligence, assurance, transaction advisory, risk management, and governance solutions to help businesses and institutions across India make informed decisions, strengthen financial integrity, and create sustainable long-term value.",
      logoSrc: "/images/northrop-management-pattern.jpeg",
      exploreHref: "/companies/northrop-management",
      websiteLabel: "Visit Website",
      websiteHref: "https://northropindia.com/",
    },
    {
      id: "northrop-research-foundation",
      number: "VENTURE 02",
      name: "The Northrop Research Foundation",
      description:
        "Advancing knowledge and creating sustainable long-term value through research-led initiatives that encourage informed decision-making, foster meaningful insights, and contribute to institutional development and responsible growth.",
      logoSrc: "/images/northrop-research-foundation.jpeg",
      exploreHref: "/companies/research-foundation",
      websiteLabel: "Visit Website",
      websiteHref: "https://northropindia.com/",
    },
  ],
};
