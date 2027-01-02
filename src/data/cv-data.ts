import { EDUCATION, PERSONAL, SOCIAL_LINKS } from './site';

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  domain: string;
  github: string;
  linkedin: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  location: string;
  degree: string;
  year: string;
  score?: string;
  description: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface CVData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: { category: string; items: string[] }[];
  projects: { name: string; description: string; tech: string; url?: string; liveUrl?: string }[];
  interests: string[];
  languages: { name: string; role: string; level: string }[];
  aiUsage: string[];
  careerDirection: string[];
}

export const cvData: CVData = {
  personalInfo: {
    name: PERSONAL.name,
    title: 'Computer Engineering Student | Full-Stack Developer | NEPSE Market Analyst',
    location: 'Pokhara, Nepal | Home: Bishnupur, Siraha, Nepal',
    email: PERSONAL.email,
    phone: PERSONAL.phone,
    domain: PERSONAL.website,
    github: PERSONAL.githubMain,
    linkedin: SOCIAL_LINKS.linkedin,
    summary:
      'Computer engineering student at IOE Western Regional Campus, Pokhara. I use Python and SQL to archive NEPSE transactions and build tools for market research. I also built an offline canteen billing app for hostel students and work with Next.js and TypeScript.',
  },
  education: EDUCATION.map((edu) => ({
    id: edu.id,
    institution: edu.institution,
    location: edu.location,
    degree: edu.degree,
    year: edu.year,
    score: edu.score,
    description: edu.description,
  })),
  experience: [
    {
      id: '1',
      role: 'Independent Developer, NEPSE Data Analyst & BCT Student',
      company: 'Personal Projects & Academic Work',
      duration: '2024 – Present',
      description:
        'Building practical projects across web, data pipelines, automation and market analytics while studying BCT. Part-time short-term swing trader in NEPSE.',
      achievements: [
        'Developed Luna Pet, an offline-first Linux and Android companion using Rust/GTK and Kotlin, with local reminders and focus sessions.',
        'Designed nepse-floorsheet-archive to archive daily NEPSE floorsheets as open, version-controlled CSVs.',
        'Built Canteen, an offline-first PWA used by IOE WRC hostellers for monthly mess billing.',
        'Created MD_File_Reader, a lightweight Linux Markdown previewer, and Insta_Analyzer_V1, a privacy-focused browser extension.',
        'Built Linux telemetry utilities (Linux_Data_Monitor, Vedetta), the WRC Canteen Admin PWA, and interactive creative experiments (The_Moon, Warp-Drive).',
        'Developed price-action, volume-spread and broker-flow dashboards for quantitative NEPSE analysis, including the NEPSE SMC Dashboard and Floorsheet Archive Visual.',
        'Collaborate with agentic AI tools such as Antigravity CLI, Cursor CLI, Gemini and Claude for architecture, implementation and review.',
      ],
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'C++', 'C', 'SQL'],
    },
    {
      category: 'Web & Full-Stack',
      items: [
        'React / Next.js',
        'Node.js & Express',
        'Tailwind CSS',
        'Progressive Web Apps (PWA)',
        'FastAPI / Flask',
        'HTML5 / CSS3 / Web Audio API',
      ],
    },
    {
      category: 'Data Engineering & Analysis',
      items: [
        'Pandas & NumPy',
        'Web Scraping & Extraction',
        'Autonomous Pipelines',
        'NEPSE Floorsheet Analysis',
        'BeautifulSoup / Selenium',
      ],
    },
    {
      category: 'Databases & Cloud',
      items: ['PostgreSQL', 'CockroachDB', 'Supabase & Neon DB', 'MongoDB', 'SQLite', 'IndexedDB / LocalStorage'],
    },
    {
      category: 'AI & Modern Workflow',
      items: [
        'Agentic AI Pair-Programming',
        'Antigravity CLI / Cursor CLI',
        'LLM System Architecture',
        'Git & GitHub Automation',
        'Linux OS Integration',
        'Vercel Deployment',
      ],
    },
  ],
  projects: [
    {
      name: 'Luna Pet',
      description: 'Native offline-first animated companion for Linux XFCE and Android, with study reminders and 2.0 beta companion journals.',
      tech: 'Rust, GTK 3, X11, Kotlin, Android Canvas, Python',
      url: "https://github.com/jagdishsah126/Pet",
    },
    {
      name: 'nepse-floorsheet-archive',
      description: 'Autonomous GitHub Actions pipeline capturing daily NEPSE floorsheet transactions into open CSV archives.',
      tech: 'Python, GitHub Actions, Pandas',
      url: 'https://github.com/jagdishsah126/nepse-floorsheet-archive',
      liveUrl: 'https://github.com/jagdishsah126/nepse-floorsheet-archive/tree/main/Floorsheet',
    },
    {
      name: 'Canteen (WRC Hostel PWA)',
      description: 'Handcrafted offline-first progressive web app for monthly mess billing at IOE WRC hostels.',
      tech: 'Vanilla JavaScript, PWA, Service Workers',
      url: 'https://github.com/jagdishsah126/Canteen',
      liveUrl: 'https://canteen-wrc.vercel.app/',
    },
    {
      name: 'MD_File_Reader',
      description: 'Lightweight, memory-efficient Linux Markdown previewer that opens files directly from the file manager.',
      tech: 'Python, Linux Desktop Entry, GTK / Tkinter',
      url: 'https://github.com/jagdishsah126/MD_File_Reader',
    },
    {
      name: 'Insta_Analyzer_V1',
      description: 'Privacy-focused Chrome/Brave Manifest V3 extension for local Instagram follower/following analytics.',
      tech: 'JavaScript, Manifest V3, Chrome Extensions API',
      url: 'https://github.com/jagdishsah126/Insta_Analyzer_V1',
    },
    {
      name: 'Nepse_Data',
      description: 'Private market screening dashboard analyzing broker turnover, sector momentum and smart-money accumulation.',
      tech: 'Python, Streamlit, Pandas, NumPy',
    },
    {
      name: 'My_Nepse_Diary',
      description: 'Granular NEPSE trading journal with risk-reward, tax and broker commission analytics.',
      tech: 'Python, FastAPI, SQLite',
    },
    {
      name: 'Nepal_Mobile_store',
      description: 'Grade 12 academic e-commerce simulation built at Prasadi Academy.',
      tech: 'HTML5, CSS3, JavaScript',
      url: 'https://github.com/Jagdishsah/Nepal_Mobile_store',
      liveUrl: 'https://jagdishsah.github.io/Nepal_Mobile_store/',
    },
    {
      name: 'Ask Her (Merge Conflict With Love)',
      description: 'Playful coder-themed interactive web experience with evasive buttons, Web Audio chimes and confetti.',
      tech: 'HTML5, CSS Animations, Vanilla JS, Web Audio API',
      url: 'https://github.com/jagdishsah126/merge-conflict-with-love',
      liveUrl: 'https://askher.jagdishsah.com.np/',
    },
    {
      name: 'Linux_Data_Monitor',
      description: "Measurement-only XFCE panel monitor for daily network usage with per-application breakdown and 30-day history.",
      tech: 'Python, XFCE Genmon, SQLite, nethogs',
      url: 'https://github.com/jagdishsah126/Linux_Data_Monitor',
    },
    {
      name: 'Vedetta',
      description: 'Translucent Linux desktop watchtower reporting mounted and unmounted disks, CPU, memory, thermals and network rates.',
      tech: 'Bash, Conky, lsblk, X11',
      url: 'https://github.com/jagdishsah126/Vedetta',
    },
    {
      name: 'NEPSE SMC Dashboard',
      description: 'Auto-updating Smart Money Concepts screener built from broker-flow persistence and SMC market structure.',
      tech: 'Python, GitHub Actions, GitHub Pages, Pandas',
      url: 'https://github.com/YourZara/nepse-smc-dashboard',
      liveUrl: 'https://yourzara.github.io/nepse-smc-dashboard/',
    },
    {
      name: 'The_Moon',
      description: 'Interactive moonlit poetry collection with a phase-accurate Kathmandu moon card and canvas starfield.',
      tech: 'HTML5, CSS3, Vanilla JS, Python, SVG, Canvas',
      url: 'https://github.com/Jagdishsah/The_Moon',
      liveUrl: 'https://moon.jagdishsah.com.np/',
    },
    {
      name: 'WRC Canteen Admin',
      description: 'Offline-first single-device admin PWA for auto-meal marking, Bikram Sambat billing and local JSON backups.',
      tech: 'React 18, TypeScript, Vite, Tailwind CSS, Zustand, PWA',
      url: 'https://github.com/jagdishsah126/WRC_Canteen_AdminSide',
      liveUrl: 'https://wrc-canteen-admin.vercel.app/',
    },
    {
      name: 'NEPSE Floorsheet Archive Visual',
      description: 'Backend-free dashboard rendering broker-wise NEPSE floorsheet summary CSVs into interactive charts.',
      tech: 'Vanilla JS, HTML5, CSS3, CSV, GitHub Pages',
      url: 'https://github.com/jagdishsah126/nepse-floorsheet-archive-Visual',
      liveUrl: 'https://jagdishsah126.github.io/nepse-floorsheet-archive-Visual/',
    },
    {
      name: 'NEPSE AI Intelligence',
      description: 'Central index mapping NEPSE ingestion, storage, analysis and visualization repositories across three accounts.',
      tech: 'HTML5, CSS3, JavaScript, GitHub Pages',
      url: 'https://github.com/YourZara/Nepse-AI-Intelligence',
      liveUrl: 'https://nepse.myzara.us.ci/',
    },
    {
      name: 'Warp-Drive',
      description: 'Dependency-free Canvas2D 3D universe simulator with 162 star systems, black holes and procedural audio.',
      tech: 'HTML5, CSS3, Vanilla JS, Canvas 2D, Procedural Audio',
      url: 'https://github.com/YourZara/Warp-Drive',
      liveUrl: 'https://warp-drive.myzara.us.ci/',
    },
  ],
  interests: [
    'NEPSE and Quantitative Trading',
    'Autonomous Data Pipelines',
    'Full-Stack Web Engineering',
    'Human-Agent AI Collaboration',
    'Open Financial Data',
    'Science, Cosmos and Exploration',
  ],
  languages: PERSONAL.languages,
  aiUsage: [
    'Antigravity CLI — primary agentic AI pair programmer',
    'Cursor CLI — second agentic AI when AGY tokens expire',
    'Gemini — study, planning and architecture',
    'ChatGPT — ideation, project planning and creative work',
    'Claude — standalone website and script experiments',
  ],
  careerDirection: [
    'Data engineering and financial technology (NEPSE data tooling)',
    'Agentic AI systems and automation',
    'Remote / hybrid full-stack engineering',
    'Part-time short-term swing NEPSE trader',
  ],
};
