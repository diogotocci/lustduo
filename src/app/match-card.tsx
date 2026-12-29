import type { Card } from '../content/catalog';
import { THEMES } from '../content/catalog';
import { subjectLabel } from './nav';

const THEME_OF = new Map(THEMES.flatMap((theme) => theme.cards.map((card) => [card.id, theme.name] as const)));

export const themeOf = (cardId: string) => THEME_OF.get(cardId) ?? '';

/** The heading every match card shows: who it is about, and which theme it came from. */
export function CardHead({ card, rank }: { card: Card; rank?: number }) {
  return (
    <p className="who">
      {rank === undefined ? null : <span className="rank">{rank}</span>} {subjectLabel(card.subject)} · {themeOf(card.id)}
    </p>
  );
}
