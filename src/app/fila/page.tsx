import { redirect } from 'next/navigation';
import { themeOf } from '../match-card';
import { Nav, subjectLabel } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function PartnerQueuePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);
  const partnerName = viewer.partner?.displayName ?? 'A outra conta';

  return (
    <>
      <div className="top">
        <h1>Ordem de {partnerName}</h1>
        <a className="top-link" href="/mais">
          Voltar
        </a>
      </div>
      <div className="rule" />

      <div className="scroll">
        {board.theirPending.length === 0 ? (
          <p className="empty">Não há match pendente para ordenar.</p>
        ) : (
          <ol className="theirs">
            {board.theirPending.map((card) => (
              <li key={card.id}>
                <span className="head">
                  {subjectLabel(card.subject)} · {themeOf(card.id)}
                </span>
                {card.text}
              </li>
            ))}
          </ol>
        )}
        <p className="note">Esta é a fila dela. A sua você muda em Matches, no botão Ordenar.</p>
      </div>
      <Nav on="mais" />
    </>
  );
}
