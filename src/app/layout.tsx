import type { Metadata, Viewport } from 'next';
import { Karla, Prata } from 'next/font/google';
import './globals.css';

const display = Prata({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const ui = Karla({ subsets: ['latin'], variable: '--font-ui' });

export const metadata: Metadata = {
  title: 'LustDuo',
  // Private app for two people: keep it out of every index.
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  // iOS only reads these: without them the saved icon is a screenshot and the app opens in Safari chrome.
  appleWebApp: { capable: true, title: 'LustDuo', statusBarStyle: 'black-translucent' },
  // Next emits only the modern mobile-web-app-capable. iOS before 17 reads the legacy name,
  // and without it the saved icon opens in a Safari tab instead of as an app.
  other: { 'apple-mobile-web-app-capable': 'yes' },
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
