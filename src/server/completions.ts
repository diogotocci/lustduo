import 'server-only';
import { eq } from 'drizzle-orm';
import { completions } from '../db/schema';
import { db } from './db';

/** Card ids the couple marked as done. Shared between the two accounts by design. */
export async function completedCardIds(): Promise<Set<string>> {
  const rows = await db().select({ cardId: completions.cardId }).from(completions);
  return new Set(rows.map((row) => row.cardId));
}

export async function markDone(cardId: string, userId: string): Promise<void> {
  await db().insert(completions).values({ cardId, completedBy: userId, completedAt: new Date() }).onConflictDoNothing();
}

export async function unmarkDone(cardId: string): Promise<void> {
  await db().delete(completions).where(eq(completions.cardId, cardId));
}
