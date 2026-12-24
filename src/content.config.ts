import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const text = z.object({ ar: z.string(), en: z.string() });

// One JSON file per project. `layout` decides how the work is shown:
// screens (3 per row), phones, posts (4 per row) or one large view of a live site.
const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      layout: z.enum(['screens', 'phones', 'posts', 'site']),
      title: text,
      cardLine: text,
      cardImage: image(),
      heading: text,
      stage: z.string(), // ground behind the screens
      tint: z.tuple([z.string(), z.string(), z.string()]), // next-project row: dark, main, light
      facts: z.array(z.object({ label: text, value: text, url: z.url().optional() })),
      shots: z.array(z.object({ image: image(), title: text, text })).default([]),
      site: z.object({ url: z.url(), image: image() }).optional(),
      message: text,
    }),
});

export const collections = { projects };
