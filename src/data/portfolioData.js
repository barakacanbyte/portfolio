export const profile = {
  name: "Baraka",
  fullName: "Baraka Mangesho",
  title: "Co-founder & Tech Lead, Braintel Innovations",
  heroHeadline: "I'm building Braintel.",
  heroSubline:
    "Co-founder & Tech Lead at Braintel Innovations. Right now we're building grcHero: practical security and compliance for teams that build software.",
  email: "barakajm@braintel.co.tz",
  phone: "+255 654 246 975",
  phoneHref: "https://wa.me/255654246975",
  whatsapp: "https://wa.me/255654246975",
  about:
    "I'm a software engineer from Dar es Salaam who builds products end to end, from smart contracts and mobile apps to backends and the security work around them. With my partner Charles Johnbosco I co-founded Braintel Innovations, where I lead technology. Before Braintel I spent 2+ years as a freelance on-chain data analyst and built NEDAPAY, a cross-border payments app on Base. BSc Computer Science, University of Dar es Salaam.",
  github: "https://github.com/barakacanbyte",
  linkedin: "https://linkedin.com/in/barakamangesho",
  instagram: "https://instagram.com/the_basnya",
  medium: "https://medium.com/@barackjimmy1",
};

export const building = {
  company: {
    label: "The company",
    name: "Braintel Innovations",
    tagline: "The vision",
    // Vision sentence is the default wording from the brief; replace if Baraka writes his own.
    text: "Braintel is a software, AI and IT governance company I co-founded in Dar es Salaam. Our aim: to grow into an innovative company whose work makes a real difference, building software that is done right, from Tanzania for the world.",
    motto: "Build it right.",
    services: [
      "Software development",
      "AI agents",
      "IT governance & compliance",
      "Training",
    ],
    role: "Partner & Technology Lead",
    url: "https://braintel.co.tz",
    linkLabel: "Visit braintel.co.tz",
  },
  product: {
    label: "Current product",
    badge: "Live · Beta",
    name: "grcHero",
    tagline: "What we're building now",
    text: "grcHero is a workspace for security and compliance work around software. Teams map their systems, risks and controls, keep audit evidence in one place, and run checks on Dockerfiles, CI pipelines and dependencies from a local CLI. It also works with AI agents through its API and MCP support. Free for one person.",
    role: "I designed and built grcHero end to end: the product, the web workspace, the CLI, and the API and MCP layer for AI agents.",
    tech: ["TypeScript", "Security", "GRC", "CLI", "MCP", "AI agents"],
    links: [
      { label: "Try grcHero", href: "https://grchero.dev", primary: true },
      { label: "CLI on GitHub", href: "https://github.com/grcHero/cli" },
    ],
    // Swap to `${import.meta.env.BASE_URL}grchero-screenshot.png` once public/grchero-screenshot.png exists.
    image: null,
  },
};

export const experience = [
  {
    role: "Engineering Lead",
    org: "NEDAPAY",
    // TODO(baraka): add NEDAPAY dates, e.g. "May 2025 – Nov 2026". Hidden on the page while null.
    period: null,
    location: null,
  },
  {
    role: "Partner & Technology Lead",
    org: "Braintel Innovations",
    period: "Dec 2026 – Present",
    location: "Dar es Salaam",
  },
  {
    role: "Freelance Data & On-chain Analyst",
    org: null,
    period: "Jan 2023 – Apr 2025",
    location: null,
  },
  {
    role: "Information Technology Trainee",
    org: "National Land Use Planning Commission",
    period: "Jul – Sep 2024",
    location: "Dodoma",
  },
];

export const certifications = [
  {
    period: "2024",
    title: "Data Analysis With Python",
    issuer: "DataCamp",
    description:
      "Foundational data analysis skills using Python, pandas, and visualization workflows.",
  },
  {
    period: "2023",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    description:
      "Modern responsive layouts, accessibility basics, and semantic HTML/CSS patterns.",
  },
  {
    period: "2023",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    description:
      "Core CS fundamentals, algorithmic thinking, and JavaScript problem solving.",
  },
  {
    period: "2024",
    title: "AI Career Essentials",
    issuer: "ALX Africa",
    description:
      "AI literacy, productivity tooling, and career skills for tech professionals.",
  },
];

const projectImage = (filename) =>
  `${import.meta.env.BASE_URL}projects/${filename}`;

export const skillCategories = [
  {
    title: "Engineering",
    items: [
      { name: "Backend Engineering", icon: "fas fa-server" },
      { name: "System Design", icon: "fas fa-sitemap" },
      { name: "Web & Mobile Apps", icon: "fas fa-mobile-screen" },
      { name: "Smart Contracts & Web3", icon: "fab fa-ethereum" },
    ],
  },
  {
    title: "Security & DevOps",
    items: [
      { name: "DevOps & CI/CD", icon: "fas fa-infinity" },
      { name: "Containers & Deployment", icon: "fab fa-docker" },
      { name: "Application Security", icon: "fas fa-shield-halved" },
      { name: "Governance, Risk & Compliance (GRC)", icon: "fas fa-clipboard-check" },
    ],
  },
  {
    title: "AI",
    items: [
      { name: "AI Agent Development", icon: "fas fa-robot" },
      { name: "MCP & LLM Integrations", icon: "fas fa-diagram-project" },
      { name: "AI-assisted Development", icon: "fas fa-wand-magic-sparkles" },
    ],
  },
  {
    title: "Data & Leadership",
    items: [
      { name: "On-chain Data Analysis", icon: "fas fa-chart-line" },
      { name: "Technical Leadership", icon: "fas fa-people-group" },
      { name: "Technical Writing", icon: "fas fa-pen-nib" },
    ],
  },
];

export const projects = [
  {
    name: "NEDAPAY",
    description:
      "NEDApay is a borderless payments platform built on Base. It lets you send money to anyone in the world in seconds, available on web, iOS, and Android.",
    role: "My role: built the web app, iOS and Android apps, and backend — plus system design and DevOps for the product.",
    url: "https://nedapay.xyz",
    codeUrl: null,
    tech: ["Node.js", "TypeScript", "Web3", "Stablecoins", "Solidity", "iOS", "Android"],
    images: [
      projectImage("nedapay-app-home-1.png"),
      projectImage("nedapay-app-home-2.png"),
      projectImage("nedapay-app-pay.png"),
      projectImage("nedapay-app-stocks.png"),
    ],
  },
];
