// Where the work lives. See ADDING-WORK.md for the plain-language version.
//
// projects/<folder>/index.md  One full project: a card in the sideways scroll and its own page.
// studies/<folder>/index.md   One group of smaller work (Posters, Graphics, Photography):
//                             a big name in the Studies list and a page with every piece.
//
// Images sit in the same folder as the index.md and are written as ./file.jpg.
// Folders starting with _ (the templates) are skipped.
// A typo in a field name or an image path stops the build with a message saying where.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];

const projects = defineCollection({
  loader: glob({ pattern: ['*/index.md', '!_*/**'], base: './src/content/projects', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One line under the title, e.g. "Spec beach brand concept".
      line: z.string(),
      // A sentence or two for the card and the top of the page.
      summary: z.string(),
      // Position in the sideways scroll: 1 comes first.
      order: z.number(),
      // true keeps it off the site while you work on it.
      hide: z.boolean().default(false),
      role: z.string().default(''),
      madeAt: z.string().default(''),
      tools: z.string().default(''),
      year: z.string().default(''),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      overview: z.object({ headline: z.string(), body: z.string() }).optional(),
      brief: z.object({ headline: z.string(), body: z.string() }).optional(),
      approach: z
        .object({
          headline: z.string(),
          steps: z.array(z.object({ title: z.string(), body: z.string() })),
        })
        .optional(),
      images: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            title: z.string().default(''),
            caption: z.string().default(''),
          }),
        )
        .default([]),
    }),
});

const studies = defineCollection({
  loader: glob({ pattern: ['*/index.md', '!_*/**'], base: './src/content/studies', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      hide: z.boolean().default(false),
      // A line under the group name on its page.
      blurb: z.string().default(''),
      items: z
        .array(
          z.object({
            image: image(),
            title: z.string(),
            // Small text under the piece, e.g. "Poster, 2025".
            note: z.string().default(''),
            alt: z.string().default(''),
          }),
        )
        .default([]),
    }),
});

export const collections = { projects, studies };
