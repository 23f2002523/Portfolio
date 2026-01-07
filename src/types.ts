export interface Project {
    id: number;
    title: string;
    description: string;
    tech: string[];
    link: string;
}

export interface Skill {
    name: string;
    category: string;
    level: number;
}

export interface Experience {
    id: number;
    role: string;
    company: string;
    duration: string;
    description: string;
}

export interface Achievement {
    id: number;
    title: string;
    description: string;
    date: string;
    icon?: string;
}

export interface Personal {
    name: string;
    role: string;
    institute: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    leetcode?: string;
    hackerrank?: string;
    codolio?: string;
    instagram?: string;
    about: string;
    heroTagline: string;
}

export interface PortfolioData {
    personal: Personal;
    skills: Skill[];
    projects: Project[];
    experience: Experience[];
    achievements: Achievement[];
}
