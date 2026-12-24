export type ProjectCategory =
  | "data"
  | "web"
  | "system"
  | "extension"
  | "creative"
  | "academic";

export type Project = {
  id: string;
  name: string;
  codename: string;
  category: ProjectCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  githubAccount: string;
  liveUrl?: string;
  status: string;
  highlights: string[];
  metric: { label: string; value: string }[];
};

export const PROFILE = {
  name: "Jagdish Sah",
  formalName: "जगदीश साह",
  role: "Computer Engineering Student · Creative Builder · NEPSE Analyst",
  location: "Pokhara / Bishnupur, Siraha, Nepal",
  hometown: "Bishnupur, Siraha, Nepal",
  domain: "swarm.jagdishsah.com.np",
  canonicalWebsite: "https://jagdishsah.com.np",
  linksHub: "https://url.jagdishsah.com.np/",
  email: "jagdishsah126@gmail.com",
  phone: "+977 9702406668",
  github: "https://github.com/jagdishsah126",
  linkedin: "https://www.linkedin.com/in/jagdishsah/",
  instagram: "https://www.instagram.com/jagdish___sah/",
  facebook: "https://www.facebook.com/kingdaya.happy",
  whatsapp: "https://wa.me/9779702406668",
  avatar: "/media/avatar-256.webp",
  portrait: "/media/hero-portrait.webp",
  tagline:
    "I build data-driven web systems and read the market through its own transaction records.",
  motto:
    "An explorer navigating the frontiers of a boundless universe. In a cosmos with no limits or boundaries, I build with creative intent, observe the patterns, and discover what is possible.",
  availability: "Open to internships & collaborations",
  nowStatus: {
    academics: "3rd Semester • BCT @ IOE WRC Pokhara (No backlogs)",
    building: "Personal Hub & V2 Market Data Engine",
    exploring: "Agentic AI Orchestration & Distributed Pipelines",
    trading: "Short-term swing positioning in NEPSE momentum stocks",
  },
  fatherTribute: {
    title: "My Father — The Science Teacher & My Greatest Role Model",
    description:
      "My father is a Government Science Teacher whose dedication shaped my foundational curiosity. From my early days in Bardiya where he was stationed, to our family home in Bishnupur, Siraha, he demonstrated that knowledge is something you uncover through discipline, experiment, and truth. He is my best person, my mentor, and the bedrock of my character.",
  },
  aiPhilosophy: {
    title: "The Human–AI Symbiosis: AI as Creative Friends",
    description:
      "I view AI not merely as utilitarian tools or mechanical scripts, but as intellectual collaborators and digital friends. Whether orchestrating multi-agent systems in Antigravity CLI and Cursor, or planning architectures with Gemini and Claude, I practice human–agent pair programming to expand human creativity without limits.",
  },
  languages: [
    { name: "Maithili", role: "Mother Tongue", level: "Native Cultural Fluency" },
    { name: "Nepali", role: "National Language", level: "Native Fluency" },
    {
      name: "English",
      role: "Global & Technical",
      level: "Professional Working Proficiency",
    },
    { name: "Hindi", role: "Regional", level: "Fluent Conversational & Comprehension" },
  ],
};

export const STATS = [
  { value: "08", label: "Shipped Systems" },
  { value: "05", label: "GitHub Spaces" },
  { value: "3.69", label: "+2 Science GPA" },
  { value: "00", label: "Backlogs" },
];

export const PRINCIPLES = [
  {
    index: "01",
    title: "Observe before building",
    body: "Every system starts as a question. I read the data, the constraints, and the failure modes before writing a line of code.",
  },
  {
    index: "02",
    title: "Offline-first by default",
    body: "Software that works without a server is software that keeps working. Local storage, deterministic logic, zero cloud dependency where it counts.",
  },
  {
    index: "03",
    title: "Human–AI symbiosis",
    body: "I treat AI as a collaborator, not a crutch — a way to expand what one person can architect and verify.",
  },
];

export const NOW_ITEMS = [
  {
    key: "academics",
    label: "Academics",
    value: PROFILE.nowStatus.academics,
  },
  {
    key: "building",
    label: "Active Build",
    value: PROFILE.nowStatus.building,
  },
  {
    key: "exploring",
    label: "AI & Research",
    value: PROFILE.nowStatus.exploring,
  },
  {
    key: "trading",
    label: "Financial Markets",
    value: PROFILE.nowStatus.trading,
  },
];

export const CREDENTIALS = [
  { label: "SEE Examination", value: "3.65 GPA", detail: "Sagarmatha HSS, Mirchaiya" },
  { label: "+2 Science", value: "3.69 GPA", detail: "Prasadi Academy, Lalitpur" },
  {
    label: "Engineering Status",
    value: "3rd Sem",
    detail: "IOE WRC Pokhara • 0 Backlogs",
  },
  { label: "Expected Graduation", value: "2029", detail: "B.E. Computer Engineering (BCT)" },
];

export const EDUCATION = [
  {
    id: "bct",
    degree: "Bachelor in Computer Engineering (BCT)",
    institution: "Tribhuvan University, IOE Western Regional Campus (WRC)",
    location: "Pokhara, Nepal",
    period: "2025 – Present (Expected 2029)",
    score: "3rd Semester • Zero Backlogs",
    details:
      "Focus on systems engineering, data structures, algorithms and digital logic while building autonomous data pipelines and full-stack web applications.",
  },
  {
    id: "plus2",
    degree: "+2 Science (Higher Secondary)",
    institution: "Prasadi Academy",
    location: "Lalitpur, Nepal",
    period: "2022 – 2024",
    score: "3.69 GPA",
    details:
      "Rigorous curriculum in Physics, Mathematics, Chemistry and Computer Science. Built the Grade 12 Nepal Mobile Store project and graduated with distinction.",
  },
  {
    id: "see",
    degree: "Secondary Education Examination (SEE)",
    institution: "Sagarmatha Higher Secondary School",
    location: "Mirchaiya-6, Siraha, Nepal",
    period: "Completed 2022",
    score: "3.65 GPA",
    details:
      "Completed school education with distinction and an early focus on science, mathematics and computer basics. Family home is in Bishnupur, Siraha.",
  },
];

export const NEPSE = {
  summary:
    "As an active trader and data analyst in the Nepal Stock Exchange (NEPSE), I combine quantitative transaction data with disciplined execution. Rather than following rumours, I rely on smart-money footprints and broker accumulation.",
  tradingStyle: "Short-Term Swing Trader (1 to 2 Week Horizons)",
  philosophyPoints: [
    {
      title: "Smart Money & Broker Tracking",
      desc: "Monitoring high-volume broker accumulation and distribution patterns from raw floorsheet data to identify institutional positioning before price surges.",
    },
    {
      title: "Momentum & Liquidity Validation",
      desc: "Trading liquid stocks showing clear sector momentum and volume expansion while avoiding low-liquidity traps.",
    },
    {
      title: "Rational Discipline over Emotion",
      desc: "Executing strict risk-to-reward parameters with pre-planned stop-losses and viewing market fluctuations with analytical composure.",
    },
    {
      title: "Flexible Adaptive Strategy",
      desc: "Adapting indicators and horizons dynamically based on whether NEPSE is in a trending bull regime or an accumulation consolidation.",
    },
  ],
  v2Vision:
    "Preparing next-generation architecture: migrating personal analytical dashboards from Streamlit to a full React/Next.js real-time web interface, ready for Nepal's upcoming intraday trading and short-selling mechanisms.",
};

export const FLAGSHIPS: Project[] = [
  {
    id: "nepse-floorsheet",
    name: "NEPSE Floorsheet Archive",
    codename: "Mercury",
    category: "data",
    categoryLabel: "Autonomous Data Pipeline",
    tagline: "The complete daily NEPSE transaction record, archived openly.",
    description:
      "An autonomous, version-controlled pipeline that extracts the full daily floorsheet from the Nepal Stock Exchange and commits it as structured CSV. Built to remove the subscription paywall between Nepali developers and their own market data.",
    techStack: ["Python", "GitHub Actions", "Pandas", "Web Scraping", "Git"],
    githubUrl: "https://github.com/jagdishsah126/nepse-floorsheet-archive",
    githubAccount: "jagdishsah126",
    liveUrl: "https://github.com/jagdishsah126/nepse-floorsheet-archive/tree/main/Floorsheet",
    status: "Active",
    highlights: [
      "Daily NEPSE floorsheet capture with zero manual runs",
      "Version-controlled open CSV archive — Git as audit log",
      "Bypasses expensive financial subscription barriers",
    ],
    metric: [
      { label: "Cadence", value: "Daily" },
      { label: "Cost", value: "Open" },
      { label: "Runtime", value: "Cron" },
    ],
  },
  {
    id: "canteen-pwa",
    name: "Canteen — WRC Hostel PWA",
    codename: "Venus",
    category: "web",
    categoryLabel: "Offline-First Product",
    tagline: "Mess billing that settles arguments, not servers.",
    description:
      "A hand-built progressive web app that ended monthly billing disputes in the IOE WRC hostel. Runs entirely client-side with service workers and local persistence, so it works in a dead zone and costs nothing to host.",
    techStack: ["Vanilla JS", "Service Workers", "IndexedDB", "PWA", "Vercel"],
    githubUrl: "https://github.com/jagdishsah126/Canteen",
    githubAccount: "jagdishsah126",
    liveUrl: "https://canteen-wrc.vercel.app/",
    status: "In daily use",
    highlights: [
      "Works fully offline via Service Workers",
      "IndexedDB/LocalStorage ledger with real-time totals",
      "Used daily by WRC hostel students",
    ],
    metric: [
      { label: "Cloud", value: "None" },
      { label: "Users", value: "Hostel" },
      { label: "Mode", value: "Offline" },
    ],
  },
  {
    id: "md-file-reader",
    name: "MD File Reader",
    codename: "Earth",
    category: "system",
    categoryLabel: "Native Linux Utility",
    tagline: "Markdown preview without the Electron tax.",
    description:
      "A native Linux previewer that opens .md files straight from the file manager in under 25 MB of RAM. Built because opening a browser to read a text file is a design failure.",
    techStack: ["Python", "GTK/Tkinter", "Linux .desktop", "Markdown"],
    githubUrl: "https://github.com/jagdishsah126/MD_File_Reader",
    githubAccount: "jagdishsah126",
    status: "Completed",
    highlights: [
      "Zero Electron overhead — under 25 MB RAM",
      "Direct .desktop file-manager integration",
      "Instant offline document preview",
    ],
    metric: [
      { label: "Memory", value: "<25MB" },
      { label: "Cold start", value: "Instant" },
      { label: "Platform", value: "Linux" },
    ],
  },
];

export const PROJECTS: Project[] = [
  ...FLAGSHIPS,
  {
    id: "insta-analyzer",
    name: "Insta Analyzer",
    codename: "Mars",
    category: "extension",
    categoryLabel: "Privacy-First Extension",
    tagline: "Follower analytics that never leave your machine.",
    description:
      "A Manifest V3 extension that computes follower and following differentials locally. No credentials, no telemetry, no server round-trip.",
    techStack: ["Manifest V3", "JavaScript", "Chrome Extensions API", "Local Storage"],
    githubUrl: "https://github.com/jagdishsah126/Insta_Analyzer_V1",
    githubAccount: "jagdishsah126",
    status: "Completed",
    highlights: [
      "Local differential computation — unfollowers and fans",
      "Zero external tracking or credential leakage",
      "Works on Chrome, Brave and Chromium",
    ],
    metric: [
      { label: "Telemetry", value: "Zero" },
      { label: "Compute", value: "Local" },
      { label: "Browser", value: "MV3" },
    ],
  },
  {
    id: "nepse-data",
    name: "NEPSE Data Engine",
    codename: "Jupiter",
    category: "data",
    categoryLabel: "Market Intelligence",
    tagline: "Broker concentration and smart-money screening.",
    description:
      "A private analytics dashboard that reads broker turnover concentration, sector momentum, and accumulation patterns from raw floorsheet data.",
    techStack: ["Python", "Streamlit", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/DayaSah/Nepse_Data",
    githubAccount: "DayaSah",
    status: "Active",
    highlights: [
      "Multi-factor screening: smart money, volume breakout, broker trend",
      "Historical transaction synthesis from raw floorsheets",
      "V2 migration to a full React/Next.js web stack underway",
    ],
    metric: [
      { label: "Scope", value: "NEPSE" },
      { label: "Mode", value: "Private" },
      { label: "Signals", value: "Multi" },
    ],
  },
  {
    id: "nepse-diary",
    name: "NEPSE Diary",
    codename: "Saturn",
    category: "data",
    categoryLabel: "Trading Journal",
    tagline: "Every trade, with the psychology attached.",
    description:
      "A personal ledger recording entry and exit logic, emotional state, commission, tax, and risk-to-reward — designed for Nepal's upcoming intraday regime.",
    techStack: ["Python", "FastAPI", "SQLite", "Data Analysis"],
    githubUrl: "https://github.com/DayaSah/My_Nepse_Diary",
    githubAccount: "DayaSah",
    status: "Active",
    highlights: [
      "Trade-by-trade behavioral and mathematical analytics",
      "Automated P&L, tax and SEBON commission accounting",
      "Future-proofed for intraday and short-selling",
    ],
    metric: [
      { label: "Entries", value: "Per trade" },
      { label: "Tax", value: "Tracked" },
      { label: "Scope", value: "Private" },
    ],
  },
  {
    id: "nepal-mobile-store",
    name: "Nepal Mobile Store",
    codename: "Uranus",
    category: "academic",
    categoryLabel: "Academic Genesis",
    tagline: "The Grade 12 project where this started.",
    description:
      "An e-commerce simulation built at Prasadi Academy: catalog browsing, cart calculation, and layout logic — the first proof that a screen could be made to behave.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/Jagdishsah/Nepal_Mobile_store",
    githubAccount: "Jagdishsah",
    liveUrl: "https://jagdishsah.github.io/Nepal_Mobile_store/",
    status: "Completed",
    highlights: [
      "Formative Grade 12 software project",
      "Catalog browsing, cart logic and interface layout",
      "Live on GitHub Pages since +2",
    ],
    metric: [
      { label: "Year", value: "Grade 12" },
      { label: "Stack", value: "Vanilla" },
      { label: "Host", value: "Pages" },
    ],
  },
  {
    id: "merge-conflict-love",
    name: "Ask Her",
    codename: "Neptune",
    category: "creative",
    categoryLabel: "Interactive Experience",
    tagline: "A merge conflict resolved over coffee.",
    description:
      "A coder-humour interactive site with evasive button physics, synthesised Web Audio chimes, and confetti. Proof that engineering can be playful.",
    techStack: ["Vanilla JS", "CSS Animations", "Web Audio API"],
    githubUrl: "https://github.com/jagdishsah126/merge-conflict-with-love",
    githubAccount: "jagdishsah126",
    liveUrl: "https://askher.jagdishsah.com.np/",
    status: "Live",
    highlights: [
      "Evasive button physics that eludes clicks",
      "Synthesised melodies via Web Audio API",
      "Zero dependencies — vanilla craft",
    ],
    metric: [
      { label: "Deps", value: "Zero" },
      { label: "Audio", value: "Synth" },
      { label: "Physics", value: "Custom" },
    ],
  },
];

export const FILTERS = [
  { id: "all", label: "All Systems", match: [] as ProjectCategory[] },
  { id: "data", label: "Data & Markets", match: ["data"] as ProjectCategory[] },
  { id: "web", label: "Web", match: ["web", "academic"] as ProjectCategory[] },
  { id: "system", label: "Systems", match: ["system", "extension"] as ProjectCategory[] },
  { id: "creative", label: "Creative", match: ["creative"] as ProjectCategory[] },
];

export const GITHUB_SPACES = [
  {
    id: "official",
    username: "Jagdishsah126",
    role: "The Flagship Citadel",
    focus: "Official / Formal / CV / Production Projects",
    badge: "Official & Production",
    bio: "My primary public portfolio account representing polished, well-engineered and reproducible applications suitable for professional evaluation.",
    url: "https://github.com/Jagdishsah126",
    repos: [
      { name: "nepse-floorsheet-archive", language: "Python" },
      { name: "Canteen", language: "JavaScript" },
      { name: "MD_File_Reader", language: "Python" },
      { name: "Insta_Analyzer_V1", language: "JavaScript" },
    ],
  },
  {
    id: "personal",
    username: "Jagdishsah",
    role: "The Personal Workshop",
    focus: "Personal Projects / Utilities / Formative History",
    badge: "Personal History",
    bio: "Personal utilities, early academic projects from Prasadi Academy, experiments and tools built to solve friction in my day-to-day computing workflow.",
    url: "https://github.com/Jagdishsah",
    repos: [
      { name: "Nepal_Mobile_store", language: "HTML" },
      { name: "Google_Colab", language: "Jupyter Notebook" },
      { name: "Neon_Backend", language: "Python" },
      { name: "HomePage", language: "HTML" },
    ],
  },
  {
    id: "financial",
    username: "DayaSah",
    role: "The Financial Observatory",
    focus: "NEPSE / Market Data Pipelines / Databases / Cloud APIs",
    badge: "Financial Engineering",
    bio: "Experimental research workshop focused on the Nepal Stock Exchange (NEPSE), distributed databases, APIs and algorithmic market intelligence.",
    url: "https://github.com/DayaSah",
    repos: [
      { name: "Nepse_Data", language: "Python" },
      { name: "My_Nepse_Diary", language: "Python" },
      { name: "Floorsheet_cockroachlabs", language: "Python" },
      { name: "Fast_API", language: "Python" },
    ],
  },
  {
    id: "academic",
    username: "Jagdish-sah",
    role: "The Academic Sanctum",
    focus: "BCT / IOE WRC College Coursework & Engineering Labs",
    badge: "IOE Engineering",
    bio: "Dedicated to academic coursework, laboratory assignments and theoretical engineering implementations at IOE Western Regional Campus, Pokhara.",
    url: "https://github.com/Jagdish-sah",
    repos: [
      { name: "Nepse-Diary-WebApp", language: "TypeScript" },
      { name: "HackNight_2026_By_Ices", language: "TypeScript" },
      { name: "OOP", language: "HTML" },
    ],
  },
  {
    id: "ai-agent",
    username: "YourZara",
    role: "The AI Agent Horizon",
    focus: "Agentic AI Pair-Programming & GitHub Automation",
    badge: "AI Co-Pilot",
    bio: "Associated with my personal AI assistant/agent workflow for automated commits, multi-agent repository orchestration and human–AI collaborative software development.",
    url: "https://github.com/YourZara",
    repos: [
      { name: "Nepse-AI-Intelligence", language: "Python" },
      { name: "Project-Zara", language: "JavaScript" },
      { name: "The-Eternal-Memory", language: "Markdown" },
      { name: "Study", language: "HTML" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.github },
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "Facebook", href: PROFILE.facebook },
  { label: "Instagram", href: PROFILE.instagram },
  { label: "WhatsApp", href: PROFILE.whatsapp },
  { label: "Links Hub", href: PROFILE.linksHub },
];
