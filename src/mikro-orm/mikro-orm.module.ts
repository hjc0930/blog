import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { defineConfig } from '@mikro-orm/mysql';

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig = configService.get('database');
        const nodeEnv = process.env.NODE_ENV || 'development';

        return defineConfig({
          host: dbConfig.host,
          port: dbConfig.port,
          user: dbConfig.user,
          password: dbConfig.password,
          dbName: dbConfig.database,
          entities: ['dist/entities'],
          entitiesTs: ['src/entities'],
          debug: nodeEnv === 'development',
          allowGlobalContext: true,
          forceUtcTimezone: true,
          timezone: '+00:00',
        });
      },
    }),
  ],
})
export class MikroOrmConfigModule {}
