import { describe, expect, it } from 'vitest';
import { THEMES } from '../content/catalog';
import { currentTheme, emptyAnswers, revealedThemes, splitMatches, themeStatus, type AnswerSet } from './progress';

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
