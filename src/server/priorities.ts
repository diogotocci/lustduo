import 'server-only';
import { eq } from 'drizzle-orm';
import { priorities } from '../db/schema';
import { db } from './db';

/** One person's queue: card id to its position. A card with no row has no position yet. */
export async function orderOf(userId: string): Promise<Map<string, number>> {
  const rows = await db()
    .select({ cardId: priorities.cardId, position: priorities.position })
    .from(priorities)
    .where(eq(priorities.userId, userId));

  return new Map(rows.map((row) => [row.cardId, row.position]));
}

/** Replaces someone's whole queue, so positions stay contiguous and in the order given. */
export async function saveOrder(userId: string, cardIds: string[]): Promise<void> {
  await db().transaction(async (tx) => {
    await tx.delete(priorities).where(eq(priorities.userId, userId));
    if (cardIds.length === 0) return;
    await tx.insert(priorities).values(cardIds.map((cardId, position) => ({ userId, cardId, position })));
  });
}
