import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const titleAndDescription = {
  title: z.string().min(1),
  description: z.string().min(1),
};

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '*.{md,mdx}' }),
  schema: z.object({
    ...titleAndDescription,
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

const videos = defineCollection({
  loader: glob({ base: './src/content/videos', pattern: '*.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        ...titleAndDescription,
        date: z.coerce.date(),
        status: z.enum(['published', 'coming-soon']),
        youtubeId: z
          .string()
          .regex(/^[\w-]{11}$/)
          .optional(),
        order: z.number().int().positive().optional(),
        thumbnail: image(),
        thumbnailAlt: z.string().min(1),
      })
      .refine((video) => video.status !== 'published' || video.youtubeId, {
        path: ['youtubeId'],
        message: 'A published video requires its 11-character YouTube ID.',
      }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.{md,mdx}' }),
  schema: z.object({
    ...titleAndDescription,
    repo: z.url(),
    featured: z.boolean().default(false),
  }),
});

const runs = defineCollection({
  loader: glob({ base: './src/content/runs', pattern: '*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      ...titleAndDescription,
      headline: z.string(),
      game: z.string(),
      date: z.coerce.date(),
      featured: z.boolean().default(false),
      number: z.number().int().positive(),
      completed: z.boolean(),
      hours: z.number().positive(),
      ticks: z.number().int().positive(),
      buildables: z.number().int().nonnegative(),
      machines: z.number().int().nonnegative(),
      cheats: z.number().int().nonnegative(),
      gallery: z
        .array(
          z.object({
            image: image(),
            caption: z.string().min(1),
            alt: z.string().min(1),
          }),
        )
        .min(1),
      loop: z
        .array(
          z.object({
            title: z.string().min(1),
            description: z.string().min(1),
          }),
        )
        .min(1),
    }),
});

export const collections = { notes, videos, projects, runs };
