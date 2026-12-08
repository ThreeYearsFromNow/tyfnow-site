import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies: one Markdown file each in src/content/work. Every case study
// carries real text (client, brief, what we did, result), not images alone.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    group: z.enum(['tyfnow', 'before']),
    order: z.number(),
    seoTitle: z.string(),
    description: z.string().min(50).max(170),
    brief: z.string(),
    whatWeDid: z.string(),
    result: z.string().optional(),
    images: z.array(z.object({ src: z.string(), alt: z.string().min(5), caption: z.string().optional() })).default([]),
    videos: z.array(z.object({ provider: z.enum(['self', 'vimeo', 'youtube']), id: z.string(), title: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(50).max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    image: z.object({ src: z.string(), alt: z.string().min(5) }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, blog };
