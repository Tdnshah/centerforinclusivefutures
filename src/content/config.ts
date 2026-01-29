import { defineCollection, z } from 'astro:content';

const peopleCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    image: z.string().optional(),
    email: z.string().email().optional(),
    social: z.object({
      linkedin: z.string().url().optional(),
      twitter: z.string().url().optional(),
      website: z.string().url().optional(),
    }).optional(),
    order: z.number().default(99),
    category: z.enum(['Board of Directors', 'Board of Advisors', 'Team','Founders']),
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

const publicationsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).optional(),
    date: z.date(),
    type: z.enum(['Policy Brief', 'Working Paper', 'Report', 'Op-Ed', 'Book', 'Article']),
    image: z.string().optional(),
    pdfUrl: z.string().url().optional(),
    externalUrl: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

const conferencesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    location: z.string().optional(),
    type: z.enum(['Conference', 'Seminar', 'Workshop', 'Roundtable', 'Panel Discussion']),
    image: z.string().optional(),
    registrationUrl: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

export const collections = {
  'people': peopleCollection,
  'programs': programsCollection,
  'publications': publicationsCollection,
  'conferences': conferencesCollection,
};
