// Creates or updates one of the two accounts. The password never comes from the command line
// (it would land in the shell history): it is read from LUSTDUO_PASSWORD.
// Usage: LUSTDUO_PASSWORD=... node --env-file-if-exists=.env scripts/add-user.mjs <username> "<display name>"
import { randomBytes, randomUUID, scrypt as scryptCallback } from 'node:crypto';
import { promisify } from 'node:util';
import postgres from 'postgres';

const scrypt = promisify(scryptCallback);

const [username, displayName] = process.argv.slice(2);
const password = process.env.LUSTDUO_PASSWORD;

if (!username || !displayName) {
  console.error('ERROR add-user: usage: node scripts/add-user.mjs <username> "<display name>"');
  process.exit(1);
}
if (!password) {
  console.error('ERROR add-user: LUSTDUO_PASSWORD is not set');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('ERROR add-user: DATABASE_URL is not set');
  process.exit(1);
}

const salt = randomBytes(16);
const derived = await scrypt(password, salt, 64);
const passwordHash = `${salt.toString('hex')}:${derived.toString('hex')}`;

const sql = postgres(process.env.DATABASE_URL, { prepare: false });
try {
  const [row] = await sql`
    insert into users (id, username, display_name, password_hash)
    values (${randomUUID()}, ${username.trim().toLowerCase()}, ${displayName}, ${passwordHash})
    on conflict (username) do update set display_name = excluded.display_name, password_hash = excluded.password_hash
    returning username
  `;
  console.log(`INFO add-user: account ${row.username} is ready`);
} finally {
  await sql.end();
}
