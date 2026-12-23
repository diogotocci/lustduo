import { redirect } from 'next/navigation';
import { toggleDone } from '../actions';
import { Nav, subjectLabel } from '../nav';
import type { Card } from '../../content/catalog';
import { answerSetOf } from '../../server/answers';
import { completedCardIds } from '../../server/completions';
import { getViewer } from '../../server/session';
import { emptyAnswers, revealedThemes, splitMatches } from '../../domain/progress';

function Match({ card, done }: { card: Card; done: boolean }) {
  return (
    <div className={done ? 'match done' : 'match'}>
      <p className="who">{subjectLabel(card.subject)}</p>
      <p className="text">{card.text}</p>
      <form action={toggleDone}>
        <input type="hidden" name="cardId" value={card.id} />
        <input type="hidden" name="done" value={String(done)} />
        <button type="submit" className={done ? 'mark on' : 'mark'}>
          {done ? 'Já fizemos' : 'Marcar como feito'}
        </button>
      </form>
    </div>
  );
}

export default async function MatchesPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const mine = await answerSetOf(viewer.me.id);
  const theirs = viewer.partner ? await answerSetOf(viewer.partner.id) : emptyAnswers();
  const completed = await completedCardIds();
  const opened = revealedThemes(mine, theirs);

  const all = opened.flatMap((status) => status.matches);
  const doneCount = splitMatches(all, completed).done.length;

  return (
    <>
      <div className="top">
        <h1>Matches</h1>
        <span className="count">
          {doneCount} de {all.length} feitos
        </span>
      </div>
      <div className="rule" />

      <div className="scroll">
        {opened.length === 0 ? (
          <p className="closing" style={{ borderTop: 0, paddingTop: 0 }}>
            Nenhum tema fechou ainda. O primeiro abre quando os dois responderem todas as cartas dele.
          </p>
        ) : null}

        {opened.map((status) => {
          const split = splitMatches(status.matches, completed);
          return (
            <section key={status.theme.slug} style={{ marginBottom: 26 }}>
              <p className="verdict">
                {status.theme.name}:{' '}
                {status.matches.length === 0 ? 'nenhum match' : `${split.done.length} de ${status.matches.length} feitos`}
              </p>
              {split.pending.map((card) => (
                <Match key={card.id} card={card} done={false} />
              ))}
              {split.done.map((card) => (
                <Match key={card.id} card={card} done />
              ))}
              <p className="closing">
                <a href={`/tema/${status.theme.slug}`} style={{ color: 'var(--bone-dim)' }}>
                  Rever minhas respostas deste tema
                </a>
              </p>
            </section>
          );
        })}
      </div>
      <Nav on="matches" />
    </>
  );
}
