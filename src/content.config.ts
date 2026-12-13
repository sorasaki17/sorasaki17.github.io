import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const CATEGORIES = [
  '개발',
  'ctf-wargame',
  'BugBounty',
  '블로그-기술문서',
  '논문-컨퍼런스',
  '공모전-자격증',
] as const;

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(CATEGORIES),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { posts };