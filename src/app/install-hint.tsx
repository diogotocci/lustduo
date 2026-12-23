'use client';
import { useEffect, useState } from 'react';

/**
 * iOS has no install prompt: Safari only installs from its own share menu, so the app has to say
 * where it is. Shown on iPhone and iPad, and only while the app is still running inside Safari.
 */
export function InstallHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
    const installed = window.matchMedia('(display-mode: standalone)').matches || 'standalone' in navigator;
    setShow(isIOS && !installed);
  }, []);

  if (!show) return null;

  return (
    <p className="hint">
      Para instalar no iPhone: toque em <strong>Compartilhar</strong> na barra do Safari e depois em{' '}
      <strong>Adicionar à Tela de Início</strong>.
    </p>
  );
}
