import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  // Files starting with _ (like _template.md) are ignored.
  loader: glob({ pattern: '[^_]*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    services: z.string(),
    summary: z.string(),
    order: z.number(),
    bg: z.string(),
    fit: z.enum(['cover', 'contain']).default('cover'),
    ratio: z.string().default('1/1'),
    images: z.array(z.string()).min(1),
    year: z.string().optional(),
    client: z.string().optional(),
    deliverables: z.array(z.string()).optional(),
    tools: z.array(z.string()).optional(),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { work };
