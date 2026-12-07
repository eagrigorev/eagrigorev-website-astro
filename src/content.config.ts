import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notesCollection = defineCollection({
  loader: glob({ pattern: "**/index.{md,mdx}", base: "./src/content/notes" }),
  schema: () =>
    z.object({
      title: z.string().optional(),
      slug: z.string(),
      date: z.date(),
      type: z.literal("note"),
      tags: z.array(z.string()).default([]),
      isDraft: z.boolean().default(false),
    }),
});

// const pages = defineCollection({
//   loader: glob({ pattern: "**/index.{md,mdx}", base: "./src/content/pages" }),
//   schema: () =>
//     z.object({
//       title: z.string(),
//       slug: z.string(),
//       date: z.date(),
//       isDraft: z.boolean().default(false),
//     }),
// });

export const collections = {
  notes: notesCollection,
  // pages,
};
