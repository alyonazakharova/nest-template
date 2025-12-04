import z from 'zod';

export const jwtConfigSchema = z.object({
    access: z.string(),
    refresh: z.string(),
});
