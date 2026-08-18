'use client';

import { useEffect } from 'react';

/*
 * Smooth scrolling for same-page anchor links.
 *
 * The obvious version of this is `scroll-behavior: smooth` on `html`, but that
 * applies to every scroll the browser performs — including the position it
 * restores on reload and on back-navigation. The restore stops being an
 * invisible jump and becomes a visible slide down the page, which reads as the
 * site scrolling you away from the top the moment you arrive.
 *
 * Handling the click instead scopes the animation to the one case it was meant
 * for. One delegated listener covers every `#anchor` on the page — the nav, the
 * hero's second button, the service cards' calls to action — so nothing has to
 * opt in.
 */
export function SmoothAnchors() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Let the browser keep new-tab, download and modified clicks.
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank') return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      event.preventDefault();
      // `scroll-padding-top` on <html> keeps the heading clear of the floating
      // nav here exactly as it would for a native jump.
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // A native jump updates the address bar; keep that so the section stays
      // linkable and the back button still works.
      history.pushState(null, '', href);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
