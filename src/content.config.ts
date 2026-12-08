import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { glob } from 'astro/loaders';
import { activitiesSchema } from './schemas/activities';
import { blogSchema } from './schemas/blog';
import { organizationSchema } from './schemas/organization';

const activities = defineCollection({
    loader: file('src/contents/activities/activities.yaml'),
    schema: activitiesSchema
});

const organization = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/contents/organization/'
    }),
    schema: organizationSchema
});

const blog = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/contents/blog/'
    }),
    schema: blogSchema
});

export const collections = { activities, blog, organization };
