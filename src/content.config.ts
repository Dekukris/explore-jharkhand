import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    duration: z.string(),
    region: z.string(),
    bestSeason: z.string(),
    estimatedBudget: z.string(),
    difficulty: z.string(),
    heroImage: z.string(),
    heroAlt: z.string(),
    photoCredit: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(10),
    highlights: z.array(z.string()),
    stops: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { guides };
