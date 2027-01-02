export interface Repo {
  name: string;
  description: string;
  language: string;
  url?: string;
  liveUrl?: string;
}

export interface GitHubProfile {
  username: string;
  displayName: string;
  role: string;
  focus: string;
  badge: string;
  bio: string;
  url: string;
  avatarUrl: string;
  repos: Repo[];
}

export const githubProfiles: GitHubProfile[] = [
  {
    username: 'Jagdishsah126',
    displayName: 'Jagdishsah126 — The Flagship Citadel',
    role: 'The Flagship Citadel',
    focus: 'Official / Formal / CV / Production Projects',
    badge: 'Official & Production',
    bio: 'My primary public portfolio account representing polished, well-engineered and reproducible applications suitable for professional evaluation.',
    url: 'https://github.com/Jagdishsah126',
    avatarUrl: 'https://avatars.githubusercontent.com/u/319445248?v=4',
    repos: [
      {
        name: 'Pet',
        description: 'Luna Pet — offline-first animated Linux and Android companion with focus sessions, local reminders and optional beta chat.',
        language: 'Rust / Kotlin',
        url: "https://github.com/jagdishsah126/Pet",
      },
      {
        name: 'nepse-floorsheet-archive',
        description: 'Autonomous pipeline scraping complete daily NEPSE floorsheet data into version-controlled CSVs.',
        language: 'Python',
        url: 'https://github.com/Jagdishsah126/nepse-floorsheet-archive',
        liveUrl: 'https://github.com/Jagdishsah126/nepse-floorsheet-archive/tree/main/Floorsheet',
      },
      {
        name: 'nepse-floorsheet-archive-Visual',
        description: 'Backend-free dashboard for broker-wise NEPSE floorsheet summaries.',
        language: 'JavaScript',
        url: 'https://github.com/Jagdishsah126/nepse-floorsheet-archive-Visual',
        liveUrl: 'https://jagdishsah126.github.io/nepse-floorsheet-archive-Visual/',
      },
      {
        name: 'Canteen',
        description: 'Zero-cloud, 100% client-side PWA for monthly canteen/bill management for WRC hostellers.',
        language: 'JavaScript',
        url: 'https://github.com/Jagdishsah126/Canteen',
        liveUrl: 'https://canteen-wrc.vercel.app/',
      },
      {
        name: 'WRC_Canteen_AdminSide',
        description: 'Single-device offline admin PWA for auto-meal marking and Bikram Sambat billing.',
        language: 'TypeScript',
        url: 'https://github.com/Jagdishsah126/WRC_Canteen_AdminSide',
        liveUrl: 'https://wrc-canteen-admin.vercel.app/',
      },
      {
        name: 'Linux_Data_Monitor',
        description: 'Measurement-only XFCE panel monitor for daily network data usage with 30-day history.',
        language: 'Python',
        url: 'https://github.com/Jagdishsah126/Linux_Data_Monitor',
      },
      {
        name: 'Vedetta',
        description: 'Translucent Conky desktop watchtower for Linux disks, CPU, memory, and thermals.',
        language: 'Bash',
        url: 'https://github.com/Jagdishsah126/Vedetta',
      },
      {
        name: 'MD_File_Reader',
        description: 'Lightweight, memory-efficient Markdown previewer for Linux — opens .md files without a browser, Electron or internet.',
        language: 'Python',
        url: 'https://github.com/Jagdishsah126/MD_File_Reader',
      },
      {
        name: 'Insta_Analyzer_V1',
        description: 'Privacy-first Brave/Chrome extension to capture, analyze and compare Instagram followers/following.',
        language: 'JavaScript',
        url: 'https://github.com/Jagdishsah126/Insta_Analyzer_V1',
      },
      {
        name: 'merge-conflict-with-love',
        description: 'A playful website to resolve a merge conflict over coffee — asking someone special out.',
        language: 'CSS',
        url: 'https://github.com/Jagdishsah126/merge-conflict-with-love',
        liveUrl: 'https://askher.jagdishsah.com.np/',
      },
      {
        name: 'Happy-Krishna-Janmashtami',
        description: 'A Bhagavad Gita meditative sanctuary site for Janmashtami.',
        language: 'JavaScript',
        url: 'https://github.com/Jagdishsah126/Happy-Krishna-Janmashtami',
      },
      {
        name: 'jagdishsah126',
        description: 'Personal profile hub & portfolio site built with Next.js, Tailwind CSS and TypeScript.',
        language: 'TypeScript',
        url: 'https://github.com/Jagdishsah126/jagdishsah126',
        liveUrl: 'https://jagdishsah.com.np',
      },
    ],
  },
  {
    username: 'Jagdishsah',
    displayName: 'Jagdishsah — The Personal Workshop',
    role: 'The Personal Workshop',
    focus: 'Personal Projects / Utilities / Formative History',
    badge: 'Personal History',
    bio: 'Personal utilities, early academic projects from Prasadi Academy, experiments and tools built to solve friction in my day-to-day computing workflow.',
    url: 'https://github.com/Jagdishsah',
    avatarUrl: 'https://avatars.githubusercontent.com/u/159542228?v=4',
    repos: [
      {
        name: 'The_Moon',
        description: 'Interactive moonlit poetry site with a Kathmandu moon card and canvas starfield.',
        language: 'JavaScript',
        url: 'https://github.com/Jagdishsah/The_Moon',
        liveUrl: 'https://moon.jagdishsah.com.np/',
      },
      {
        name: 'Nepal_Mobile_store',
        description: 'Academic CS project from Grade 12 (Computer Project-02) at Prasadi Academy, Lalitpur.',
        language: 'HTML',
        url: 'https://github.com/Jagdishsah/Nepal_Mobile_store',
        liveUrl: 'https://jagdishsah.github.io/Nepal_Mobile_store/',
      },
      {
        name: 'Redesigned_Nepal_Mobile_store',
        description: 'Redesign of the Grade 12 Nepal_Mobile_store academic project.',
        language: 'HTML',
        url: 'https://github.com/Jagdishsah/Redesigned_Nepal_Mobile_store',
      },
      {
        name: 'Google_Colab',
        description: 'NEPSE data analysis notebooks running on Google Colab.',
        language: 'Jupyter Notebook',
        url: 'https://github.com/Jagdishsah/Google_Colab',
      },
      {
        name: 'Neon_Backend',
        description: 'Backend utilities and experiments using Neon serverless Postgres.',
        language: 'Python',
        url: 'https://github.com/Jagdishsah/Neon_Backend',
      },
      {
        name: 'TMS_Ledger_By_ChatGpt_Codex',
        description: 'Broker TMS ledger experiment generated with ChatGPT Codex.',
        language: 'Python',
        url: 'https://github.com/Jagdishsah/TMS_Ledger_By_ChatGpt_Codex',
      },
      {
        name: 'HomePage',
        description: 'Personal browser homepage with quick links and a NEPSE API section.',
        language: 'HTML',
        url: 'https://github.com/Jagdishsah/HomePage',
      },
    ],
  },
  {
    username: 'DayaSah',
    displayName: 'DayaSah — The Financial Observatory',
    role: 'The Financial Observatory',
    focus: 'NEPSE / Market Data Pipelines / Databases / Cloud APIs',
    badge: 'Financial Engineering',
    bio: 'Experimental research workshop focused on the Nepal Stock Exchange (NEPSE), distributed databases, APIs and algorithmic market intelligence.',
    url: 'https://github.com/DayaSah',
    avatarUrl: 'https://avatars.githubusercontent.com/u/262603635?v=4',
    repos: [
      {
        name: 'Nepse_Data',
        description: 'Analyzing NEPSE data and market indicators through Python and APIs.',
        language: 'Python',
      },
      {
        name: 'My_Nepse_Diary',
        description: 'Trading journal recording all NEPSE transactions and activity via Supabase.',
        language: 'Python',
      },
      {
        name: 'Floorsheet_cockroachlabs',
        description: 'Experimental NEPSE floorsheet pipeline scraping ShareHub data into CockroachDB.',
        language: 'Python',
        url: 'https://github.com/DayaSah/Floorsheet_cockroachlabs',
      },
      {
        name: 'Fast_API',
        description: 'FastAPI backend supporting the personal HomePage project.',
        language: 'Python',
        url: 'https://github.com/DayaSah/Fast_API',
      },
      {
        name: 'Floorshet_Visual_By_retotal',
        description: 'Visualization of NEPSE floorsheet data.',
        language: 'TypeScript',
        url: 'https://github.com/DayaSah/Floorshet_Visual_By_retotal',
      },
      {
        name: 'Emotions_UnExpressed',
        description: 'A personal HTML page experiment.',
        language: 'HTML',
        url: 'https://github.com/DayaSah/Emotions_UnExpressed',
      },
    ],
  },
  {
    username: 'YourZara',
    displayName: 'YourZara — The AI Agent Horizon',
    role: 'The AI Agent Horizon',
    focus: 'Agentic AI Pair-Programming & GitHub Automation',
    badge: 'AI Co-Pilot',
    bio: 'Associated with my personal AI assistant/agent workflow for automated commits, multi-agent repository orchestration and human-AI collaborative software development.',
    url: 'https://github.com/YourZara',
    avatarUrl: 'https://avatars.githubusercontent.com/u/323277726?v=4',
    repos: [
      {
        name: 'nepse-smc-dashboard',
        description: 'Auto-updating NEPSE Smart Money Concepts screener powered by broker-flow persistence.',
        language: 'Python',
        url: 'https://github.com/YourZara/nepse-smc-dashboard',
        liveUrl: 'https://yourzara.github.io/nepse-smc-dashboard/',
      },
      {
        name: 'Nepse-AI-Intelligence',
        description: 'Central index of NEPSE ingestion, storage, analysis, and visualization repositories.',
        language: 'Python',
        url: 'https://github.com/YourZara/Nepse-AI-Intelligence',
        liveUrl: 'https://nepse.myzara.us.ci/',
      },
      {
        name: 'Warp-Drive',
        description: 'Flyable 3D warp-drive universe with black holes, galaxies, and 604 worlds.',
        language: 'JavaScript',
        url: 'https://github.com/YourZara/Warp-Drive',
        liveUrl: 'https://warp-drive.myzara.us.ci/',
      },
      {
        name: 'The-Eternal-Memory',
        description: 'A digital sanctuary and philosophical chronicle.',
        language: 'Markdown',
        url: 'https://github.com/YourZara/The-Eternal-Memory',
      },
      {
        name: 'Study',
        description: 'Personal IOE/BCT study materials — Digital Logic and OOP.',
        language: 'HTML',
        url: 'https://github.com/YourZara/Study',
      },
      {
        name: 'Poems',
        description: 'A collection of digital poems and verses.',
        language: 'HTML',
        url: 'https://github.com/YourZara/Poems',
      },
    ],
  },
];
