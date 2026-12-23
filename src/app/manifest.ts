import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LustDuo',
    short_name: 'LustDuo',
    description: 'O catálogo de fantasias dos dois.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#1b0912',
    theme_color: '#2a0e1b',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      // Android masks the icon to a circle, so the maskable one keeps the figures inside the safe area.
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
