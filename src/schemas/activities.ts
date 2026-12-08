import { z } from 'astro/zod';

export const activitiesSchema = z.object({
    term: z.string(),
    entries: z.array(
        z.object({
            title: z.string(),
            start: z.coerce.date(),
            end: z.coerce.date(),
            location: z.string(),
            institution: z.string(),
        }),
    ),
});
