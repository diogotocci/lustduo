import { redirect } from 'next/navigation';
import { Nav, subjectLabel } from '../nav';
import { answerSetOf } from '../../server/answers';
import { getViewer } from '../../server/session';
import { emptyAnswers, revealedThemes } from '../../domain/progress';

export default async function MatchesPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const mine = await answerSetOf(viewer.me.id);
  const theirs = viewer.partner ? await answerSetOf(viewer.partner.id) : emptyAnswers();
  const opened = revealedThemes(mine, theirs);

  return (
    <>
      <div className="top">
        <h1>Matches</h1>
        <span className="count">{opened.length} temas abertos</span>
      </div>
      <div className="rule" />

      <div className="scroll">
        {opened.length === 0 ? (
          <p className="closing" style={{ borderTop: 0, paddingTop: 0 }}>
            Nenhum tema fechou ainda. O primeiro abre quando os dois responderem todas as cartas dele.
          </p>
        ) : null}

        {opened.map((status) => (
          <section key={status.theme.slug} style={{ marginBottom: 26 }}>
            <p className="verdict">
              {status.theme.name}: {status.matches.length === 0 ? 'nenhum match' : `${status.matches.length} de ${status.total}`}
            </p>
            {status.matches.map((card) => (
              <div className="match" key={card.id}>
                <p className="who">{subjectLabel(card.subject)}</p>
                <p className="text">{card.text}</p>
              </div>
            ))}
            <p className="closing">
              <a href={`/tema/${status.theme.slug}`} style={{ color: 'var(--bone-dim)' }}>
                Rever minhas respostas deste tema
              </a>
            </p>
          </section>
        ))}
      </div>
      <Nav on="matches" />
    </>
  );
}
