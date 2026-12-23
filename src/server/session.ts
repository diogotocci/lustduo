import 'server-only';
import { randomBytes } from 'node:crypto';
import { and, eq, gt, ne } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { sessions, users } from '../db/schema';
import { db } from './db';
import { verifyPassword } from './password';

const COOKIE = 'session';
const DURATION_DAYS = 60;

export type Person = { id: string; username: string; displayName: string };

export type Viewer = {
  me: Person;
  partner: Person | null;
};

export async function signIn(username: string, password: string): Promise<boolean> {
  const [user] = await db().select().from(users).where(eq(users.username, username.trim().toLowerCase())).limit(1);
  if (!user) return false;
  if (!(await verifyPassword(password, user.passwordHash))) return false;

  const id = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + DURATION_DAYS * 24 * 60 * 60 * 1000);
  await db().insert(sessions).values({ id, userId: user.id, expiresAt });

  const jar = await cookies();
  jar.set(COOKIE, id, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
  return true;
}

export async function signOut(): Promise<void> {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (id) await db().delete(sessions).where(eq(sessions.id, id));
  jar.delete(COOKIE);
}

/** The signed-in person and the other account, or null when there is no valid session. */
export async function getViewer(): Promise<Viewer | null> {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (!id) return null;

  const [row] = await db()
    .select({ user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, id), gt(sessions.expiresAt, new Date())))
    .limit(1);
  if (!row) return null;

  const me: Person = { id: row.user.id, username: row.user.username, displayName: row.user.displayName };
  const [other] = await db()
    .select({ id: users.id, username: users.username, displayName: users.displayName })
    .from(users)
    .where(ne(users.id, me.id))
    .limit(1);

  return { me, partner: other ?? null };
}
