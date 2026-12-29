export type Tab = 'tema' | 'matches' | 'feitos' | 'mais';

const TABS: { tab: Tab; href: string; label: string }[] = [
  { tab: 'tema', href: '/', label: 'Responder' },
  { tab: 'matches', href: '/matches', label: 'Matches' },
  { tab: 'feitos', href: '/feitos', label: 'Feitos' },
  { tab: 'mais', href: '/mais', label: 'Mais' },
];

export function Nav({ on }: { on: Tab }) {
  return (
    <nav className="nav">
      {TABS.map(({ tab, href, label }) => (
        <a key={tab} href={href} className={on === tab ? 'on' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}

const LABEL: Record<string, string> = { ela: 'Ela', ele: 'Ele', dois: 'Os dois' };

export const subjectLabel = (subject: string) => LABEL[subject] ?? '';
