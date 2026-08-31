/**
 * Content Collections Configuration
 *
 * Defines all content collections for the site with their schemas and validation rules.
 * Uses Astro's Content Collections API with Zod for type-safe content management.
 *
 * @module content.config
 */

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Projects Collection Schema
 *
 * Each project is a case study with structured narrative fields:
 * - Overview, Problem, Constraints, Approach, Key Decisions, Tech Stack, Impact, Learnings
 * - Gallery images, specifications, and related projects
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    year: z.number().int().min(2000).max(2100),
    duration: z.string().optional(),
    teamSize: z.number().int().positive().optional(),
    status: z.enum(['completed', 'ongoing', 'archived']),
    heroImage: z.string().url().or(z.string().startsWith('/')).optional(),
    techStack: z.array(z.string()).default([]),
    specs: z.record(z.string(), z.string()).optional(),
    overview: z.string(),
    problem: z.string(),
    constraints: z.array(z.string()).optional().default([]),
    approach: z.string(),
    keyDecisions: z.array(z.object({
      decision: z.string(),
      reasoning: z.string(),
      alternatives: z.array(z.string()).optional(),
    })).optional().default([]),
    keyFeatures: z.array(z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
      image: z.string().url().or(z.string().startsWith('/')).optional(),
    })).optional().default([]),
    impact: z.object({
      metrics: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })).optional().default([]),
      qualitative: z.string(),
    }),
    learnings: z.array(z.string()).optional().default([]),
    gallery: z.array(z.string().url().or(z.string().startsWith('/'))).optional().default([]),
    videos: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      thumbnail: z.string().url().or(z.string().startsWith('/')).optional(),
      description: z.string().optional(),
    })).optional().default([]),
    comparison: z.string().optional(),
    relatedProjects: z.array(z.string()).optional().default([]),
    featured: z.boolean().default(false),
    order: z.number().int().optional(),
    outcomeSummary: z.string().optional(),
  }),
});

/**
 * Experience Collection Schema
 *
 * Timeline entries for the About page experience section.
 */
const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/experience' }),
  schema: z.object({
    experience: z.array(z.object({
      id: z.string(),
      period: z.string(),
      role: z.string(),
      company: z.string(),
      location: z.string(),
      description: z.string(),
      highlights: z.array(z.string()).optional(),
      skills: z.array(z.string()).optional(),
    })),
    education: z.array(z.object({
      degree: z.string(),
      institution: z.string(),
      year: z.string(),
      honors: z.string().optional(),
    })).optional().default([]),
    skills: z.object({
      design: z.array(z.string()).default([]),
      engineering: z.array(z.string()).default([]),
      emerging: z.array(z.string()).default([]),
      process: z.array(z.string()).default([]),
    }).optional().default({ design: [], engineering: [], emerging: [], process: [] }),
  }),
});

export const collections = { projects, experience };