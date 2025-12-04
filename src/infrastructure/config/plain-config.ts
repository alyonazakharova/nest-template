import { Config } from './config';
import 'dotenv/config';
import { Environment, LogLevel } from './enum';

export const plainConfig: Config = {
    env: process.env.ENV as Environment,
    logLevel: process.env.LOG_LEVEL as LogLevel,
    port: Number(process.env.PORT),
    pg: {
        host: process.env.PG_HOST!,
        port: Number(process.env.PG_PORT),
        user: process.env.PG_USER!,
        password: process.env.PG_PASSWORD!,
        dbName: process.env.PG_DATABASE!,
    },
    mongo: {
        url: process.env.MONGO_URL!,
    },
    jwtSecrets: {
        access: process.env.JWT_ACCESS_SECRET!,
        refresh: process.env.JWT_REFRESH_SECRET!,
    },
};
