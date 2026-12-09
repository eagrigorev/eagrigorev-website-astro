import type { DatedEntry } from "@utils/types";

export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const generateSlug = (term: string): string => {
  return term
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

export const sortPostsDesc = <T extends DatedEntry>(posts: readonly T[]): T[] =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

// export const sortPostsDesc = (posts: Post[]): Post[] => {
//   return posts.sort((prev: Post, next: Post) =>
//     new Date(prev.data.date).getTime() < new Date(next.data.date).getTime()
//       ? 1
//       : -1,
//   );
// };
