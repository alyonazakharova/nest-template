import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { LoggerModule } from './logger/logger.module';
import { MongoModule } from './mongo/mongo.module';
import { PgModule } from './pg/pg.module';

@Module({
    imports: [ConfigModule, LoggerModule, MongoModule, PgModule],
})
export class InfrastructureModule {}
