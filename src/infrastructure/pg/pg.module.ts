import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Config } from '../config/config';
import { Environment } from '../config/enum';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [Config],
            useFactory: (config: Config) => ({
                type: 'postgres',
                host: config.pg.host,
                port: config.pg.port,
                username: config.pg.user,
                password: config.pg.password,
                database: config.pg.dbName,
                // autoLoadEntities: true,
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: config.env !== Environment.PRODUCTION,
                logging: config.env === Environment.DEVELOPMENT,
            }),
        }),
    ],
})
export class PgModule {}
