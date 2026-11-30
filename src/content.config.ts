
import { defineCollection, z } from 'astro:content';

const schema = z.object({
  wp_id: z.string(),
  title: z.string(),
  date: z.string(),
  status: z.string(),
  original_url: z.string(),

  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),

  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  focus_keyword: z.string().optional(),

  featured_image_id: z.string().optional(),
  featured_image: z.string().optional(),
});

export const collections = {
  articles: defineCollection({ type: 'content', schema }),
  pages: defineCollection({ type: 'content', schema }),
};
