export type Tab = 'tema' | 'matches' | 'feitos' | 'mais';

/** Line icons, drawn here so the bar needs no image request and follows the current colour. */
const ICONS: Record<Tab, React.ReactNode> = {
  tema: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  matches: <path d="M12 20s-7-4.6-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.4 12 20 12 20z" />,
  feitos: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.4 12.3 2.5 2.5 4.7-5" />
    </>
  ),
  mais: (
    <>
      <circle cx="5.5" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="18.5" cy="12" r="1.4" />
    </>
  ),
};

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
        <a key={tab} href={href} className={on === tab ? 'on' : undefined} aria-current={on === tab ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            {ICONS[tab]}
          </svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

const LABEL: Record<string, string> = { ela: 'Ela', ele: 'Ele', dois: 'Os dois' };

export const subjectLabel = (subject: string) => LABEL[subject] ?? '';
