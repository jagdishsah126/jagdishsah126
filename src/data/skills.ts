export type SkillCategoryName =
  | 'Programming Languages'
  | 'Web & Full-Stack'
  | 'Data Engineering'
  | 'Databases & Cloud'
  | 'AI & Workflow';

export interface Skill {
  name: string;
  icon: string;
  usedIn: string[];
}

export interface SkillCategory {
  title: SkillCategoryName;
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      {
        name: 'Python',
        icon: 'FileTerminal',
        usedIn: [
          'nepse-floorsheet-archive',
          'nepse-smc-dashboard',
          'Linux_Data_Monitor',
          'MD_File_Reader',
          'Floorsheet_cockroachlabs',
          'Fast_API',
          'Nepse_Data',
          'My_Nepse_Diary',
          'Google_Colab',
        ],
      },
      {
        name: 'TypeScript',
        icon: 'FileCode',
        usedIn: [
          'jagdishsah126',
          'Nepse-Diary-WebApp',
          'WRC Canteen Admin',
          'Floorshet_Visual_By_retotal',
          'HackNight_2026_By_Ices',
        ],
      },
      {
        name: 'JavaScript (ES6+)',
        icon: 'FileJson',
        usedIn: [
          'Canteen',
          'Insta_Analyzer_V1',
          'The_Moon',
          'nepse-floorsheet-archive-Visual',
          'Warp-Drive',
          'Happy-Krishna-Janmashtami',
          'merge-conflict-with-love',
          'HomePage',
        ],
      },
      { name: 'C++', icon: 'Code', usedIn: ['Nepal_Mobile_store', 'Redesigned_Nepal_Mobile_store'] },
      { name: 'C', icon: 'Code', usedIn: ['Nepal_Mobile_store', 'OOP coursework'] },
      { name: 'SQL', icon: 'Table', usedIn: ['Nepse-Diary-WebApp', 'Floorsheet_cockroachlabs'] },
    ],
  },
  {
    title: 'Web & Full-Stack',
    skills: [
      { name: 'React / Next.js', icon: 'Globe', usedIn: ['jagdishsah126', 'Nepse-Diary-WebApp'] },
      { name: 'Node.js & Express', icon: 'Server', usedIn: ['jagdishsah126', 'Nepse-Diary-WebApp'] },
      { name: 'Tailwind CSS', icon: 'Wind', usedIn: ['jagdishsah126', 'Nepse-Diary-WebApp'] },
      { name: 'Progressive Web Apps (PWA)', icon: 'Smartphone', usedIn: ['Canteen', 'WRC Canteen Admin'] },
      { name: 'FastAPI / Flask', icon: 'Feather', usedIn: ['Fast_API', 'My_Nepse_Diary'] },
      {
        name: 'HTML5 / CSS3 / Web Audio API',
        icon: 'Monitor',
        usedIn: ['Nepal_Mobile_store', 'merge-conflict-with-love', 'Happy-Krishna-Janmashtami'],
      },
    ],
  },
  {
    title: 'Data Engineering',
    skills: [
      {
        name: 'Pandas & NumPy',
        icon: 'Table',
        usedIn: ['nepse-floorsheet-archive', 'nepse-smc-dashboard', 'Nepse_Data', 'My_Nepse_Diary', 'Google_Colab'],
      },
      {
        name: 'Web Scraping & Extraction',
        icon: 'Globe',
        usedIn: ['nepse-floorsheet-archive', 'Floorsheet_cockroachlabs'],
      },
      {
        name: 'Autonomous Pipelines',
        icon: 'Workflow',
        usedIn: ['nepse-floorsheet-archive', 'nepse-smc-dashboard', 'Nepse-AI-Intelligence'],
      },
      {
        name: 'NEPSE Floorsheet Analysis',
        icon: 'LineChart',
        usedIn: [
          'nepse-floorsheet-archive',
          'nepse-floorsheet-archive-Visual',
          'nepse-smc-dashboard',
          'My_Nepse_Diary',
        ],
      },
      {
        name: 'BeautifulSoup / Selenium',
        icon: 'Layers',
        usedIn: ['nepse-floorsheet-archive', 'Floorsheet_cockroachlabs'],
      },
    ],
  },
  {
    title: 'Databases & Cloud',
    skills: [
      { name: 'PostgreSQL', icon: 'Database', usedIn: ['Nepse-Diary-WebApp'] },
      { name: 'CockroachDB', icon: 'Database', usedIn: ['Floorsheet_cockroachlabs'] },
      { name: 'Supabase & Neon DB', icon: 'Database', usedIn: ['My_Nepse_Diary', 'Neon_Backend'] },
      { name: 'MongoDB', icon: 'Database', usedIn: [] },
      { name: 'SQLite', icon: 'Database', usedIn: ['My_Nepse_Diary', 'Linux_Data_Monitor'] },
      { name: 'IndexedDB / LocalStorage', icon: 'Database', usedIn: ['Canteen'] },
    ],
  },
  {
    title: 'AI & Workflow',
    skills: [
      {
        name: 'Agentic AI Pair-Programming',
        icon: 'Bot',
        usedIn: ['jagdishsah126', 'Nepse-AI-Intelligence'],
      },
      { name: 'Antigravity CLI / Cursor CLI', icon: 'Terminal', usedIn: ['All repositories'] },
      { name: 'LLM System Architecture', icon: 'BrainCircuit', usedIn: ['Nepse-AI-Intelligence'] },
      { name: 'Git & GitHub Automation', icon: 'GitBranch', usedIn: ['All repositories'] },
      { name: 'Linux OS Integration', icon: 'Cpu', usedIn: ['MD_File_Reader', 'Linux_Data_Monitor', 'Vedetta'] },
      {
        name: 'Vercel Deployment',
        icon: 'Cloud',
        usedIn: ['jagdishsah126', 'Canteen', 'WRC Canteen Admin', 'merge-conflict-with-love'],
      },
    ],
  },
];
