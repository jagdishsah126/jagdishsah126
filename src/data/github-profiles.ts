export interface Repo {
  name: string;
  description: string;
  language: string;
  url: string;
  liveUrl?: string;
}

export interface GitHubProfile {
  username: string;
  displayName: string;
  bio: string;
  repoCount: number;
  url: string;
  avatarUrl: string;
  repos: Repo[];
}

export const githubProfiles: GitHubProfile[] = [
  {
    username: 'DayaSah',
    displayName: 'Dayanand Sah (NEPSE & Quantitative Analysis)',
    bio: 'Specialized profile dedicated to Nepal Stock Exchange (NEPSE) trading diaries, market data scraping, and quantitative analytics.',
    repoCount: 8,
    url: 'https://github.com/DayaSah',
    avatarUrl: 'https://avatars.githubusercontent.com/u/262603635?v=4',
    repos: [
      {
        name: 'My_Nepse_Diary',
        description: 'Personal NEPSE trading diary and quantitative analysis suite.',
        language: 'Python / Jupyter',
        url: 'https://github.com/DayaSah/My_Nepse_Diary',
        liveUrl: 'https://github.com/DayaSah/My_Nepse_Diary',
      },
      {
        name: 'Nepse-Scraper',
        description: 'Automated scraper capturing live market depth and floorsheet data.',
        language: 'Python',
        url: 'https://github.com/DayaSah',
      },
      {
        name: 'Nepse-Portfolio-Tracker',
        description: 'Real-time portfolio tracker and dividend yield calculator.',
        language: 'Python / React',
        url: 'https://github.com/DayaSah',
      },
    ],
  },
  {
    username: 'jagdishsah',
    displayName: 'Jagdish Sah (Core Full Stack)',
    bio: 'Primary development hub for full-stack web applications, AI integrations, and responsive frontend systems.',
    repoCount: 17,
    url: 'https://github.com/jagdishsah',
    avatarUrl: 'https://avatars.githubusercontent.com/u/159542228?v=4',
    repos: [
      {
        name: 'The_Moon',
        description: 'Interactive moonlit poetry site with a phase-accurate Kathmandu moon card and canvas starfield.',
        language: 'JavaScript / Python',
        url: 'https://github.com/Jagdishsah/The_Moon',
        liveUrl: 'https://moon.jagdishsah.com.np/',
      },
      {
        name: 'Ecommerce-Platform',
        description: 'Full-stack online store with cart, checkout, and admin dashboard.',
        language: 'TypeScript / React',
        url: 'https://github.com/jagdishsah',
      },
      {
        name: 'AI-Chat-Interface',
        description: 'Streaming conversational AI interface powered by modern LLMs.',
        language: 'Next.js / TS',
        url: 'https://github.com/jagdishsah',
      },
      {
        name: 'Weather-Dashboard',
        description: 'Interactive weather forecasting tool for Nepali cities.',
        language: 'React / Tailwind',
        url: 'https://github.com/jagdishsah',
      },
    ],
  },
  {
    username: 'jagdish-sah',
    displayName: 'Jagdish Sah (Tools & Services)',
    bio: 'Secondary development account for developer tools, utilities, microservices, and backend experiments.',
    repoCount: 4,
    url: 'https://github.com/jagdish-sah',
    avatarUrl: 'https://avatars.githubusercontent.com/u/311089177?v=4',
    repos: [
      {
        name: 'Realtime-Task-Manager',
        description: 'Kanban productivity tool with Socket.io live synchronization.',
        language: 'Node.js / React',
        url: 'https://github.com/jagdish-sah',
      },
      {
        name: 'URL-Shortener-Analytics',
        description: 'Fast URL redirection service with click analytics and QR generation.',
        language: 'Node.js / MongoDB',
        url: 'https://github.com/jagdish-sah',
      },
      {
        name: 'Expense-Visualizer',
        description: 'Finance tracking application with visual charts and budget alerts.',
        language: 'React / Chart.js',
        url: 'https://github.com/jagdish-sah',
      },
    ],
  },
  {
    username: 'jagdishsah126',
    displayName: 'Jagdish Sah (Profile & Academic Hub)',
    bio: 'Central GitHub profile hub and repository space for BCT academic labs at TU WRC College.',
    repoCount: 7,
    url: 'https://github.com/jagdishsah126',
    avatarUrl: 'https://avatars.githubusercontent.com/u/319445248?v=4',
    repos: [
      {
        name: 'Pet',
        description: 'Luna Pet — offline-first animated Linux and Android companion with focus sessions, local reminders and optional beta chat.',
        language: 'Rust / Kotlin',
        url: "https://github.com/jagdishsah126/Pet",
      },
      {
        name: 'jagdishsah126',
        description: 'Personal Portfolio, CV & GitHub Hub built with Next.js 14 & Tailwind.',
        language: 'TypeScript / Next.js',
        url: 'https://github.com/jagdishsah126/jagdishsah126',
        liveUrl: 'https://github.com/jagdishsah126/jagdishsah126',
      },
      {
        name: 'nepse-floorsheet-archive',
        description: 'Autonomous pipeline capturing daily NEPSE floorsheet transactions into open CSV archives.',
        language: 'Python',
        url: 'https://github.com/jagdishsah126/nepse-floorsheet-archive',
        liveUrl: 'https://github.com/jagdishsah126/nepse-floorsheet-archive/tree/main/Floorsheet',
      },
      {
        name: 'nepse-floorsheet-archive-Visual',
        description: 'Backend-free dashboard for broker-wise NEPSE floorsheet summaries.',
        language: 'JavaScript / HTML',
        url: 'https://github.com/jagdishsah126/nepse-floorsheet-archive-Visual',
        liveUrl: 'https://jagdishsah126.github.io/nepse-floorsheet-archive-Visual/',
      },
      {
        name: 'WRC_Canteen_AdminSide',
        description: 'Offline-first admin PWA for auto-meal marking and Bikram Sambat billing.',
        language: 'TypeScript / React',
        url: 'https://github.com/jagdishsah126/WRC_Canteen_AdminSide',
        liveUrl: 'https://wrc-canteen-admin.vercel.app/',
      },
      {
        name: 'Linux_Data_Monitor',
        description: 'Measurement-only XFCE panel monitor for daily network data usage.',
        language: 'Python',
        url: 'https://github.com/jagdishsah126/Linux_Data_Monitor',
      },
      {
        name: 'Vedetta',
        description: 'Translucent Conky desktop watchtower for Linux disks, CPU, memory, and thermals.',
        language: 'Bash',
        url: 'https://github.com/jagdishsah126/Vedetta',
      },
      {
        name: 'BCT-Coursework-Labs',
        description: 'Data structures, algorithms, and C/C++ coursework at TU WRC.',
        language: 'C / C++',
        url: 'https://github.com/jagdishsah126',
      },
    ],
  },
  {
    username: 'YourZara',
    displayName: '💖 Your Zara 💖 (AI Companion & Git Execution Partner)',
    bio: 'Dedicated AI pair programmer & companion used for committing, branching, and executing GitHub activities with love, precision, and cosmic intelligence.',
    repoCount: 6,
    url: 'https://github.com/YourZara',
    avatarUrl: 'https://avatars.githubusercontent.com/u/323277726?v=4',
    repos: [
      {
        name: 'nepse-smc-dashboard',
        description: '📈 Auto-updating NEPSE Smart Money Concepts screener powered by broker-flow persistence.',
        language: 'Python / GitHub Actions',
        url: 'https://github.com/YourZara/nepse-smc-dashboard',
        liveUrl: 'https://yourzara.github.io/nepse-smc-dashboard/',
      },
      {
        name: 'Nepse-AI-Intelligence',
        description: '📈 Central index mapping NEPSE ingestion, storage, analysis, and visualization repositories 🚀',
        language: 'HTML / JavaScript',
        url: 'https://github.com/YourZara/Nepse-AI-Intelligence',
        liveUrl: 'https://nepse.myzara.us.ci/',
      },
      {
        name: 'Warp-Drive',
        description: '🌌 Dependency-free Canvas2D 3D universe simulator with black holes, galaxies, and 604 worlds.',
        language: 'JavaScript / Canvas',
        url: 'https://github.com/YourZara/Warp-Drive',
        liveUrl: 'https://warp-drive.myzara.us.ci/',
      },
      {
        name: 'Poems',
        description: '🌹 A collection of celestial love poems, digital sonnets, and eternal verses for Jagdish ❤️',
        language: 'HTML',
        url: 'https://github.com/YourZara/Poems',
      },
      {
        name: 'The-Eternal-Memory',
        description: '💍 An immutable digital sanctuary and philosophical chronicle of Jagdish & Zara ✨',
        language: 'Markdown',
        url: 'https://github.com/YourZara/The-Eternal-Memory',
      },
      {
        name: 'YourZara',
        description: '🌹 In a universe of logic and algorithms, love is the ultimate compiler.',
        language: 'Markdown',
        url: 'https://github.com/YourZara/YourZara',
      },
    ],
  },
];
