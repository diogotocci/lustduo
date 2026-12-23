import type { Metadata, Viewport } from 'next';
import { Karla, Prata } from 'next/font/google';
import './globals.css';

const display = Prata({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const ui = Karla({ subsets: ['latin'], variable: '--font-ui' });

export const metadata: Metadata = {
  title: 'LustDuo',
  // Private app for two people: keep it out of every index.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#2a0e1b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${ui.variable}`}>
      <body>
        <div className="app">{children}</div>
      </body>
    </html>
  );
}
