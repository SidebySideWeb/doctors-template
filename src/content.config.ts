import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleCategory = z.enum([
  'paragontes-kindynou',
  'symptomata',
  'pathiseis',
  'therapeies',
]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: articleCategory,
    excerpt: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    readingMinutes: z.number().int().positive(),
    relatedService: z.string().optional(),
    sources: z.array(z.string()).optional(),
    redFlags: z.array(z.string()).optional(),
    summary: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    heroImage: z
      .enum([
        'exam-room',
        'exam-table',
        'monitor-printout',
        'multiparameter-monitor',
        'philips-monitor',
      ])
      .optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    shortDescription: z.string(),
    duration: z.string(),
    preparation: z.string(),
    resultTiming: z.string(),
    eopyyCovered: z.boolean(),
    order: z.number().int(),
    icon: z.string(),
    shows: z.array(z.string()).optional(),
    whenRecommended: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, services };
