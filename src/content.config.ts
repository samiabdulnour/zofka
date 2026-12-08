import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One project = one folder in src/content/projects/ holding an index.md and its images.
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().int(),
      // Shown under the cover, e.g. "Typography" or "Graphic design".
      category: z.string(),
      client: z.string().optional(),
      // What the work consisted of, e.g. "Typeface, specimen".
      scope: z.string().optional(),
      // One sentence, used by search engines and link previews.
      summary: z.string(),
      // Position on the home page. Lower numbers come first.
      order: z.number().default(100),
      cover: image(),
      coverAlt: z.string(),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            // "half" images sit two to a row, "full" images take the whole row.
            size: z.enum(['full', 'half']).default('full'),
          }),
        )
        .default([]),
      // Drafts are left out of the built site.
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
