import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const postSchema = z.object({
  title: z.string().optional(),
  slug: z.string(),
  date: z.date(),
  tags: z.array(z.string()).default([]),
  isDraft: z.boolean().default(false),
});

const notesCollection = defineCollection({
  loader: glob({ pattern: "**/index.{md,mdx}", base: "./src/content/notes" }),
  schema: postSchema.extend({
    type: z.literal("note"),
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
