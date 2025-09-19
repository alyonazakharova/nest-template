import z from 'zod';

export const pgConfigSchema = z.object({
    host: z.string().nonempty(),
    port: z.number().int().positive(),
    dbName: z.string().nonempty(),
    user: z.string(),
    password: z.string(),
});
