import { redirect } from 'next/navigation';
import { Nav, subjectLabel } from '../nav';
import { THEMES } from '../../content/catalog';
import { getViewer } from '../../server/session';

/**
 * Every card of every theme, read only. It exists to review and discuss the catalogue itself,
 * so it shows no answer, neither yours nor your partner's, and it is deliberately not in the nav:
 * reaching it means typing /catalogo, which keeps the next theme a surprise for whoever wants that.
 */
export default async function CataloguePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const total = THEMES.reduce((sum, theme) => sum + theme.cards.length, 0);

  return (
    <>
      <div className="top">
        <h1>Catálogo</h1>
        <span className="count">{total} cartas</span>
      </div>
      <div className="rule" />

      <div className="scroll">
        <p className="closing" style={{ borderTop: 0, paddingTop: 0, marginTop: 0, marginBottom: 20 }}>
          Todas as cartas, na ordem em que aparecem. Esta tela é para ler e opinar sobre o catálogo: ela não mostra resposta nenhuma.
        </p>

        {THEMES.map((theme, index) => (
          <section key={theme.slug} style={{ marginBottom: 26 }}>
            <p className="verdict">
              {index + 1}. {theme.name}
            </p>
            {theme.cards.map((card, position) => (
              <div className="row" key={card.id}>
                <p className="who">
                  {position + 1}. {subjectLabel(card.subject)}
                </p>
                <p className="text" style={{ marginBottom: 0 }}>
                  {card.text}
                </p>
              </div>
            ))}
          </section>
        ))}
      </div>
      <Nav on="tema" />
    </>
  );
}
