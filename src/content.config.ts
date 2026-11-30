import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const stays = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stays' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    summary: z.string(),
    price: z.string(),
    sleeps: z.string(),
    amenities: z.array(z.string()),
    image: z.string().nullable(),
  }),
});

const places = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/places' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    summary: z.string(),
    distance: z.string(),
    image: z.string().nullable(),
  }),
});

const experiences = defineCollection({
  loader: file('./src/content/experiences/experiences.json'),
  schema: z.object({
    title: z.string(),
    text: z.string(),
    confirmed: z.boolean(),
  }),
});

export const collections = { stays, places, experiences };
