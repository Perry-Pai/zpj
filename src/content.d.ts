// Type declarations for Astro content collections
// This file explicitly defines the types for content collections
// to work around Astro's type inference limitations

import 'astro';

interface ProjectData {
  title: string;
  role: string;
  year: number;
  duration?: string;
  teamSize?: number;
  status: 'completed' | 'ongoing' | 'archived';
  heroImage?: string;
  techStack: string[];
  specs?: Record<string, string>;
  overview: string;
  problem: string;
  constraints: string[];
  approach: string;
  keyDecisions: Array<{
    decision: string;
    reasoning: string;
    alternatives?: string[];
  }>;
  impact: {
    metrics: Array<{
      label: string;
      value: string;
    }>;
    qualitative: string;
  };
  learnings: string[];
  gallery: string[];
  relatedProjects: string[];
  featured: boolean;
  order?: number;
  outcomeSummary?: string;
}

interface ExperienceData {
  experience: Array<{
    id: string;
    period: string;
    role: string;
    company: string;
    location: string;
    description: string;
    highlights?: string[];
    skills?: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    honors?: string;
  }>;
  skills: {
    design: string[];
    engineering: string[];
    emerging: string[];
    process: string[];
  };
}

declare module 'astro:content' {
  interface DataEntryMap {
    'projects': {
      data: ProjectData;
      body: string;
      collection: 'projects';
      rendered: {
        html: string;
        metadata: Record<string, unknown>;
      };
    };
    'experience': {
      data: ExperienceData;
      body: string;
      collection: 'experience';
      rendered: {
        html: string;
        metadata: Record<string, unknown>;
      };
    };
  }
}

export {};