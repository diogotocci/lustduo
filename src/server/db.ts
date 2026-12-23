import 'server-only';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '../db/schema';

type Database = ReturnType<typeof drizzle<typeof schema>>;

let instance: Database | null = null;

// Connected on first use, not on import: the build runs without DATABASE_URL in the environment.
export function db(): Database {
  if (!instance) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    instance = drizzle(postgres(url, { prepare: false }), { schema });
  }
  return instance;
}
