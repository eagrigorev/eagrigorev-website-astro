import { getCollection } from "astro:content";
import { sortPostsDesc } from "./common";

const allPosts = [
  ...(await getCollection("notes", ({ data }) => !data.isDraft)),
  // ...(await getCollection("other-collection")),
];

export const allPostsSorted = sortPostsDesc(allPosts);
