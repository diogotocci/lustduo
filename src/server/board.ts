import 'server-only';
import type { Card } from '../content/catalog';
import { emptyAnswers, orderMatches, revealedThemes, splitMatches, stillDone, type ThemeStatus } from '../domain/progress';
import { answerSetOf } from './answers';
import { completedCardIds } from './completions';
import { orderOf } from './priorities';
import { repeatMarks } from './repeats';
import type { Viewer } from './session';

export type Board = {
  opened: ThemeStatus[];
  /** Every match of every revealed theme. */
  all: Card[];
  /** Still to do, in my order, then in theirs. A match both of them want again is back in here. */
  pending: Card[];
  theirPending: Card[];
  done: Card[];
  /** Card ids each of them marked to do again. Shown by name: this one is not a blind decision. */
  wantedAgainByMe: Set<string>;
  wantedAgainByThem: Set<string>;
};

export async function loadBoard(viewer: Viewer): Promise<Board> {
  const mine = await answerSetOf(viewer.me.id);
  const theirs = viewer.partner ? await answerSetOf(viewer.partner.id) : emptyAnswers();
  const [completed, marks, myOrder, theirOrder] = await Promise.all([
    completedCardIds(),
    repeatMarks(),
    orderOf(viewer.me.id),
    viewer.partner ? orderOf(viewer.partner.id) : Promise.resolve(new Map<string, number>()),
  ]);

  const opened = revealedThemes(mine, theirs);
  const all = opened.flatMap((status) => status.matches);

  const wantedBy = (userId: string) => new Set([...marks].filter(([, people]) => people.has(userId)).map(([cardId]) => cardId));
  const wantedAgainByMe = wantedBy(viewer.me.id);
  const wantedAgainByThem = viewer.partner ? wantedBy(viewer.partner.id) : new Set<string>();

  const split = splitMatches(all, stillDone(completed, wantedAgainByMe, wantedAgainByThem));
  return {
    opened,
    all,
    pending: orderMatches(split.pending, myOrder),
    theirPending: orderMatches(split.pending, theirOrder),
    done: split.done,
    wantedAgainByMe: new Set([...marks].filter(([, people]) => people.has(viewer.me.id)).map(([cardId]) => cardId)),
    wantedAgainByThem: new Set([...marks].filter(([, people]) => people.has(viewer.partner?.id ?? '')).map(([cardId]) => cardId)),
  };
}
