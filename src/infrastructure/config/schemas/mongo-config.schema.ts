import z from 'zod';

export const mongoConfigSchema = z.object({
    url: z.url(),
});
