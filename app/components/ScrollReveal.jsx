'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Replica el "scroll reveal" del prototipo: añade la clase .visible a los
// elementos .reveal cuando entran en pantalla. Se vuelve a ejecutar en cada
// cambio de ruta.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('js-reveal');
    // Red de seguridad: nunca dejar contenido invisible.
    const t = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => el.classList.add('visible'));
    }, 2500);
    const els = document.querySelectorAll('.reveal:not(.visible)');
    if (!els.length) return () => clearTimeout(t);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => obs.observe(el));
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, [pathname]);

  return null;
}
