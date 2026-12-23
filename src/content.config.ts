import { topics, type Topic } from "./topics";
import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const featuredSchema = z
  .enum(["none", "1", "2", "3"])
  .optional()
  .transform((val) => {
    if (!val || val === "none") return undefined;
    return parseInt(val, 10);
  });

const imageSchema = z.object({
  src: z.string().url(),
  alt: z.string().optional(),
});

const ogImageOptionalSchema = z
  .union([imageSchema, z.object({}).strict()])
  .optional()
  .nullable()
  .transform((v) => (v && "src" in v ? v : undefined));

const licenses = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/licenses" }),
  schema: z.object({
    name: z.string().min(1, { message: "License Name cannot be empty." }),
    description: z.string().optional(),
    url: z.string().url(),
    type: z.enum(["post", "project"]),
  }),
});

const baseSchema = z.object({
  draft: z.boolean().default(false),
  featured: featuredSchema,
  title: z.string().min(1, { message: "Title cannot be empty." }),
  description: z.string().min(1, { message: "Description cannot be empty." }),
  authors: z.array(z.string()).default([]),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  license: reference("licenses"),
  series: z.string().optional(),
  tags: z.array(z.string()).default([]),
  image: imageSchema,
  ogImage: ogImageOptionalSchema,
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: baseSchema.extend({
    sources:z.array(z.object({title:z.string().trim().min(2),url:z.string().url().startsWith("https://")})).default([]),
    topic:z.enum(Object.keys(topics) as [Topic,...Topic[]]),
    authorId:z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    concept:z.string().trim().min(2),
    level:z.enum(["入门","进阶","挑战"]),
    questions:z.array(z.string().trim().min(6)).length(3).refine(q=>new Set(q).size===3),
    review:z.object({
      scores:z.array(z.number().int().min(0).max(4)).length(5),
      recommend:z.boolean(),
      reason:z.string().trim().min(8)
    }).optional()
  }).superRefine((d,ctx)=>{
    if(d.authorId==="daniel-adrian") return;
    if(!d.review || new Set(d.sources.map(x=>x.url)).size<2 || d.authors.length!==1 || d.tags.length<2 || d.tags.length>4)
      ctx.addIssue({code:"custom",message:"AI 稿件需单一作者、2–4 个标签、评审及至少两个不同来源"});
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: baseSchema.extend({
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    status: z
      .enum(["completed", "in-progress", "planned"])
      .default("completed"),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/about" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: ogImageOptionalSchema,
  }),
});

export const collections = {
  licenses,
  blog,
  projects,
  about,
};
