'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Corrige l'attribut lang du document selon la langue de l'URL.
 * Le layout racine ne reçoit pas le paramètre de langue, donc il
 * déclare toujours « fr » par défaut. Ce composant rétablit la valeur
 * réelle (fr, en, ht) dès le chargement — utile pour les lecteurs
 * d'écran et la traduction automatique du navigateur.
 */
export function LangSync() {
  const pathname = usePathname();

  useEffect(() => {
    const seg = (pathname || '/').split('/')[1];
    const lang = ['fr', 'en', 'ht'].includes(seg) ? seg : 'fr';
    document.documentElement.lang = lang;
  }, [pathname]);

  return null;
}
