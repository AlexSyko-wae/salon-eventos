export type PortfolioView = "start" | "loading" | "map" | "about" | "skills" | "project" | "contact";

export type SkillLevel = "Basic" | "Learning" | "Intermediate" | "Practical Experience";

export interface ProfileData {
  name: string;
  role: string;
  specialty: string;
  location: string;
  level: string;
  summary: string;
  goals: string[];
  coreTechnologies: string[];
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface MapMarker {
  id: Exclude<PortfolioView, "start" | "loading" | "map">;
  title: string;
  district: string;
  description: string;
  position: {
    x: number;
    y: number;
  };
}

export interface ProjectData {
  name: string;
  label: string;
  type: string;
  summary: string;
  objective: string;
  problem: string;
  technologies: string[];
  features: string[];
  process: string[];
  challenges: string[];
  solutions: string[];
  learnings: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href?: string;
  pending?: boolean;
}
