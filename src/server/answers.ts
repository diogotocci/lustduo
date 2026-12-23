import 'server-only';
import { eq } from 'drizzle-orm';
import { answers } from '../db/schema';
import { emptyAnswers, type AnswerSet } from '../domain/progress';
import { db } from './db';

export async function answerSetOf(userId: string): Promise<AnswerSet> {
  const rows = await db().select({ cardId: answers.cardId, want: answers.want }).from(answers).where(eq(answers.userId, userId));

  const set = emptyAnswers();
  for (const row of rows) {
    set.answered.add(row.cardId);
    if (row.want) set.wanted.add(row.cardId);
  }
  return set;
}

/** Answering the same card again overwrites the previous answer: there is no history to leak. */
export async function saveAnswer(userId: string, cardId: string, want: boolean): Promise<void> {
  await db()
    .insert(answers)
    .values({ userId, cardId, want, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: [answers.userId, answers.cardId],
      set: { want, updatedAt: new Date() },
    });
}
