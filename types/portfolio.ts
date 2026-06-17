export type SkillCategory = 'frontend' | 'backend' | 'mobile' | 'tools';

export interface Skill {
  id: string;
  label: string;
  category: SkillCategory;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  year: string;
}

export interface HeaderData {
  name: string;
  tagline: string;
}
