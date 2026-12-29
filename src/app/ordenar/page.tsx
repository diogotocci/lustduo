import { redirect } from 'next/navigation';
import { Sorter, type SortRow } from './sorter';
import { reorderMatches } from '../actions';
import { themeOf } from '../match-card';
import { Nav, subjectLabel } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function SortPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);
  const rows: SortRow[] = board.pending.map((card) => ({
    id: card.id,
    text: card.text,
    head: `${subjectLabel(card.subject)} · ${themeOf(card.id)}`,
  }));

  return (
    <>
      <div className="top">
        <h1>Ordenar</h1>
        <a className="top-link" href="/matches">
          Pronto
        </a>
      </div>
      <div className="rule" />

      <div className="scroll">
        {rows.length < 2 ? (
          <p className="empty">É preciso ter pelo menos dois matches pendentes para ordenar.</p>
        ) : (
          <Sorter rows={rows} save={reorderMatches} />
        )}
      </div>
      <Nav on="matches" />
    </>
  );
}
