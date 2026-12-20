export type EPortfolioGroup = "core" | "concentration" | "reflection";

export type EPortfolioVariant = "standard" | "timeline";

export interface EPortfolioTimelineStep {
  term: string;
  course: string;
  text: string;
}

export interface EPortfolioButton {
  label: string;
  /** Public PDF URL (Cloudinary or Google Drive "anyone with the link"). Leave empty while pending upload. */
  url?: string;
}

export interface EPortfolioItem {
  id: string;
  number: string;
  group: EPortfolioGroup;
  variant: EPortfolioVariant;
  /** Optional cover image path or URL (e.g., first-page screenshot of the PDF). */
  coverImage?: string;
  /** Small course code & title label above the card title (Cards 1–4, 7). */
  label?: string;
  /** Card title (all cards). */
  title: string;
  /** Subtitle line under the title (Cards 5–6). */
  subtitle?: string;
  /** Individual / Team project tag (Cards 1–4, 7). */
  tag?: string;
  /** Main intro paragraph (all cards). */
  intro: string;
  /** Two-step vertical timeline (Cards 5–6). */
  timeline?: EPortfolioTimelineStep[];
  /** Key insight paragraph (Cards 5–6). */
  keyInsight?: string;
  /** Role contribution line (Cards 1 and 4). */
  myPart?: string;
  /** Confidentiality or status note (Card 4). */
  note?: string;
  /** Zero, one, or two PDF links opening in a new tab. */
  buttons?: EPortfolioButton[];
}

export const eportfolioIntro = {
  heading: "Graduate ePortfolio",
  description:
    "Selected work from my MS in Corporate and Organizational Communication at Northeastern University, with a concentration in Public and Media Relations (December 2026). Each piece comes with a short note on what it was and what it taught me.",
};

export const eportfolioGroups: { id: EPortfolioGroup; heading: string }[] = [
  { id: "core", heading: "Core Courses" },
  { id: "concentration", heading: "Public and Media Relations Concentration" },
  { id: "reflection", heading: "Capstone Reflection" },
];

export const eportfolioItems: EPortfolioItem[] = [
  // Core Courses (Cards 1 to 4)
  {
    id: "schwab-gen-z",
    number: "01",
    group: "core",
    variant: "standard",
    label: "CMN 6010 Strategic Communication Management",
    title: "Charles Schwab Gen Z Investors Growth: Strategic Communications Plan",
    tag: "Team project",
    intro:
      "Charles Schwab has 50 years of trust behind it, yet most Gen Z investors start out on apps like Robinhood. Jessica Yeboah and I built a full strategic communications plan to close that gap, covering research, audience prioritization, objectives, tactics, budget, and evaluation. Our big idea, “Smart Money, Zero Sorry,” was a national college investing competition run through campus ambassadors. My biggest takeaway: a creative idea only works when every tactic ties back to a measurable objective, so the plan can prove it worked instead of just sounding good.",
    myPart: "Audience prioritization, strategies and tactics, and the budget.",
    buttons: [
      {
        label: "View the plan",
        url: "https://docs.google.com/document/d/1NQe_In0S3PGPZWtbkYHssDwecd-YdQYJ/edit?usp=sharing&ouid=110637361288985352033&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: "crowdstrike-crisis",
    number: "02",
    group: "core",
    variant: "standard",
    label: "CMN 6020 Ethical Issues in Organizational Communication",
    title: "The 2024 CrowdStrike Software Update Crisis: An Ethical Analysis",
    tag: "Individual",
    intro:
      "In July 2024, one faulty CrowdStrike update crashed Windows systems worldwide, grounding flights and disrupting hospitals and banks. This paper evaluates the company’s response through deontology, utilitarianism, and corporate social responsibility, and recommends how high-stakes tech companies should communicate in a crisis. My key insight: the speed of the technical fix mattered less than the clarity of the message. When customers had to turn to Reddit for workarounds, the company lost control of its own story. Ethics in crisis communication isn’t abstract. It shows up in what you say first.",
    buttons: [
      {
        label: "Read the paper",
        url: "https://drive.google.com/file/d/1L7AdUpfN5cOnivuDlHCokD4GCNQzCRr-/view?usp=sharing",
      },
    ],
  },
  {
    id: "csce-newsletter",
    number: "03",
    group: "core",
    variant: "standard",
    label: "CMN 6910 Organizational Communication Assessment",
    title: "Communication Assessment of CSCE’s Weekly Volunteer Campaign Newsletter",
    tag: "Individual",
    intro:
      "As Marketing and Events Assistant at Northeastern’s Center for Community Service and Civic Engagement, I managed the Weekly Volunteer Campaign, a newsletter sent to over 5,500 subscribers. For this assessment, I defined its objectives, benchmarked it against peer newsletters, built a KPI matrix, and analyzed six issues of performance data. The surprise: open rates matched the nonprofit average, but click rates sat well below it. Students were reading, not acting. That gap shaped seven recommendations, from weekly subject lines to a restructured layout. My biggest lesson was to look at the weak numbers first, because that’s where the real insight lives.",
    buttons: [
      {
        label: "View the assessment",
        url: "https://docs.google.com/document/d/1nYwFjkuK-E68LhRXfPwLDMhK6tTLrxVV/edit?usp=sharing&ouid=110637361288985352033&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: "canada-online-tutoring",
    number: "04",
    group: "core",
    variant: "standard",
    label: "CMN 6980 Capstone: Projects for Professionals",
    title: "Final Report and Recommendations for Canada Online Tutoring",
    tag: "Team project",
    intro:
      "For my capstone, our four-person team consulted for Canada Online Tutoring, a growing online tutoring company. On day one, everything looked polished, so the real work was finding what sat underneath: families couldn’t see the trust behind the service, and one message was trying to reach every audience. Our final report delivered four recommendations with ready-to-use toolkits, from a new brand kit to lead-source tracking. My biggest lesson: a client’s first request is usually a symptom, and a consultant’s most useful job is naming the deeper layers clearly.",
    myPart:
      "I led the brand and trust section, including the mascot concept, brand guidelines, and Canva brand kit. I also ran our backup audience poll, built the final presentation deck, and served as the team’s point of contact with COT.",
    note: "Full report confidential under client agreement.",
    buttons: [],
  },

  // Public and Media Relations Concentration (Cards 5 and 6)
  {
    id: "innovate-tech-x",
    number: "05",
    group: "concentration",
    variant: "timeline",
    title: "Innovate Tech X",
    subtitle: "Rebrand PR: From Research to Strategy · Charlotte, NC · Oct 2025 to Feb 2026",
    intro:
      "Innovate Tech X is a Charlotte nonprofit preparing students for an AI-powered workforce. As it grew from a local STEM organization into a national brand, I followed its rebrand across two back-to-back PR courses.",
    timeline: [
      {
        term: "Fall 2025",
        course: "PBR 6710 PR Research",
        text: "I audited the organization’s brand messaging and digital presence to find where its story was inconsistent or outdated. Those findings became the evidence base for everything that came next.",
      },
      {
        term: "Winter 2026",
        course: "PBR 6135 PR Strategy and Planning",
        text: "I turned the audit into a national rebrand content strategy with launch calendars, helped finalize brand guidelines, and created on-brand graphics for the rollout.",
      },
    ],
    keyInsight:
      "Staying with one client for two terms showed me that research only earns its value when it shapes the plan. Every tactic in the strategy traced back to a gap the audit uncovered.",
    buttons: [
      {
        label: "View brand audit",
        url: "https://docs.google.com/document/d/15M-_uIoW8bhVwMztNrF9nzH5JG7pHeKP/edit?usp=sharing&ouid=110637361288985352033&rtpof=true&sd=true",
      },
      {
        label: "View rebrand strategy",
        url: "https://docs.google.com/document/d/1AaBrUkWzWufKy8ayOmk76qnVl8SlGhDf/edit?usp=sharing&ouid=110637361288985352033&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: "stockhands-horses",
    number: "06",
    group: "concentration",
    variant: "timeline",
    title: "Stockhands Horses for Healing",
    subtitle: "Earned Media: From Groundwork to Coverage · Delaware, OH · Feb to May 2025",
    intro:
      "Stockhands is an Ohio nonprofit offering equine-assisted therapy for veterans, first responders, and children with special needs. Across two content development courses, I helped bring its story to media and donors.",
    timeline: [
      {
        term: "Winter 2025",
        course: "PBR 6130 PR Content Development",
        text: "I audited the organization’s past outreach, built reusable press templates and a story bank for pitches and releases, and researched media lists of 20+ regional outlets, laying the foundation for consistent pitching.",
      },
      {
        term: "Spring 2025",
        course: "PBR 6140 Advanced PR Content Development",
        text: "With the groundwork in place, I pitched tailored storylines to those outlets, designed press kits, and built a library of branded outreach templates in Canva.",
      },
    ],
    keyInsight:
      "Earned media isn’t luck. It comes from unglamorous prep: knowing exactly which outlet cares about which angle, and having stories and templates ready before a single pitch goes out.",
    note: "Full deliverables confidential under client agreement.",
    buttons: [],
  },

  // Capstone Reflection (Card 7)
  {
    id: "capstone-reflection",
    number: "07",
    group: "reflection",
    variant: "standard",
    label: "CMN 6980 Capstone: Projects for Professionals",
    title: "Capstone Reflections Essay",
    tag: "Individual",
    intro:
      "What does consulting for a real client actually teach you? For me, it started with a question: “It all looks great, so what can we even add?” Digging into that revealed the deeper layers behind low engagement, and later sparked our team’s mascot idea and brand kit, the work I loved most. The hardest moment was renegotiating scope when our sponsor asked for weekly feedback, which turned into short live reviews that made our recommendations land better. My biggest takeaways: always have a backup data plan, debrief after every meeting, and state your wants early.",
    buttons: [
      {
        label: "Read the full essay",
        url: "https://docs.google.com/document/d/1lNccuDF2ofmVZXpj9KlZxCXiE-Zdgx4RmiOt3CtWn9Y/edit?usp=sharing",
      },
    ],
  },
];
