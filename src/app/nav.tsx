import { signOutAction } from './actions';

export function Nav({ on }: { on: 'tema' | 'matches' }) {
  return (
    <nav className="nav">
      <a href="/" className={on === 'tema' ? 'on' : undefined}>
        Tema
      </a>
      <a href="/matches" className={on === 'matches' ? 'on' : undefined}>
        Matches
      </a>
      <form action={signOutAction}>
        <button type="submit">Sair</button>
      </form>
    </nav>
  );
}

const LABEL: Record<string, string> = { ela: 'Sobre ela', ele: 'Sobre ele', dois: 'Sobre os dois' };

export const subjectLabel = (subject: string) => LABEL[subject] ?? '';
