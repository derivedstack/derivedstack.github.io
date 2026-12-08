import { z } from 'astro/zod';

export const organizationSchema = z.object({
    title: z.string(),
    description: z.string(),
    period: z.string(),
});