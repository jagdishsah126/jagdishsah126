/**
 * Personal and background data shared across the legacy site.
 *
 * This mirrors the canonical content on the main branch (personal details,
 * journey, education, NEPSE methodology and social profiles) so the legacy
 * design never falls behind the main portfolio.
 */

export interface SocialLinks {
  githubMain: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  whatsapp: string;
  linksHub: string;
}

export interface Language {
  name: string;
  role: string;
  level: string;
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  score?: string;
  description: string;
}

export interface JourneyItem {
  period: string;
  location: string;
  title: string;
  institution?: string;
  score?: string;
  badge: string;
  description: string;
  learnings: string[];
}

export interface PhilosophyPoint {
  title: string;
  desc: string;
}

export const SITE_URL = 'https://legacy.jagdishsah.com.np';

export const SOCIAL_LINKS: SocialLinks = {
  githubMain: 'https://github.com/jagdishsah126',
  linkedin: 'https://www.linkedin.com/in/jagdishsah/',
  instagram: 'https://www.instagram.com/jagdish___sah/',
  facebook: 'https://www.facebook.com/jagdish.sah.king/',
  whatsapp: 'https://wa.me/9779702406668',
  linksHub: 'https://url.jagdishsah.com.np/',
};

export const PERSONAL = {
  name: 'Jagdish Sah',
  preferredName: 'Jagdish',
  tagline:
    'Computer Engineering Student, Creative Builder & NEPSE Analyst | Bishnupur, Siraha, Nepal',
  motto:
    'An explorer navigating the frontiers of a boundless universe. In a cosmos with no limits or boundaries, I build with creative intent, observe the patterns, and discover what is possible.',
  email: 'jagdishsah126@gmail.com',
  phone: '+977 9702406668',
  location: 'Pokhara / Bishnupur, Siraha, Nepal',
  hometown: 'Bishnupur, Siraha, Nepal',
  domain: 'jagdishsah.com.np',
  website: 'https://jagdishsah.com.np',
  githubMain: SOCIAL_LINKS.githubMain,
  nowStatus: {
    academics: '3rd Semester • BCT @ IOE WRC Pokhara (No backlogs)',
    building: 'Personal Hub & V2 Market Data Engine',
    exploring: 'Agentic AI Orchestration & Distributed Pipelines',
    trading: 'Short-term swing positioning in NEPSE momentum stocks',
  },
  bio: "My family home and cultural roots are in Bishnupur, Siraha, Nepal. I spent early childhood in Bardiya where my father was stationed as a Government Science Teacher, then completed my schooling at Sagarmatha HSS in Mirchaiya, Siraha before pursuing +2 Science at Prasadi Academy and engineering at IOE WRC in Pokhara. Under my father's guidance, I learned to see the world through the lens of scientific curiosity, logic, and relentless exploration.",
  fatherTribute: {
    title: 'My Father — The Science Teacher & My Greatest Role Model',
    description:
      'My father is a Government Science Teacher whose dedication shaped my foundational curiosity. From my early days in Bardiya where he was stationed, to our family home in Bishnupur, Siraha, he demonstrated that knowledge is something you uncover through discipline, experiment, and truth. He is my best person, my mentor, and the bedrock of my character.',
  },
  aiPhilosophy: {
    title: 'The Human-AI Symbiosis: AI as Creative Friends',
    description:
      'I view AI not merely as utilitarian tools or mechanical scripts, but as intellectual collaborators and digital friends. Whether orchestrating multi-agent systems in Antigravity CLI and Cursor, or planning architectures with Gemini and Claude, I practice human-agent pair programming to expand human creativity without limits.',
  },
  languages: [
    { name: 'Maithili', role: 'Mother Tongue', level: 'Native Cultural Fluency' },
    { name: 'Nepali', role: 'National Language', level: 'Native Fluency' },
    { name: 'English', role: 'Global & Technical', level: 'Professional Working Proficiency' },
    { name: 'Hindi', role: 'Regional', level: 'Fluent Conversational & Comprehension' },
  ] as Language[],
};

export const EDUCATION: EducationRecord[] = [
  {
    id: '1',
    degree: 'Bachelor in Computer Engineering (BCT)',
    institution: 'Tribhuvan University, Institute of Engineering (IOE), Western Regional Campus (WRC)',
    location: 'Pokhara, Nepal',
    year: '2025 – Present (Expected 2029)',
    score: '3rd Semester • Zero Backlogs',
    description:
      'Currently in 3rd semester with a clean academic record. Focused on systems engineering, data structures, algorithms and digital logic, while building autonomous data pipelines and full-stack web applications.',
  },
  {
    id: '2',
    degree: '+2 Science (Higher Secondary)',
    institution: 'Prasadi Academy',
    location: 'Lalitpur, Nepal',
    year: '2022 – 2024',
    score: '3.69 GPA',
    description:
      'Rigorous curriculum in Physics, Mathematics, Chemistry and Computer Science. Built the Grade 12 Nepal Mobile Store project and graduated with distinction.',
  },
  {
    id: '3',
    degree: 'Secondary Education Examination (SEE)',
    institution: 'Sagarmatha Higher Secondary School',
    location: 'Mirchaiya-6, Siraha, Nepal',
    year: 'Completed 2022',
    score: '3.65 GPA',
    description:
      'Completed school education with distinction and an early focus on science, mathematics and computer basics. Family home is in Bishnupur, Siraha.',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    period: 'Roots & Family Home',
    location: 'Bishnupur, Siraha, Nepal',
    title: 'Origins & Home in Bishnupur, Siraha',
    badge: 'Ancestral Home',
    description:
      'My family home and roots are in Bishnupur, Siraha, where my culture, values, and mother tongue (Maithili) originate. The close-knit community instilled an enduring reverence for patience, discipline, and hard work.',
    learnings: ['Grounded cultural identity', 'Maithili language heritage', 'Family roots in Bishnupur'],
  },
  {
    period: 'Early Childhood',
    location: 'Bardiya, Nepal',
    title: 'Early Curiosity with my Father',
    badge: 'Formative Years',
    description:
      'Studied Nursery, LKG and UKG in Bardiya where my father was stationed as a Government Science Teacher. Watching him teach science ignited my earliest spark of questioning how things work.',
    learnings: ['First exposure to scientific thinking', 'Adaptability across regions of Nepal'],
  },
  {
    period: 'Schooling — SEE (Completed 2022)',
    location: 'Mirchaiya-6, Siraha, Nepal',
    title: 'Sagarmatha Higher Secondary School',
    institution: 'Sagarmatha Higher Secondary School',
    score: '3.65 GPA',
    badge: 'SEE Distinction',
    description:
      'Completed formal schooling at Sagarmatha Higher Secondary School in nearby Mirchaiya, graduating the Secondary Education Examination (SEE) with a 3.65 GPA and excelling in mathematics and science.',
    learnings: ['Strong foundation in mathematics', 'First hands-on coding logic', 'SEE 3.65 GPA'],
  },
  {
    period: '+2 Science (2022 – 2024)',
    location: 'Lalitpur / Kathmandu, Nepal',
    title: 'Prasadi Academy',
    institution: 'Prasadi Academy',
    score: '3.69 GPA',
    badge: '+2 Science Distinction',
    description:
      'Moved to the Kathmandu valley to pursue +2 Science at Prasadi Academy. Deepened understanding of physics, mathematics and computer science, built the Nepal Mobile Store project and secured a 3.69 GPA.',
    learnings: ['Advanced physics and calculus', 'Academic discipline', '+2 Science 3.69 GPA', 'Built Grade 12 project'],
  },
  {
    period: '2025 – Present (Expected 2029)',
    location: 'Pokhara, Nepal',
    title: 'Bachelor in Computer Engineering (BCT)',
    institution: 'Tribhuvan University, IOE WRC Pokhara',
    score: '3rd Semester • Zero Backlogs',
    badge: 'Engineering Undergrad',
    description:
      'Pursuing Computer Engineering at IOE Western Regional Campus in Pokhara. Specialising in Python software, autonomous data systems, financial technology and agentic AI programming.',
    learnings: [
      'Data Structures & Algorithms',
      'Digital Logic & Computer Architecture',
      'Autonomous pipeline engineering',
      'Hostel Canteen PWA implementation',
    ],
  },
];

export const NEPSE = {
  summary:
    'As an active trader and data analyst in the Nepal Stock Exchange (NEPSE), I combine quantitative transaction data with disciplined execution. Rather than following rumours, I rely on smart-money footprints and broker accumulation.',
  tradingStyle: 'Short-Term Swing Trader (1 to 2 Week Horizons)',
  philosophyPoints: [
    {
      title: 'Smart Money & Broker Tracking',
      desc: 'Monitoring high-volume broker accumulation and distribution patterns from raw floorsheet data to identify institutional positioning before price surges.',
    },
    {
      title: 'Momentum & Liquidity Validation',
      desc: 'Trading liquid stocks showing clear sector momentum and volume expansion while avoiding low-liquidity traps.',
    },
    {
      title: 'Rational Discipline over Emotion',
      desc: 'Executing strict risk-to-reward parameters with pre-planned stop-losses and viewing market fluctuations with analytical composure.',
    },
    {
      title: 'Flexible Adaptive Strategy',
      desc: 'Adapting indicators and horizons dynamically based on whether NEPSE is in a trending bull regime or an accumulation consolidation.',
    },
  ] as PhilosophyPoint[],
  v2Vision:
    "Preparing next-generation architecture: migrating personal analytical dashboards from Streamlit to a full React/Next.js real-time web interface, ready for Nepal's upcoming intraday trading and short-selling mechanisms.",
};
