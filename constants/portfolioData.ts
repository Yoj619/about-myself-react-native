import { HeaderData, Project, Skill } from '@/types/portfolio';

export const HEADER_DATA: HeaderData = {
  name: 'Yeoj Cedrick D. Valdez',
  tagline: 'Software Developer · BatStateU Student',
};

export const BIO =
  'I am a passionate Information Technology student at Batangas State University with a strong interest in mobile and web development. I enjoy building clean, user-friendly applications and am always eager to learn new technologies and solve challenging problems.';

export const SKILLS: Skill[] = [
  { id: '1', label: 'React Native', category: 'mobile' },
  { id: '2', label: 'TypeScript', category: 'frontend' },
  { id: '3', label: 'JavaScript', category: 'frontend' },
  { id: '4', label: 'React', category: 'frontend' },
  { id: '5', label: 'Node.js', category: 'backend' },
  { id: '6', label: 'Python', category: 'backend' },
  { id: '7', label: 'Git', category: 'tools' },
  { id: '8', label: 'Expo', category: 'mobile' },
  { id: '9', label: 'SQL', category: 'backend' },
  { id: '10', label: 'Figma', category: 'tools' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AbleCare',
    description:
      'A secure AI-enabled web-based healthcare, therapy, and emergency support system for PWDs and elderly.',
    technologies: ['React Native', 'Expo', 'Firebase'],
    year: '2025',
  },
  {
    id: '2',
    title: 'Eggonomics',
    description:
      'Eggonomics is a system for tracking egg production, inventory, and sales to improve efficiency and decision-making.',
    technologies: ['React', 'TypeScript', 'Chart.js'],
    year: '2024',
  },
  {
    id: '3',
    title: 'Inventory Management System',
    description:
      'A full-stack CRUD application for managing lab equipment inventory with role-based access.',
    technologies: ['Node.js', 'Express', 'MySQL'],
    year: '2024',
  },
];
