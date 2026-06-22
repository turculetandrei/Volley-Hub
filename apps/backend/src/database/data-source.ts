import { existsSync } from 'fs';
import * as path from 'path';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';

function getBaseDir(): string {
  return __dirname;
}

/**
 * DataSource pentru TypeORM CLI (migrații).
 * Încarcă variabile din `.env` de la root dacă există.
 */
function loadEnvIfExists(): void {
  // Încercăm să încărcăm `.env` de la root doar dacă există.
  const baseDir = getBaseDir();
  const envPath = path.resolve(baseDir, '../../../../.env');
  if (existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

loadEnvIfExists();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASS ?? 'postgres',
  database: process.env.DB_NAME ?? 'volleyhub',
  synchronize: false,
  logging: false,
  entities: [
    path.join(getBaseDir(), 'entities', '*.entity.ts'),
    path.join(getBaseDir(), 'entities', '*.entity.js'),
  ],
  migrations: [
    path.join(getBaseDir(), 'migrations', '*.ts'),
    path.join(getBaseDir(), 'migrations', '*.js'),
  ],
});

export default dataSource;
