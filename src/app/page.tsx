import { redirect } from 'next/navigation';
import { answerCard } from './actions';
import { Nav, subjectLabel } from './nav';
import { answerSetOf } from '../server/answers';
import { getViewer } from '../server/session';
import { currentTheme, emptyAnswers, themeStatus } from '../domain/progress';

export default async function ThemePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const mine = await answerSetOf(viewer.me.id);
  const theirs = viewer.partner ? await answerSetOf(viewer.partner.id) : emptyAnswers();
  const partnerName = viewer.partner?.displayName ?? 'Seu par';

  const theme = currentTheme(mine, theirs);
  if (!theme) {
    return (
      <>
        <div className="top">
          <h1>Catálogo</h1>
        </div>
        <div className="rule" />
        <div className="center">
          <h2>Vocês responderam tudo.</h2>
          <p>Todos os temas estão abertos em Matches.</p>
        </div>
        <Nav on="tema" />
      </>
    );
  }

  const status = themeStatus(theme, mine, theirs);
  const next = theme.cards.find((card) => !mine.answered.has(card.id));

  return (
    <>
      <div className="top">
        <h1>{theme.name}</h1>
        <span className="count">
          {status.answeredByMe} de {status.total}
        </span>
      </div>
      <div className="rule" />

      {next ? (
        <>
          <div className="middle">
            <div className="card">
              <p className="who">{subjectLabel(next.subject)}</p>
              <p className="text">{next.text}</p>
            </div>
          </div>
          <div className="actions">
            <form action={answerCard}>
              <input type="hidden" name="cardId" value={next.id} />
              <input type="hidden" name="want" value="true" />
              <button className="btn btn-want" type="submit">
                Quero
              </button>
            </form>
            <form action={answerCard}>
              <input type="hidden" name="cardId" value={next.id} />
              <input type="hidden" name="want" value="false" />
              <button className="btn btn-pass" type="submit">
                Passo
              </button>
            </form>
          </div>
          <p className="note">{partnerName} não vê o que você marcou aqui.</p>
        </>
      ) : (
        <>
          <div className="center">
            <div className="seal">{partnerName.slice(0, 1).toUpperCase()}</div>
            <h2>Você fechou este tema.</h2>
            <p>{partnerName} ainda não respondeu.</p>
            <p>Nada abre até os dois terminarem.</p>
          </div>
          <div className="actions">
            <a className="btn btn-quiet" href={`/tema/${theme.slug}`}>
              Rever minhas respostas
            </a>
          </div>
          <p className="note">O app não mostra o progresso dela.</p>
        </>
      )}
      <Nav on="tema" />
    </>
  );
}
