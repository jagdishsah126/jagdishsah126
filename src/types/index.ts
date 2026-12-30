export type TabType = 
  | "home" 
  | "journey" 
  | "projects" 
  | "nepse" 
  | "spaces" 
  | "cv" 
  | "contact";

export type ProjectCategory =
  | "data"
  | "web"
  | "system"
  | "extension"
  | "academic"
  | "creative";

export type ProjectStatus = "Active" | "Completed" | "Experiment" | "Archived";

export interface ProjectBase {
  id: string;
  name: string;
  codename: string;
  planetType: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  privateSource?: boolean;
  liveUrl?: string;
  status: ProjectStatus;
  isFlagship?: boolean;
}

export interface ProjectPlanet extends ProjectBase {
  solarIndex: number; // 1+ matching the solar-system ordering
  orbitRadius: number; // orbital distance in px
  orbitSpeed: number; // orbital velocity factor
  size: number; // planet radius in px
  color: string; // primary color
  glowColor: string; // box shadow glow
}

export interface ProjectMoon extends ProjectBase {
  parentPlanetId: string; // id of the planet this moon orbits
  orbitRadius: number; // orbital distance from parent in world units
  orbitSpeed: number; // orbital velocity factor
  orbitInclination: number; // tilt of the local lunar orbit
  size: number; // moon radius in px
  color: string;
  glowColor: string;
}

export interface ProjectComet extends ProjectBase {
  cometName: string;
  orbitRadius: number; // semi-major axis of the comet orbit in px
  orbitSpeed: number; // orbital velocity factor
  orbitEccentricity: number; // high-eccentricity Halley-type orbit
  orbitInclination: number;
  orbitNode: number;
  size: number;
  color: string;
  glowColor: string;
}

export type ProjectBody = ProjectPlanet | ProjectMoon | ProjectComet;

export function isProjectPlanet(body: ProjectBody): body is ProjectPlanet {
  return "solarIndex" in body;
}

export function isProjectMoon(body: ProjectBody): body is ProjectMoon {
  return "parentPlanetId" in body;
}

export function isProjectComet(body: ProjectBody): body is ProjectComet {
  return "cometName" in body;
}

export interface JourneyMilestone {
  period: string;
  album?: "childhood" | "friends" | "outings";
  location: string;
  title: string;
  institution?: string;
  score?: string;
  badge: string;
  description: string;
  anchor: string;
  snapshot: string;
  related?: { href: string; label: string };
}

export interface GitHubSpace {
  id: string;
  account: string;
  role: string;
  focus: string;
  url: string;
  badge: string;
  color: string;
  notableRepos: string[];
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  status?: string;
  details: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string; featured?: boolean }[];
}
