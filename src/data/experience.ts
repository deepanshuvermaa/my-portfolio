export interface Experience {
  company: string;
  role: string;
  type: "Full Time" | "Founder" | "Leadership";
  startDate: string;
  endDate: string;
  location: string;
  url: string;
  summary: string;
  bullets: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    company: "Mivi",
    role: "AI Engineer",
    type: "Full Time",
    startDate: "Dec 2026",
    endDate: "Present",
    location: "India",
    url: "https://www.mivi.in",
    summary: "Building the AI assistant for Mivi’s upcoming phone.",
    bullets: [
      "Building the on-device assistant for Mivi’s upcoming phone: a Siri-style agent that completes tasks for the user from Mivi’s chat interface.",
      "Designing dynamic agentic decision orchestration that plans each step at runtime and routes it to the right tool or agent.",
      "Executing tasks through UI automation inside a sandbox, so the agent can operate apps on the user’s behalf within guardrails.",
    ],
    tech: ["Python", "LLM Agents", "Agent Orchestration", "Android", "UI Automation"],
  },
  {
    company: "Pear Media",
    role: "Full Stack AI Engineer",
    type: "Full Time",
    startDate: "Mar 2025",
    endDate: "Dec 2026",
    location: "Remote",
    url: "https://pearmediallc.com",
    summary: "GenAI, automation and cloud platforms for a performance-marketing team.",
    bullets: [
      "Built an LLM-powered engagement system in Python that replies to customer interactions automatically; in production with CloudWatch monitoring, it raised interaction rates 35% over the manual process and generates about $600/day in profit.",
      "Built an automated evaluation pipeline for a creatives platform (AWS S3, API Gateway): a Gemini-based model scores editor-uploaded videos frame by frame for lipsync, speech, character-consistency and caption errors before publishing.",
      "Engineered a campaign automation SaaS (Node.js, React) with role-based access, AI copy generation and deployment automation, cutting campaign launch time from 1.5 hours to 15 minutes.",
      "Built an Ad Library platform (Python, Selenium, BeautifulSoup) that processes 10K+ creative assets with NLP-based categorisation and performance tagging; deployed on GCP Cloud Run.",
      "Moved infrastructure to Terraform and GitHub Actions so teammates provision and deploy through a code push instead of the AWS console, cutting configuration errors and deployment friction by 40%.",
    ],
    tech: ["Python", "Node.js", "React", "Gemini", "AWS", "GCP Cloud Run", "Terraform", "Selenium"],
  },
  {
    company: "Go2",
    role: "Founder & Engineer",
    type: "Founder",
    startDate: "Sep 2024",
    endDate: "Present",
    location: "Lucknow",
    url: "https://go2billingsoftware.com/",
    summary: "A family of billing, tax and operations software for Indian small businesses.",
    bullets: [
      "Built Go2Billing, GST billing and POS software that runs on the devices shops already own, now used by 117 paying users.",
      "Sell through my father’s billing-machine business in Lucknow, pairing the software with the hardware shops already buy.",
      "Architected multi-tenancy with data isolation at the database and application level, role-based access, UPI payments and GST-compliant invoicing.",
      "Shipped iOS and Android apps in React Native that cut average transaction time by 40% versus the earlier web-only interface.",
      "Extended the suite with Go2GST, Go2 Busticket, Go2 Parking and Go2 Payroll.",
    ],
    tech: ["React Native", "Node.js", "Express", "PostgreSQL", "Electron", "Next.js"],
  },
  {
    company: "RS Softgen Infotech",
    role: "Backend Engineer",
    type: "Full Time",
    startDate: "May 2024",
    endDate: "Feb 2025",
    location: "India",
    url: "https://rssoftgen.com/",
    summary: "Backend for a retail billing and invoicing system.",
    bullets: [
      "Built the backend for a retail billing and invoicing system (invoice creation, payment tracking, financial reporting) handling hundreds of transactions daily with Node.js, Express and PostgreSQL.",
      "Improved deployment turnaround by 30%.",
    ],
    tech: ["Node.js", "Express", "PostgreSQL"],
  },
  {
    company: "Google Developer Student Club",
    role: "Chapter Lead",
    type: "Leadership",
    startDate: "2023",
    endDate: "2024",
    location: "Chandigarh University",
    url: "https://developers.google.com/community/gdsc",
    summary: "Led the chapter and mentored 50+ student developers.",
    bullets: [
      "Led and mentored 50+ student developers on Firebase, Flutter, Google Cloud and TensorFlow projects.",
      "Organised workshops and hackathons on generative AI, machine learning and full-stack development.",
    ],
    tech: ["Firebase", "Flutter", "Google Cloud", "TensorFlow"],
  },
];
