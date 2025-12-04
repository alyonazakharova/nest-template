import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Config } from '../config/config';
import { Environment } from '../config/enum';
import { User } from 'src/domain/user/repository';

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
                entities: [User],
                synchronize: config.env !== Environment.PRODUCTION,
                logging: config.env === Environment.DEVELOPMENT,
            }),
        }),
    ],
})
export class PgModule {}
