import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    heading: z.string().optional(),
    cardLine: z.string(),
    group: z.enum(['neuroscience', 'ai']),
    order: z.number(),
    repo: z.string().url(),
    linkLabel: z.string().default('View the code'),
    image: z.string(),
    rowImage: z.string().optional(),
    imageAlt: z.string(),
    demo: z.enum(['sleep', 'neuron', 'knowledge']).optional(),
  }),
});

export const collections = { projects };
