import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Config } from '../config/config';

@Module({
    imports: [
        MongooseModule.forRootAsync({
            inject: [Config],
            useFactory: (config: Config) => ({
                uri: config.mongo.url,
            }),
        }),
    ],
})
export class MongoModule {}
