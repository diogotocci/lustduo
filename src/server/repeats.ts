import 'server-only';
import { and, eq } from 'drizzle-orm';
import { repeats } from '../db/schema';
import { db } from './db';

/** Who wants each card again: card id to the ids of the people who marked it. */
export async function repeatMarks(): Promise<Map<string, Set<string>>> {
  const rows = await db().select({ cardId: repeats.cardId, userId: repeats.userId }).from(repeats);

  const marks = new Map<string, Set<string>>();
  for (const row of rows) {
    const people = marks.get(row.cardId) ?? new Set<string>();
    people.add(row.userId);
    marks.set(row.cardId, people);
  }
  return marks;
}

export async function markRepeat(cardId: string, userId: string): Promise<void> {
  await db().insert(repeats).values({ cardId, userId, markedAt: new Date() }).onConflictDoNothing();
}

export async function unmarkRepeat(cardId: string, userId: string): Promise<void> {
  await db()
    .delete(repeats)
    .where(and(eq(repeats.cardId, cardId), eq(repeats.userId, userId)));
}

/** Clears both marks, for when the couple has done the match again. */
export async function clearRepeats(cardId: string): Promise<void> {
  await db().delete(repeats).where(eq(repeats.cardId, cardId));
}
