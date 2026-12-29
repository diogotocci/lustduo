import { redirect } from 'next/navigation';
import { Nav } from '../nav';
import { loadBoard } from '../../server/board';
import { getViewer } from '../../server/session';

export default async function ThemesPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const board = await loadBoard(viewer);

  return (
    <>
      <div className="top">
        <h1>Temas abertos</h1>
        <a className="top-link" href="/mais">
          Voltar
        </a>
      </div>
      <div className="rule" />

      <div className="scroll">
        {board.opened.length === 0 ? (
          <p className="empty">Nenhum tema abriu ainda.</p>
        ) : (
          <ul className="menu">
            {board.opened.map((status) => (
              <li key={status.theme.slug}>
                <a href={`/tema/${status.theme.slug}`}>
                  <span>{status.theme.name}</span>
                  <span className="meta">{status.matches.length === 0 ? 'nenhum match' : `${status.matches.length} matches`}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="note">Abrir um tema mostra as suas respostas dele, que você pode mudar.</p>
      </div>
      <Nav on="mais" />
    </>
  );
}
