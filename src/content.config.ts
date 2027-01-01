import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    platform: z.string().default('CTF'),
    category: z.string().default('Forensics'),
    date: z.coerce.date(),
    readTime: z.string().default('5 min'),
    summary: z.string(),
    tags: z.array(z.string()).default(['Forensics']),
    sourceUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups };
