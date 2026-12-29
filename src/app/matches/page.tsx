import { redirect } from 'next/navigation';
import { moveMatch, toggleDone, toggleRepeat } from '../actions';
import { Nav, subjectLabel } from '../nav';
import { THEMES, type Card } from '../../content/catalog';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

const THEME_OF = new Map(THEMES.flatMap((theme) => theme.cards.map((card) => [card.id, theme.name] as const)));

function Pending({ card, place, last, again }: { card: Card; place: number; last: boolean; again: boolean }) {
  return (
    <div className="match">
      <p className="who">
        <span className="rank">{place + 1}</span> {subjectLabel(card.subject)} · {THEME_OF.get(card.id)}
      </p>
      <p className="text">{card.text}</p>
      {again ? <p className="wants">Vocês dois querem fazer de novo.</p> : null}
      <div className="acts">
        <form action={moveMatch}>
          <input type="hidden" name="cardId" value={card.id} />
          <input type="hidden" name="up" value="true" />
          <button type="submit" className="mark arrow" disabled={place === 0} aria-label="Subir na minha ordem">
            ↑
          </button>
        </form>
        <form action={moveMatch}>
          <input type="hidden" name="cardId" value={card.id} />
          <input type="hidden" name="up" value="false" />
          <button type="submit" className="mark arrow" disabled={last} aria-label="Descer na minha ordem">
            ↓
          </button>
        </form>
        <form action={toggleDone}>
          <input type="hidden" name="cardId" value={card.id} />
          <input type="hidden" name="done" value="false" />
          <button type="submit" className="mark">
            Marcar como feito
          </button>
        </form>
      </div>
    </div>
  );
}

function Done({
  card,
  wantedByMe,
  wantedByThem,
  partnerName,
}: {
  card: Card;
  wantedByMe: boolean;
  wantedByThem: boolean;
  partnerName: string;
}) {
  return (
    <div className="match done">
      <p className="who">
        {subjectLabel(card.subject)} · {THEME_OF.get(card.id)}
      </p>
      <p className="text">{card.text}</p>
      {wantedByThem ? <p className="wants">{partnerName} quer fazer de novo.</p> : null}
      <div className="acts">
        <form action={toggleDone}>
          <input type="hidden" name="cardId" value={card.id} />
          <input type="hidden" name="done" value="true" />
          <button type="submit" className="mark on">
            Já fizemos
          </button>
        </form>
        <form action={toggleRepeat}>
          <input type="hidden" name="cardId" value={card.id} />
          <input type="hidden" name="wanted" value={String(wantedByMe)} />
          <button type="submit" className={wantedByMe ? 'mark again on' : 'mark again'}>
            {wantedByMe ? 'Quero de novo' : 'Quero fazer de novo'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default async function MatchesPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);
  const partnerName = viewer.partner?.displayName ?? 'A outra conta';

  return (
    <>
      <div className="top">
        <h1>Matches</h1>
        <span className="count">
          {board.done.length} de {board.all.length} feitos
        </span>
      </div>
      <div className="rule" />

      <div className="scroll">
        {board.opened.length === 0 ? (
          <p className="closing" style={{ borderTop: 0, paddingTop: 0 }}>
            Nenhum tema fechou ainda. O primeiro abre quando os dois responderem todas as cartas dele.
          </p>
        ) : null}

        {board.pending.length > 0 ? (
          <section>
            <p className="verdict">Na sua ordem</p>
            {board.pending.map((card, place) => (
              <Pending
                key={card.id}
                card={card}
                place={place}
                last={place === board.pending.length - 1}
                again={board.wantedAgainByMe.has(card.id) && board.wantedAgainByThem.has(card.id)}
              />
            ))}
          </section>
        ) : null}

        {board.theirPending.length > 0 ? (
          <section>
            <p className="verdict">Na ordem de {partnerName}</p>
            <ol className="theirs">
              {board.theirPending.map((card) => (
                <li key={card.id}>{card.text}</li>
              ))}
            </ol>
          </section>
        ) : null}

        {board.done.length > 0 ? (
          <section>
            <p className="verdict">Já fizemos</p>
            {board.done.map((card) => (
              <Done
                key={card.id}
                card={card}
                wantedByMe={board.wantedAgainByMe.has(card.id)}
                wantedByThem={board.wantedAgainByThem.has(card.id)}
                partnerName={partnerName}
              />
            ))}
          </section>
        ) : null}

        {board.opened.length > 0 ? (
          <section>
            <p className="verdict">Temas abertos</p>
            <ul className="themes">
              {board.opened.map((status) => (
                <li key={status.theme.slug}>
                  <a href={`/tema/${status.theme.slug}`}>{status.theme.name}</a>
                  <span>{status.matches.length === 0 ? 'nenhum match' : `${status.matches.length} matches`}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      <Nav on="matches" />
    </>
  );
}
