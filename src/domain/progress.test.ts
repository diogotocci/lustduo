import { describe, expect, it } from 'vitest';
import { THEMES } from '../content/catalog';
import { currentTheme, emptyAnswers, orderMatches, revealedThemes, splitMatches, stillDone, themeStatus, type AnswerSet } from './progress';

const theme = THEMES[0];
const ids = theme.cards.map((card) => card.id);

const answers = (wanted: string[], passed: string[] = []): AnswerSet => ({
  answered: new Set([...wanted, ...passed]),
  wanted: new Set(wanted),
});

const finished = (wanted: string[]): AnswerSet =>
  answers(
    wanted,
    ids.filter((id) => !wanted.includes(id)),
  );

describe('themeStatus', () => {
  it('is answering while the person still has cards left', () => {
    const status = themeStatus(theme, answers([ids[0]]), emptyAnswers());
    expect(status.state).toBe('answering');
    expect(status.answeredByMe).toBe(1);
    expect(status.total).toBe(theme.cards.length);
  });

  it('is waiting once the person finished and the partner did not', () => {
    expect(themeStatus(theme, finished([ids[0]]), answers([ids[0]])).state).toBe('waiting');
  });

  it('reveals only when both finished every card of the theme', () => {
    expect(themeStatus(theme, finished([ids[0]]), finished([ids[0]])).state).toBe('revealed');
  });

  it('hides matches until the theme is revealed', () => {
    expect(themeStatus(theme, finished([ids[0]]), answers([ids[0]])).matches).toEqual([]);
  });

  it('matches a card only when both wanted it', () => {
    const status = themeStatus(theme, finished([ids[0], ids[1]]), finished([ids[1], ids[2]]));
    expect(status.matches.map((card) => card.id)).toEqual([ids[1]]);
  });

  it('reports a revealed theme with no match at all', () => {
    const status = themeStatus(theme, finished([ids[0]]), finished([ids[1]]));
    expect(status.state).toBe('revealed');
    expect(status.matches).toEqual([]);
  });

  it('keeps the catalogue order in the matches', () => {
    const status = themeStatus(theme, finished(ids), finished(ids));
    expect(status.matches.map((card) => card.id)).toEqual(ids);
  });
});

describe('currentTheme', () => {
  it('starts at the first theme', () => {
    expect(currentTheme(emptyAnswers(), emptyAnswers())?.slug).toBe(THEMES[0].slug);
  });

  it('stays on the open theme while the partner has not finished it', () => {
    expect(currentTheme(finished(ids), emptyAnswers())?.slug).toBe(THEMES[0].slug);
  });

  it('moves to the next theme once the current one is revealed', () => {
    expect(currentTheme(finished(ids), finished(ids))?.slug).toBe(THEMES[1].slug);
  });

  it('returns null when every theme is revealed', () => {
    const all = THEMES.flatMap((t) => t.cards.map((card) => card.id));
    const both = { answered: new Set(all), wanted: new Set(all) };
    expect(currentTheme(both, both)).toBeNull();
  });
});

describe('revealedThemes', () => {
  it('lists nothing before the first theme closes', () => {
    expect(revealedThemes(finished(ids), emptyAnswers())).toEqual([]);
  });

  it('drops a match as soon as one of them takes the answer back', () => {
    const before = revealedThemes(finished([ids[0]]), finished([ids[0]]));
    expect(before[0].matches.map((card) => card.id)).toEqual([ids[0]]);

    const after = revealedThemes(finished([]), finished([ids[0]]));
    expect(after[0].matches).toEqual([]);
  });
});

describe('splitMatches', () => {
  const cards = THEMES[0].cards.slice(0, 3);

  it('keeps every match pending when nothing was marked', () => {
    const split = splitMatches(cards, new Set());
    expect(split.pending).toHaveLength(3);
    expect(split.done).toHaveLength(0);
  });

  it('moves a marked card to done and keeps the catalogue order on both sides', () => {
    const split = splitMatches(cards, new Set([cards[0].id, cards[2].id]));
    expect(split.done.map((card) => card.id)).toEqual([cards[0].id, cards[2].id]);
    expect(split.pending.map((card) => card.id)).toEqual([cards[1].id]);
  });

  it('ignores a marked card that is not among the matches', () => {
    const split = splitMatches(cards, new Set(['not-a-match-here']));
    expect(split.pending).toHaveLength(3);
    expect(split.done).toHaveLength(0);
  });
});

describe('orderMatches', () => {
  const cards = THEMES[0].cards.slice(0, 3);
  const [first, second, third] = cards;

  it('keeps the catalogue order when nobody placed anything', () => {
    expect(orderMatches(cards, new Map()).map((card) => card.id)).toEqual(cards.map((card) => card.id));
  });

  it('follows the saved positions', () => {
    const order = new Map([
      [third.id, 0],
      [first.id, 1],
      [second.id, 2],
    ]);
    expect(orderMatches(cards, order).map((card) => card.id)).toEqual([third.id, first.id, second.id]);
  });

  it('puts cards with no position last, still in catalogue order', () => {
    expect(orderMatches(cards, new Map([[third.id, 0]])).map((card) => card.id)).toEqual([third.id, first.id, second.id]);
  });

  it('ignores a position for a card that is not in the list', () => {
    const order = new Map([
      ['not-a-match-here', 0],
      [second.id, 1],
    ]);
    expect(orderMatches(cards, order).map((card) => card.id)).toEqual([second.id, first.id, third.id]);
  });
});

describe('stillDone', () => {
  it('keeps a done match done when nobody wants it again', () => {
    const done = stillDone(new Set(['a', 'b']), new Set(), new Set());
    expect([...done]).toEqual(['a', 'b']);
  });

  it('keeps it done when only one of them wants it again', () => {
    expect([...stillDone(new Set(['a']), new Set(['a']), new Set())]).toEqual(['a']);
    expect([...stillDone(new Set(['a']), new Set(), new Set(['a']))]).toEqual(['a']);
  });

  it('takes it off the done list when both want it again', () => {
    expect([...stillDone(new Set(['a', 'b']), new Set(['a']), new Set(['a']))]).toEqual(['b']);
  });

  it('ignores a wish to repeat a match that was never done', () => {
    expect([...stillDone(new Set(['a']), new Set(['z']), new Set(['z']))]).toEqual(['a']);
  });
});
