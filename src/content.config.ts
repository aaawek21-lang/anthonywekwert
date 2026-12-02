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
      // How the work shows on the page: grid (rows, the default) or stack (the Scroll Stack, one card each).
      layout: z.enum(['grid', 'stack']).default('grid'),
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
      // The work: images and videos, shown in a grid at their own shapes (never cropped).
      // Each entry is either `image: ./file.jpg` or `video: ./file.mp4`.
      images: z
        .array(
          z
            .object({
              image: image().optional(),
              video: z.string().optional(),
              // Videos only: a still shown before it plays, and its width ÷ height (1.78 for 16:9).
              poster: image().optional(),
              ratio: z.number().default(16 / 9),
              // Videos only: true for short clips that play silently on a loop; false shows play controls.
              loop: z.boolean().default(false),
              // true gives the entry a row to itself, full width.
              wide: z.boolean().default(false),
              alt: z.string().default(''),
              title: z.string().default(''),
              caption: z.string().default(''),
            })
            .refine((x) => !!x.image !== !!x.video, { message: 'Each entry needs either image: or video: (not both).' }),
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
            // true gives a wide piece (a map, a spread) the full width so its detail stays readable.
            wide: z.boolean().default(false),
          }),
        )
        .default([]),
    }),
});

export const collections = { projects, studies };
