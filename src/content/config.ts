import { defineCollection, z } from 'astro:content';

const peopleCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    image: z.string().optional(),
    order: z.number().default(99),
    category: z.enum(['Board of Directors', 'Board of Advisors', 'Team']),
  }),
});

const programsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    image: z.string().optional(),
    order: z.number().default(99),
    category: z.enum(['Fellowship', 'Certificate Course', 'Project', 'Past Initiative']),
  }),
});

export const collections = {
  'people': peopleCollection,
  'programs': programsCollection,
};
