import { notFound, redirect } from 'next/navigation';
import { answerCard } from '../../actions';
import { Nav, subjectLabel } from '../../nav';
import { THEMES } from '../../../content/catalog';
import { answerSetOf } from '../../../server/answers';
import { getViewer } from '../../../server/session';

/** Review and change my own answers for one theme. Never shows anything about the other person. */
export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theme = THEMES.find((item) => item.slug === slug);
  if (!theme) notFound();

  const viewer = await getViewer();
  if (!viewer) redirect('/login');
  const mine = await answerSetOf(viewer.me.id);

  return (
    <>
      <div className="top">
        <h1>{theme.name}</h1>
        <span className="count">suas respostas</span>
      </div>
      <div className="rule" />

      <div className="scroll">
        {theme.cards.map((card) => {
          const answered = mine.answered.has(card.id);
          const wanted = mine.wanted.has(card.id);
          return (
            <div className="row" key={card.id}>
              <p className="who">{subjectLabel(card.subject)}</p>
              <p className="text">{card.text}</p>
              <div className="pick">
                <form action={answerCard}>
                  <input type="hidden" name="cardId" value={card.id} />
                  <input type="hidden" name="want" value="true" />
                  <button type="submit" className={answered && wanted ? 'sel' : undefined}>
                    Quero
                  </button>
                </form>
                <form action={answerCard}>
                  <input type="hidden" name="cardId" value={card.id} />
                  <input type="hidden" name="want" value="false" />
                  <button type="submit" className={answered && !wanted ? 'sel-pass' : undefined}>
                    Passo
                  </button>
                </form>
              </div>
            </div>
          );
        })}
        <p className="closing">Trocar uma resposta vale na hora, inclusive num tema já aberto.</p>
      </div>
      <Nav on="tema" />
    </>
  );
}
