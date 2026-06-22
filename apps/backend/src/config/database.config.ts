import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

export function databaseTypeOrmConfig(
  configService: ConfigService,
): TypeOrmModuleOptions {
  const host = configService.get<string>('DB_HOST') ?? 'localhost';
  const port = Number(configService.get<string>('DB_PORT') ?? 5432);
  const database = configService.get<string>('DB_NAME') ?? 'volleyhub';
  const username = configService.get<string>('DB_USER') ?? 'postgres';
  const password = configService.get<string>('DB_PASS') ?? 'postgres';

  return {
    type: 'postgres',
    host,
    port,
    username,
    password,
    database,
    autoLoadEntities: true,
    synchronize: false,
    migrationsRun: false,
    migrations: [
      join(__dirname, '../database/migrations/*.ts'),
      join(__dirname, '../database/migrations/*.js'),
    ],
    // Evită setări agresive; migrațiile vor gestiona schema.
  };
}
