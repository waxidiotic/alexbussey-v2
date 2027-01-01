import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const mdx = (dir: string) => glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${dir}` });

/** Blog posts. The Writing section shows its empty state while this has no published entries. */
const posts = defineCollection({
	loader: mdx('posts'),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		/** e.g. "9 min" */
		readTime: z.string(),
		/** Phrase from the title to set in italic accent with a hand-drawn underline on the social card. Defaults to the last word. */
		highlight: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

/** Side projects. The MDX body is the case study: use `##` headings for each section. */
const projects = defineCollection({
	loader: mdx('projects'),
	schema: z.object({
		name: z.string(),
		description: z.string(),
		/** Small label on the home list, e.g. "Live" or "API explorer". */
		tag: z.string(),
		repo: z.url(),
		/** Only set when the project has a live site. The "Live" link is omitted otherwise. */
		live: z.url().optional(),
		/** Omit when unknown. */
		stack: z.array(z.string()).default([]),
		/** Sort position on the home page and in previous/next navigation. */
		order: z.number(),
		/** Adds "Draft write-up" to the case study eyebrow. Remove once the copy is real. */
		draft: z.boolean().default(false),
	}),
});

/** Jobs. The MDX body is a bullet list: `- **Lead phrase.** Detail.` */
const jobs = defineCollection({
	loader: mdx('jobs'),
	schema: z.object({
		company: z.string(),
		role: z.string(),
		years: z.string(),
		location: z.string(),
		note: z.string(),
		/** Sort position, most recent first. */
		order: z.number(),
	}),
});

export const collections = { posts, projects, jobs };
