import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): DataSourceOptions => {
        const dbConfig = configService.get('database');
        const nodeEnv = process.env.NODE_ENV || 'development';

        return {
          type: 'mysql',
          host: dbConfig.host,
          port: dbConfig.port,
          username: dbConfig.user,
          password: dbConfig.password,
          database: dbConfig.database,
          entities: ['dist/entities/**/*.entity{.ts,.js}'],
          synchronize: false,
          logging: nodeEnv === 'development',
          timezone: '+00:00',
        };
      },
    }),
  ],
})
export class TypeOrmConfigModule {}
