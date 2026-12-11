import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    year: z.string(),
    role: z.string().default('UI / Interaction Designer'),
    client: z.string().optional(),
    tags: z.array(z.string()),
    cover: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = { works };
