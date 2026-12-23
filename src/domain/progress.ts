// Pure rules of the catalogue. No database, no request: these functions take both people's answers
// and say what each person is allowed to see right now.
//
// The whole privacy promise lives here: matches are computed only for a revealed theme, and nothing
// in the returned shape describes a single person's decision.
import { THEMES, type Card, type Theme } from '../content/catalog';

/** One person's answers: every card they answered, and the subset they wanted. */
export type AnswerSet = {
  answered: Set<string>;
  wanted: Set<string>;
};

export type ThemeState = 'answering' | 'waiting' | 'revealed';

export type ThemeStatus = {
  theme: Theme;
  state: ThemeState;
  answeredByMe: number;
  total: number;
  matches: Card[];
};

export const emptyAnswers = (): AnswerSet => ({ answered: new Set(), wanted: new Set() });

const countAnswered = (theme: Theme, person: AnswerSet) => theme.cards.filter((card) => person.answered.has(card.id)).length;

const hasFinished = (theme: Theme, person: AnswerSet) => countAnswered(theme, person) === theme.cards.length;

export function themeStatus(theme: Theme, mine: AnswerSet, theirs: AnswerSet): ThemeStatus {
  const answeredByMe = countAnswered(theme, mine);
  const revealed = hasFinished(theme, mine) && hasFinished(theme, theirs);
  const state: ThemeState = revealed ? 'revealed' : hasFinished(theme, mine) ? 'waiting' : 'answering';

  return {
    theme,
    state,
    answeredByMe,
    total: theme.cards.length,
    // Matches stay empty outside a revealed theme, so a half-answered theme can never leak a decision.
    matches: revealed ? theme.cards.filter((card) => mine.wanted.has(card.id) && theirs.wanted.has(card.id)) : [],
  };
}

/** The single theme both people are on, or null once every theme is revealed. */
export function currentTheme(mine: AnswerSet, theirs: AnswerSet): Theme | null {
  return THEMES.find((theme) => themeStatus(theme, mine, theirs).state !== 'revealed') ?? null;
}

export function revealedThemes(mine: AnswerSet, theirs: AnswerSet): ThemeStatus[] {
  return THEMES.map((theme) => themeStatus(theme, mine, theirs)).filter((status) => status.state === 'revealed');
}

/** Splits revealed matches into the ones the couple already did and the ones still waiting. */
export function splitMatches(matches: Card[], completed: Set<string>): { done: Card[]; pending: Card[] } {
  return {
    done: matches.filter((card) => completed.has(card.id)),
    pending: matches.filter((card) => !completed.has(card.id)),
  };
}
