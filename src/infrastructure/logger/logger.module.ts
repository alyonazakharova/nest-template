import { Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';

import { Config } from '../config/config';

@Module({
    imports: [
        PinoLoggerModule.forRootAsync({
            inject: [Config],
            useFactory: (config: Config) => ({
                pinoHttp: {
                    level: config.logLevel,
                },
                forRoutes: [],
            }),
        }),
    ],
})
export class LoggerModule {}
