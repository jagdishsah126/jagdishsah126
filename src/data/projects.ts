export type ProjectCategory = 'web' | 'data' | 'tool' | 'creative';

export interface Project {
  id: string;
  title: string;
  codename?: string;
  description: string;
  highlights?: string[];
  techStack: string[];
  githubAccount?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  category: ProjectCategory;
  featured: boolean;
  status?: 'Active' | 'Completed';
}

export const projectCategories: Record<'All' | ProjectCategory, string> = {
  All: 'All Projects',
  web: 'Web Apps',
  data: 'Data & NEPSE',
  tool: 'Tools & Experiments',
  creative: 'Creative',
};

export const projects: Project[] = [
  {
    id: '1',
    title: 'nepse-floorsheet-archive',
    codename: 'Mercury — Fast Pipeline',
    description:
      'An autonomous, version-controlled data pipeline that extracts the complete daily transaction floorsheet from the Nepal Stock Exchange and archives it into structured CSV files without third-party fees.',
    highlights: [
      'Daily NEPSE floorsheet transaction archive',
      'Version-controlled open CSV data repositories',
      'Automated cron workflows running autonomously',
    ],
    techStack: ['Python', 'GitHub Actions', 'Pandas', 'Web Scraping', 'Git'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/nepse-floorsheet-archive',
    liveUrl: 'https://github.com/jagdishsah126/nepse-floorsheet-archive/tree/main/Floorsheet',
    image: '/images/projects/1.svg',
    category: 'data',
    featured: true,
    status: 'Active',
  },
  {
    id: '2',
    title: 'Canteen (WRC Hostel PWA)',
    codename: 'Venus — Crafted Daily Utility',
    description:
      'Handcrafted offline-first mess billing manager for IOE WRC hostellers. Runs completely client-side with zero external cloud dependencies or server downtime.',
    highlights: [
      '100% offline-first functionality via Service Workers',
      'Persistent local data handling with IndexedDB / LocalStorage',
      'Real-time mess calculation and monthly expense ledger',
    ],
    techStack: ['Vanilla JavaScript', 'PWA Manifest', 'Service Workers', 'CSS3', 'Vercel'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/Canteen',
    liveUrl: 'https://canteen-wrc.vercel.app/',
    image: '/images/projects/3.svg',
    category: 'web',
    featured: true,
    status: 'Active',
  },
  {
    id: '3',
    title: 'MD_File_Reader',
    codename: 'Earth — Grounded Linux Native',
    description:
      'A lightweight, memory-efficient Linux Markdown previewer. Opens .md files directly from the file manager without a browser, Electron, or an internet connection.',
    highlights: [
      'Zero Electron overhead — consumes under 25MB RAM',
      'Direct desktop file-manager (.desktop) integration',
      'Instant cold-boot offline document previewing',
    ],
    techStack: ['Python', 'Linux Desktop Entry', 'GTK / Tkinter', 'Markdown'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/MD_File_Reader',
    image: '/images/projects/2.svg',
    category: 'tool',
    featured: true,
    status: 'Completed',
  },
  {
    id: '4',
    title: 'Insta_Analyzer_V1',
    codename: 'Mars — Analytical Probe',
    description:
      'A privacy-focused Chrome/Brave Manifest V3 extension for capturing, analyzing and comparing Instagram follower and following data without sending credentials or telemetry to remote servers.',
    highlights: [
      'Local differential computation (unfollowers / fans)',
      'Zero external tracking or credential leakage',
      'Clean Manifest V3 asynchronous architecture',
    ],
    techStack: ['JavaScript', 'Chrome Extensions API', 'Manifest V3', 'Local Storage'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/Insta_Analyzer_V1',
    image: '/images/projects/4.svg',
    category: 'tool',
    featured: true,
    status: 'Completed',
  },
  {
    id: '5',
    title: 'Nepse_Data (Market Analytics)',
    codename: 'Jupiter — Giant Analytical Core',
    description:
      'A private market screening and stock analytics dashboard built around NEPSE indicators, broker turnover concentration and sector momentum — without commercial financial software.',
    highlights: [
      'Multi-factor screening: smart money, volume breakout, broker trend',
      'Historical transaction data synthesis',
      'Being upgraded to a full web-based stack',
    ],
    techStack: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Matplotlib'],
    githubAccount: 'DayaSah',
    githubUrl: 'https://github.com/DayaSah/Nepse_Data',
    image: '/images/projects/11.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '6',
    title: 'My_Nepse_Diary',
    codename: 'Saturn — Ring of Trades & Records',
    description:
      'A granular trading journal and personal NEPSE portfolio tracker recording entry/exit logic, emotional states, broker distribution and risk-reward ratios.',
    highlights: [
      'Trade-by-trade behavioural and mathematical analytics',
      'Automated profit-loss, tax and SEBON commission accounting',
      'Research tools for completed trading sessions',
    ],
    techStack: ['Python', 'FastAPI', 'SQLite', 'Data Analysis'],
    githubAccount: 'DayaSah',
    githubUrl: 'https://github.com/DayaSah/My_Nepse_Diary',
    image: '/images/projects/10.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '7',
    title: 'Nepal_Mobile_store',
    codename: 'Uranus — Academic Genesis',
    description:
      'An e-commerce simulation built during Grade 12 at Prasadi Academy — my formative step into web development, interface design and client-side logic.',
    highlights: [
      'Grade 12 software development capstone',
      'Catalog browsing, shopping cart calculation and UI layout',
      'Hosted live on GitHub Pages since +2 days',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/Nepal_Mobile_store',
    liveUrl: 'https://jagdishsah.github.io/Nepal_Mobile_store/',
    image: '/images/projects/5.svg',
    category: 'web',
    featured: false,
    status: 'Completed',
  },
  {
    id: '8',
    title: 'Ask Her (Merge Conflict With Love)',
    codename: 'Neptune — Creative Outer Horizon',
    description:
      'A playful coder-themed interactive date request site with evasive physics buttons, synthesized Web Audio chimes and confetti explosions.',
    highlights: [
      'Evasive button physics that eludes clicks',
      'Synthesized audio melodies via Web Audio API',
      'Zero framework dependencies — pure vanilla craft',
    ],
    techStack: ['HTML5', 'CSS Animations', 'Vanilla JS', 'Web Audio API'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/merge-conflict-with-love',
    liveUrl: 'https://askher.jagdishsah.com.np/',
    image: '/images/projects/20.svg',
    category: 'creative',
    featured: false,
    status: 'Completed',
  },
  {
    id: '9',
    title: 'Nepse-Diary-WebApp',
    description:
      'Enterprise NEPSE stock trading terminal built with Next.js, React, TypeScript, Neon PostgreSQL and Prisma — featuring a FIFO WACC engine, broker TMS ledger, live market sync, AI analyst and risk journal.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Neon DB', 'Prisma', 'Tailwind CSS'],
    image: '/images/projects/9.svg',
    category: 'web',
    featured: false,
    status: 'Active',
  },
  {
    id: '10',
    title: 'Floorsheet_cockroachlabs',
    description:
      'An experimental NEPSE data pipeline that collects floorsheet data from ShareHub and stores it in CockroachDB.',
    techStack: ['Python', 'Web Scraping', 'CockroachDB', 'Data Engineering'],
    githubAccount: 'DayaSah',
    githubUrl: 'https://github.com/DayaSah/Floorsheet_cockroachlabs',
    image: '/images/projects/7.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '11',
    title: 'Fast_API',
    description:
      'A FastAPI backend supporting the personal HomePage project with portfolio and life-summary API endpoints.',
    techStack: ['Python', 'FastAPI', 'Backend', 'APIs'],
    githubAccount: 'DayaSah',
    githubUrl: 'https://github.com/DayaSah/Fast_API',
    image: '/images/projects/8.svg',
    category: 'tool',
    featured: false,
    status: 'Completed',
  },
  {
    id: '12',
    title: 'Floorshet_Visual_By_retotal',
    description: 'Interactive visualization of NEPSE floorsheet transaction data.',
    techStack: ['TypeScript', 'Data Visualization'],
    githubAccount: 'DayaSah',
    githubUrl: 'https://github.com/DayaSah/Floorshet_Visual_By_retotal',
    image: '/images/projects/12.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '13',
    title: 'Google_Colab',
    description: 'NEPSE data analysis notebooks running on Google Colab.',
    techStack: ['Python', 'Jupyter', 'Pandas', 'Data Analysis'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/Google_Colab',
    image: '/images/projects/13.svg',
    category: 'data',
    featured: false,
    status: 'Completed',
  },
  {
    id: '14',
    title: 'Neon_Backend',
    description: 'Backend utilities and experiments using Neon serverless PostgreSQL.',
    techStack: ['Python', 'Neon DB'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/Neon_Backend',
    image: '/images/projects/14.svg',
    category: 'tool',
    featured: false,
    status: 'Completed',
  },
  {
    id: '15',
    title: 'TMS_Ledger_By_ChatGpt_Codex',
    description: 'Broker TMS ledger experiment generated with ChatGPT Codex.',
    techStack: ['Python'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/TMS_Ledger_By_ChatGpt_Codex',
    image: '/images/projects/15.svg',
    category: 'tool',
    featured: false,
    status: 'Completed',
  },
  {
    id: '16',
    title: 'Redesigned_Nepal_Mobile_store',
    description: 'A modern redesign of the Grade 12 Nepal_Mobile_store academic project.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/Redesigned_Nepal_Mobile_store',
    image: '/images/projects/16.svg',
    category: 'web',
    featured: false,
    status: 'Completed',
  },
  {
    id: '17',
    title: 'HackNight_2026_By_Ices',
    description: 'Hackathon project built for HackNight 2026 by ICES.',
    techStack: ['TypeScript'],
    image: '/images/projects/17.svg',
    category: 'web',
    featured: false,
    status: 'Completed',
  },
  {
    id: '18',
    title: 'NEPSE AI Intelligence',
    codename: 'Moon of Planet XI — NEPSE Ecosystem Index',
    description:
      'An index rather than a codebase: a map of the NEPSE engineering ecosystem across three GitHub accounts, showing how ingestion, storage, analysis, and visualization repositories connect into one end-to-end system.',
    highlights: [
      'Maps 12 NEPSE repositories across three GitHub accounts',
      'Presents the full pipeline from ingestion to live dashboards',
      'Filterable card index with deployment tiles and live links',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    githubAccount: 'YourZara',
    githubUrl: 'https://github.com/YourZara/Nepse-AI-Intelligence',
    liveUrl: 'https://nepse.myzara.us.ci/',
    image: '/images/projects/18.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '19',
    title: 'Happy-Krishna-Janmashtami',
    description: 'A Bhagavad Gita meditative sanctuary site built for Janmashtami.',
    techStack: ['JavaScript', 'HTML', 'CSS'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/Jagdishsah126/Happy-Krishna-Janmashtami',
    image: '/images/projects/19.svg',
    category: 'creative',
    featured: false,
    status: 'Completed',
  },
  {
    id: '20',
    title: 'HomePage',
    description:
      'A personal browser homepage with quick links and a NEPSE portfolio / life-summary section backed by an API.',
    techStack: ['HTML', 'JavaScript', 'API Integration'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/HomePage',
    image: '/images/projects/6.svg',
    category: 'web',
    featured: false,
    status: 'Completed',
  },
  {
    id: '21',
    title: 'Linux_Data_Monitor',
    codename: 'Planet IX — Panel Telemetry',
    description:
      "A tiny, local-first Linux data monitor that reports today's network usage in the XFCE panel, with a per-application breakdown and 30-day history. It measures only — no firewall, throttling, root daemon, cloud, or telemetry.",
    highlights: [
      'Reads exact interface totals from /proc/net/dev without privileges',
      'Per-application usage via nethogs with a narrow reversible capability',
      '30-day SQLite history with per-application filtering and pruning',
    ],
    techStack: ['Python', 'XFCE Genmon', 'SQLite', 'nethogs', 'systemd --user', 'Tkinter'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/Linux_Data_Monitor',
    image: '/images/projects/21.svg',
    category: 'tool',
    featured: false,
    status: 'Active',
  },
  {
    id: '22',
    title: 'Vedetta',
    codename: 'Planet X — Desktop Watchtower',
    description:
      'A draggable, translucent Conky watchtower that reports every partition on a Linux disk — including unmounted ones — alongside CPU, RAM, swap, temperatures, fan, battery, and live network rates, with zero daemons or telemetry.',
    highlights: [
      'Per-partition disk table covering mounted and unmounted drives',
      'Exposes reserved ext4 space plus LUKS, LVM, and Btrfs layouts',
      'CPU, memory, swap, temps, fan, battery, and network readings',
    ],
    techStack: ['Bash', 'Conky', 'lsblk', 'df', 'X11', 'XFCE'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/Vedetta',
    image: '/images/projects/22.svg',
    category: 'tool',
    featured: false,
    status: 'Active',
  },
  {
    id: '23',
    title: 'NEPSE SMC Dashboard',
    codename: 'Planet XI — Smart Money Observatory',
    description:
      'A fully GitHub-hosted, auto-updating Smart Money Concepts screener for the Nepal Stock Exchange. Every weekday it ingests the public floorsheet archive, rebuilds a daily watchlist from broker-flow persistence and SMC structure, and publishes the static dashboard.',
    highlights: [
      'Daily GitHub Actions pipeline auto-updates from floorsheet archives',
      'Blends 60% broker-flow persistence with 40% SMC market structure',
      'Tracks BOS/CHoCH, FVGs, order blocks, liquidity levels, and retracements',
    ],
    techStack: ['Python', 'GitHub Actions', 'GitHub Pages', 'Pandas', 'Smart Money Concepts'],
    githubAccount: 'YourZara',
    githubUrl: 'https://github.com/YourZara/nepse-smc-dashboard',
    liveUrl: 'https://yourzara.github.io/nepse-smc-dashboard/',
    image: '/images/projects/23.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '24',
    title: 'The_Moon',
    codename: 'Moon of Earth — Interactive Poetry Satellite',
    description:
      'A small collection of moonlit code built with standard-library Python and vanilla JavaScript. It combines a phase-accurate Kathmandu moon card, a tide-like Moonwater poem, and The Lit Side — an interactive poem in six movements with pointer light, draggable moon phases, and a canvas starfield.',
    highlights: [
      'Phase-accurate lunar card computed for Kathmandu with sampled SVG geometry',
      'Moonwater interactive tide poem with eight anonymous lines',
      'The Lit Side poem in six movements with pointer light and moon rotation',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Python', 'SVG', 'Canvas'],
    githubAccount: 'Jagdishsah',
    githubUrl: 'https://github.com/Jagdishsah/The_Moon',
    liveUrl: 'https://moon.jagdishsah.com.np/',
    image: '/images/projects/24.svg',
    category: 'creative',
    featured: false,
    status: 'Active',
  },
  {
    id: '25',
    title: 'WRC Canteen Admin',
    codename: 'Moon of Venus — Offline Canteen Manager',
    description:
      "An offline-first manager PWA for running the WRC Hostel Canteen from the operator's side. It handles students, daily auto-marked meals, extras, cancellations, Bikram Sambat monthly bills, payments, guests, and JSON backups entirely in local storage.",
    highlights: [
      "Auto-marks Morning and Dinner meals from each student's start date",
      'Bikram Sambat monthly bills with billed, collected, and due totals',
      'Cancellations, guest entries, price freezing, and JSON backup/restore',
    ],
    techStack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'PWA'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/WRC_Canteen_AdminSide',
    liveUrl: 'https://wrc-canteen-admin.vercel.app/',
    image: '/images/projects/25.svg',
    category: 'web',
    featured: false,
    status: 'Active',
  },
  {
    id: '26',
    title: 'NEPSE Floorsheet Archive Visual',
    codename: 'Moon of Mercury — Broker Flow Visualizer',
    description:
      'A static, backend-free dashboard that reads broker-wise summary CSVs directly from the public NEPSE floorsheet archive and renders interactive charts in the browser. No server, API token, or build step is required.',
    highlights: [
      'Stock→brokers and Broker→stocks cumulative flow comparisons',
      'V2 market-wide heatmap, leaderboards, churn scatter, and streaks',
      'CSV export and shareable permalink state',
    ],
    techStack: ['Vanilla JS', 'HTML5', 'CSS3', 'CSV', 'GitHub Pages'],
    githubAccount: 'Jagdishsah126',
    githubUrl: 'https://github.com/jagdishsah126/nepse-floorsheet-archive-Visual',
    liveUrl: 'https://jagdishsah126.github.io/nepse-floorsheet-archive-Visual/',
    image: '/images/projects/26.svg',
    category: 'data',
    featured: false,
    status: 'Active',
  },
  {
    id: '27',
    title: 'Warp-Drive',
    codename: "Halley's Comet — Stellar Voyage 3D",
    description:
      'A pure Canvas2D 3D universe simulator where you pilot the SSV Aurora across 162 star systems, 391 worlds, 72 major galactic sites, four black holes, and twenty-one galaxies — all with zero dependencies and offline support.',
    highlights: [
      '162 star systems, 391 worlds, and 72 galactic sites in a browser engine',
      'Four black holes including Sagittarius A*, M87*, and Centaurus A*',
      'Six playable ship hulls, autopilot, warp, and discovery logbook',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas 2D', 'Procedural Audio'],
    githubAccount: 'YourZara',
    githubUrl: 'https://github.com/YourZara/Warp-Drive',
    liveUrl: 'https://warp-drive.myzara.us.ci/',
    image: '/images/projects/27.svg',
    category: 'creative',
    featured: false,
    status: 'Active',
  },
];

/** Search the displayed catalogue; every query term must match. */
export function filterProjects(category: 'All' | ProjectCategory, query: string): Project[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (category !== 'All' && project.category !== category) return false;
    const haystack = [
      project.title, project.codename, project.description, project.githubAccount,
      projectCategories[project.category], ...project.techStack, ...(project.highlights ?? []),
    ].filter(Boolean).join(' ').toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
