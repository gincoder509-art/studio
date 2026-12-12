'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type Props = {
  site: 'gincoder' | 'portfolio';
  endpoint?: string;
};

function sessionId() {
  try {
    let id = sessionStorage.getItem('ginc_sid');
    if (!id) {
      id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem('ginc_sid', id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

/**
 * Content-Type text/plain volontairement : c'est un type « simple » pour CORS,
 * donc aucun contrôle préalable n'est requis. sendBeacon avec du JSON échouait
 * silencieusement dans certains navigateurs.
 */
function send(endpoint: string, payload: Record<string, unknown>) {
  try {
    fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      keepalive: true,
      mode: 'cors',
      credentials: 'omit',
    }).catch(() => {});
  } catch {
    /* silencieux : ne jamais casser le site pour une statistique */
  }
}

/**
 * Envoie une page vue à chaque changement de page,
 * et un événement « wa » quand un lien WhatsApp est cliqué.
 */
export function Tracker({ site, endpoint = 'https://analytics.gincoder.online/api/collect' }: Props) {
  const pathname = usePathname();

  useEffect(() => {
    send(endpoint, {
      site,
      type: 'pageview',
      path: pathname,
      referrer: document.referrer || null,
      session: sessionId(),
    });
  }, [pathname, site, endpoint]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target) return;
      const href = target.getAttribute('href') || '';
      const label = target.getAttribute('data-offer') || (target.textContent || '').trim().slice(0, 60);

      if (href.includes('wa.me')) {
        send(endpoint, { site, type: 'wa', path: pathname, label, session: sessionId() });
      } else if (target.hasAttribute('data-track')) {
        send(endpoint, { site, type: 'click', path: pathname, label, session: sessionId() });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname, site, endpoint]);

  return null;
}
