import { Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import pino from 'pino';

import { Config } from '../config/config';
import { Environment } from '../config/enum';

const pinoConfigsObj: Record<Environment, pino.LoggerOptions> = {
    prod: {},
    dev: {},
    local: {
        transport: {
            target: 'pino-pretty',
        },
    },
};

@Module({
    imports: [
        PinoLoggerModule.forRootAsync({
            inject: [Config],
            useFactory: (config: Config) => ({
                pinoHttp: {
                    ...pinoConfigsObj[config.env],
                    level: config.logLevel,
                },
                forRoutes: [],
            }),
        }),
    ],
})
export class LoggerModule {}
