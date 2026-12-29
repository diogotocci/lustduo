import { redirect } from 'next/navigation';
import { toggleDone, toggleRepeat } from '../actions';
import { CardHead } from '../match-card';
import { Nav } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function DonePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);
  const partnerName = viewer.partner?.displayName ?? 'A outra conta';

  return (
    <>
      <div className="top">
        <h1>Feitos</h1>
        <span className="count">
          {board.done.length} de {board.all.length}
        </span>
      </div>
      <div className="rule" />

      <div className="scroll">
        {board.done.length === 0 ? (
          <p className="empty">Nada marcado como feito ainda. A marcação fica em cada match, na aba Matches.</p>
        ) : null}

        {board.done.map((card) => {
          const wantedByMe = board.wantedAgainByMe.has(card.id);
          return (
            <div className="match done" key={card.id}>
              <CardHead card={card} />
              <p className="text">{card.text}</p>
              {board.wantedAgainByThem.has(card.id) ? <p className="wants">{partnerName} quer fazer de novo.</p> : null}
              <div className="acts">
                <form action={toggleRepeat}>
                  <input type="hidden" name="cardId" value={card.id} />
                  <input type="hidden" name="wanted" value={String(wantedByMe)} />
                  <button type="submit" className={wantedByMe ? 'mark again on' : 'mark again'}>
                    {wantedByMe ? 'Quero de novo' : 'Quero fazer de novo'}
                  </button>
                </form>
                <form action={toggleDone}>
                  <input type="hidden" name="cardId" value={card.id} />
                  <input type="hidden" name="done" value="true" />
                  <button type="submit" className="mark on">
                    Desmarcar
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
      <Nav on="feitos" />
    </>
  );
}
