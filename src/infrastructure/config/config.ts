import z from 'zod';
import { mongoConfigSchema, pgConfigSchema } from './schemas';
import { createZodDto } from 'nestjs-zod';
import { Environment, LogLevel } from './enum';

export const configSchema = z.object({
    env: z.enum(Environment),
    logLevel: z.enum(LogLevel),
    port: z.number().int().positive(),
    jwtAccessSecret: z.string().nonempty(),
    jwtRefreshSecret: z.string().nonempty(),
    mongo: mongoConfigSchema,
    pg: pgConfigSchema,
});

export class Config extends createZodDto(configSchema) {}
