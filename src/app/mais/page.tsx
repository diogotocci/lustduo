import { redirect } from 'next/navigation';
import { signOutAction } from '../actions';
import { Nav } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function MorePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);
  const partnerName = viewer.partner?.displayName ?? 'A outra conta';

  return (
    <>
      <div className="top">
        <h1>Mais</h1>
        <span className="count">{viewer.me.displayName}</span>
      </div>
      <div className="rule" />

      <div className="scroll">
        <ul className="menu">
          <li>
            <a href="/fila">
              <span>Ordem de {partnerName}</span>
              <span className="meta">{board.theirPending.length} pendentes</span>
            </a>
          </li>
          <li>
            <a href="/temas">
              <span>Temas abertos</span>
              <span className="meta">{board.opened.length}</span>
            </a>
          </li>
          <li>
            <a href="/catalogo">
              <span>Todas as cartas</span>
              <span className="meta">só leitura</span>
            </a>
          </li>
        </ul>

        <form action={signOutAction} className="leave">
          <button type="submit" className="mark">
            Sair
          </button>
        </form>
      </div>
      <Nav on="mais" />
    </>
  );
}
