import { redirect } from 'next/navigation';
import { toggleDone } from '../actions';
import { CardHead } from '../match-card';
import { Nav } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function MatchesPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);

  return (
    <>
      <div className="top">
        <h1>Matches</h1>
        {board.pending.length > 1 ? (
          <a className="top-link" href="/ordenar">
            Ordenar
          </a>
        ) : null}
      </div>
      <div className="rule" />

      <div className="scroll">
        {board.opened.length === 0 ? (
          <p className="empty">Nenhum tema fechou ainda. O primeiro abre quando os dois responderem todas as cartas dele.</p>
        ) : null}

        {board.opened.length > 0 && board.pending.length === 0 ? (
          <p className="empty">
            Nada pendente. Tudo o que abriu já está em <a href="/feitos">Feitos</a>.
          </p>
        ) : null}

        {board.pending.map((card, place) => (
          <div className="match" key={card.id}>
            <CardHead card={card} rank={place + 1} />
            <p className="text">{card.text}</p>
            {board.wantedAgainByMe.has(card.id) && board.wantedAgainByThem.has(card.id) ? (
              <p className="wants">Vocês dois querem fazer de novo.</p>
            ) : null}
            <div className="acts">
              <form action={toggleDone}>
                <input type="hidden" name="cardId" value={card.id} />
                <input type="hidden" name="done" value="false" />
                <button type="submit" className="mark">
                  Marcar como feito
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
      <Nav on="matches" />
    </>
  );
}
