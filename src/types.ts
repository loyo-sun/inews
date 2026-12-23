import type { CollectionEntry } from "astro:content";

export type SiteSettings = {};

export type ContentEntry = CollectionEntry<"blog">;
export type AllContentEntry = ContentEntry;
export type ContentCollections = "blog";

export interface PostMeta {
  plainText: string;
  readingTimeText: string;
}

export type WithMeta<T> = T & { meta: PostMeta };

export type ImageLoading = "eager" | "lazy" | null;
