import z from 'zod';
import { jwtConfigSchema, mongoConfigSchema, pgConfigSchema } from './schemas';
import { createZodDto } from 'nestjs-zod';
import { Environment, LogLevel } from './enum';

export const configSchema = z.object({
    env: z.enum(Environment),
    logLevel: z.enum(LogLevel),
    port: z.number().int().positive(),
    mongo: mongoConfigSchema,
    pg: pgConfigSchema,
    jwtSecrets: jwtConfigSchema,
});

export class Config extends createZodDto(configSchema) {}
