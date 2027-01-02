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
  githubUrl?: string;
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
  facebook: "https://www.facebook.com/jagdish.sah.king/",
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
      desc: "I compare net quantities across brokers and trading days. A broker can serve many clients, so its activity alone cannot identify a particular investor.",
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
    "I’m moving my personal analysis dashboards from Streamlit to Next.js so I can compare broker activity and price movement in one view.",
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
    id: "luna-pet",
    name: "Luna Pet",
    codename: "Planet XII",
    category: "system",
    categoryLabel: "Native Desktop & Mobile Companion",
    tagline: "A Himalayan fox for quiet study sessions and everyday companionship.",
    description: "An offline-first animated Himalayan fox companion with native Linux Mint XFCE and Android 8+ editions. Luna explores the screen, plays, provides local reminders and supports 25-minute study sessions. The 2.0 betas add multiple companions, individual mood and friendship journals, and optional, explicitly requested model chat.",
    techStack: ["Rust","GTK 3","X11","Kotlin","Android Canvas","Python","GitHub Actions"],
    githubUrl: "https://github.com/jagdishsah126/Pet",
    githubAccount: "jagdishsah126",
    status: "Stable editions · 2.0 betas",
    highlights: ["Linux 1.4.2 (.deb) and Android 1.2.4 (signed APK) stable installers","Local animated companion, reminders, focus sessions and movement modes","2.0 betas: multiple companions, imported portraits and private local journals","Offline chat by default in 2.0; optional remote model connections require confirmation"],
    metric: [{ label: "Platforms", value: "2" }, { label: "Focus", value: "25 min" }, { label: "Mode", value: "Offline" }],
  },
  {
    id: "project-zara",
    name: "Project Zara",
    codename: "Earth",
    category: "creative",
    categoryLabel: "Generative PWA",
    tagline: "An offline constellation of memories, letters and sound.",
    description: "Explore a 550-star memory map, read letters across time and save a personal time capsule in the browser.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D", "Web Audio API", "PWA"],
    githubUrl: "https://github.com/YourZara/Project-Zara",
    githubAccount: "YourZara",
    liveUrl: "https://project.myzara.us.ci/",
    status: "Active",
    highlights: [
      "A canvas constellation with depth and ambient sound",
      "Six chapters of letters and an interactive companion terminal",
      "A quote studio with high-resolution PNG export",
    ],
    metric: [{ label: "Stars", value: "550" }],
  },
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
      "A personal ledger recording entry and exit logic, emotional state, commission, tax, and risk-to-reward.",
    techStack: ["Python", "FastAPI", "SQLite", "Data Analysis"],
    githubAccount: "DayaSah",
    status: "Active",
    highlights: [
      "Trade-by-trade behavioral and mathematical analytics",
      "Automated P&L, tax and SEBON commission accounting",
      "Review of entry and exit decisions alongside results",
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
  {
    id: "linux-data-monitor",
    name: "Linux Data Monitor",
    codename: "Planet IX",
    category: "system",
    categoryLabel: "Panel Telemetry",
    tagline: "Measurement-only XFCE panel monitor for daily network data usage.",
    description:
      "A tiny, local-first Linux data monitor that reports today's network usage in the XFCE panel, with a per-application breakdown and 30-day history. It measures only — no firewall, throttling, root daemon, cloud, or telemetry.",
    techStack: ["Python", "XFCE Genmon", "SQLite", "nethogs", "systemd --user", "Tkinter"],
    githubUrl: "https://github.com/jagdishsah126/Linux_Data_Monitor",
    githubAccount: "jagdishsah126",
    status: "Active",
    highlights: [
      "Reads exact interface totals from /proc/net/dev without privileges",
      "Per-application usage via nethogs with a narrow reversible capability",
      "30-day SQLite history with per-application filtering and pruning",
    ],
    metric: [
      { label: "Scope", value: "Local" },
      { label: "Memory", value: "~16MB" },
      { label: "History", value: "30 days" },
    ],
  },
  {
    id: "vedetta",
    name: "Vedetta",
    codename: "Planet X",
    category: "system",
    categoryLabel: "Desktop Watchtower",
    tagline: "Translucent Linux desktop watchtower for disks, CPU, memory, and thermals.",
    description:
      "A draggable, translucent Conky watchtower that reports every partition on a Linux disk — including unmounted ones — alongside CPU, RAM, swap, temperatures, fan, battery, and live network rates, with zero daemons or telemetry.",
    techStack: ["Bash", "Conky", "lsblk", "df", "X11", "XFCE"],
    githubUrl: "https://github.com/jagdishsah126/Vedetta",
    githubAccount: "jagdishsah126",
    status: "Active",
    highlights: [
      "Per-partition disk table covering mounted and unmounted drives",
      "Exposes reserved ext4 space plus LUKS, LVM, and Btrfs layouts",
      "CPU, memory, swap, temps, fan, battery, and network readings",
    ],
    metric: [
      { label: "Mode", value: "Read-only" },
      { label: "Daemon", value: "None" },
      { label: "Disks", value: "All" },
    ],
  },
  {
    id: "nepse-smc-dashboard",
    name: "NEPSE SMC Dashboard",
    codename: "Planet XI",
    category: "data",
    categoryLabel: "Smart Money Observatory",
    tagline: "Auto-updating NEPSE Smart Money Concepts screener powered by broker flow.",
    description:
      "A fully GitHub-hosted, auto-updating Smart Money Concepts screener for the Nepal Stock Exchange. Every weekday it ingests the public floorsheet archive, rebuilds a daily watchlist from broker-flow persistence and SMC structure, and publishes the static dashboard.",
    techStack: ["Python", "GitHub Actions", "GitHub Pages", "Pandas", "Smart Money Concepts"],
    githubUrl: "https://github.com/YourZara/nepse-smc-dashboard",
    githubAccount: "YourZara",
    liveUrl: "https://yourzara.github.io/nepse-smc-dashboard/",
    status: "Active",
    highlights: [
      "Daily GitHub Actions pipeline auto-updates from floorsheet archives",
      "Blends 60% broker-flow persistence with 40% SMC market structure",
      "Tracks BOS/CHoCH, FVGs, order blocks, liquidity levels, and retracements",
    ],
    metric: [
      { label: "Blend", value: "60 / 40" },
      { label: "Cadence", value: "Daily" },
      { label: "Host", value: "Pages" },
    ],
  },
  {
    id: "the-moon",
    name: "The Lit Side (The Moon)",
    codename: "Moon of Earth",
    category: "creative",
    categoryLabel: "Interactive Poetry Satellite",
    tagline: "An anonymous poem in six movements you can feel.",
    description:
      "A small collection of moonlit code built with standard-library Python and vanilla JavaScript. It combines a phase-accurate Kathmandu moon card, a tide-like Moonwater poem, and The Lit Side — an interactive poem in six movements with pointer light, draggable moon phases, and a canvas starfield.",
    techStack: ["HTML5", "CSS3", "Vanilla JS", "Python", "SVG", "Canvas"],
    githubUrl: "https://github.com/Jagdishsah/The_Moon",
    githubAccount: "Jagdishsah",
    liveUrl: "https://moon.jagdishsah.com.np/",
    status: "Active",
    highlights: [
      "Phase-accurate lunar card computed for Kathmandu with sampled SVG geometry",
      "Moonwater interactive tide poem with eight anonymous lines",
      "The Lit Side poem in six movements with pointer light and moon rotation",
    ],
    metric: [
      { label: "Poem", value: "6 movements" },
      { label: "Phase", value: "Kathmandu" },
      { label: "Stack", value: "Vanilla" },
    ],
  },
  {
    id: "wrc-canteen-admin",
    name: "WRC Canteen Admin",
    codename: "Moon of Venus",
    category: "web",
    categoryLabel: "Offline Canteen Manager PWA",
    tagline: "Single-device offline admin PWA for auto-meal marking and BS billing.",
    description:
      "An offline-first manager PWA for running the WRC Hostel Canteen from the operator's side. It handles students, daily auto-marked meals, extras, cancellations, Bikram Sambat monthly bills, payments, guests, and JSON backups entirely in local storage.",
    techStack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "PWA"],
    githubUrl: "https://github.com/jagdishsah126/WRC_Canteen_AdminSide",
    githubAccount: "jagdishsah126",
    liveUrl: "https://wrc-canteen-admin.vercel.app/",
    status: "Active",
    highlights: [
      "Auto-marks Morning and Dinner meals from each student's start date",
      "Bikram Sambat monthly bills with billed, collected, and due totals",
      "Cancellations, guest entries, price freezing, and JSON backup/restore",
    ],
    metric: [
      { label: "Storage", value: "Local" },
      { label: "Billing", value: "BS" },
      { label: "Backend", value: "None" },
    ],
  },
  {
    id: "floorsheet-visual",
    name: "NEPSE Floorsheet Archive Visual",
    codename: "Moon of Mercury",
    category: "data",
    categoryLabel: "Broker Flow Visualizer",
    tagline: "Backend-free dashboard for broker-wise NEPSE floorsheet summaries.",
    description:
      "A static, backend-free dashboard that reads broker-wise summary CSVs directly from the public NEPSE floorsheet archive and renders interactive charts in the browser. No server, API token, or build step is required.",
    techStack: ["Vanilla JS", "HTML5", "CSS3", "CSV", "GitHub Pages"],
    githubUrl: "https://github.com/jagdishsah126/nepse-floorsheet-archive-Visual",
    githubAccount: "jagdishsah126",
    liveUrl: "https://jagdishsah126.github.io/nepse-floorsheet-archive-Visual/",
    status: "Active",
    highlights: [
      "Stock→brokers and Broker→stocks cumulative flow comparisons",
      "V2 market-wide heatmap, leaderboards, churn scatter, and streaks",
      "CSV export and shareable permalink state",
    ],
    metric: [
      { label: "Backend", value: "None" },
      { label: "Source", value: "CSV" },
      { label: "Export", value: "CSV" },
    ],
  },
  {
    id: "nepse-ai-intelligence",
    name: "NEPSE AI Intelligence",
    codename: "Moon of Planet XI",
    category: "data",
    categoryLabel: "NEPSE Ecosystem Index",
    tagline: "Central index of NEPSE ingestion, storage, analysis, and visualization repos.",
    description:
      "An index rather than a codebase: a map of the NEPSE engineering ecosystem across three GitHub accounts, showing how ingestion, storage, analysis, and visualization repositories connect into one end-to-end system.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/YourZara/Nepse-AI-Intelligence",
    githubAccount: "YourZara",
    liveUrl: "https://nepse.myzara.us.ci/",
    status: "Active",
    highlights: [
      "Maps 12 NEPSE repositories across three GitHub accounts",
      "Presents the full pipeline from ingestion to live dashboards",
      "Filterable card index with deployment tiles and live links",
    ],
    metric: [
      { label: "Repos", value: "12" },
      { label: "Scope", value: "Index" },
      { label: "Host", value: "Pages" },
    ],
  },
  {
    id: "warp-drive",
    name: "Warp-Drive",
    codename: "Halley's Comet",
    category: "creative",
    categoryLabel: "Stellar Voyage 3D",
    tagline: "Flyable 3D warp-drive universe with black holes, galaxies, and 604 worlds.",
    description:
      "A pure Canvas2D 3D universe simulator where you pilot the SSV Aurora across 162 star systems, 391 worlds, 72 major galactic sites, four black holes, and twenty-one galaxies — all with zero dependencies and offline support.",
    techStack: ["HTML5", "CSS3", "Vanilla JS", "Canvas 2D", "Procedural Audio"],
    githubUrl: "https://github.com/YourZara/Warp-Drive",
    githubAccount: "YourZara",
    liveUrl: "https://warp-drive.myzara.us.ci/",
    status: "Active",
    highlights: [
      "162 star systems, 391 worlds, and 72 galactic sites in a browser engine",
      "Four black holes including Sagittarius A*, M87*, and Centaurus A*",
      "Six playable ship hulls, autopilot, warp, and discovery logbook",
    ],
    metric: [
      { label: "Systems", value: "162" },
      { label: "Worlds", value: "391" },
      { label: "Deps", value: "Zero" },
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
      { name: "Pet", language: "Rust / Kotlin" },
      { name: "WRC_Canteen_AdminSide", language: "TypeScript" },
      { name: "nepse-floorsheet-archive-Visual", language: "JavaScript" },
      { name: "Linux_Data_Monitor", language: "Python" },
      { name: "Vedetta", language: "Bash" },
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
      { name: "The_Moon", language: "JavaScript" },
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
      { name: "Floorsheet_cockroachlabs", language: "Python" },
      { name: "Fast_API", language: "Python" },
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
      { name: "nepse-smc-dashboard", language: "Python" },
      { name: "Nepse-AI-Intelligence", language: "Python" },
      { name: "Warp-Drive", language: "JavaScript" },
      { name: "Project-Zara", language: "JavaScript" },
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

export const STATS = [
  { value: String(PROJECTS.length), label: "Projects" },
  { value: String(GITHUB_SPACES.length).padStart(2, "0"), label: "GitHub Spaces" },
  { value: "3.69", label: "+2 Science GPA" },
  { value: "00", label: "Backlogs" },
];
