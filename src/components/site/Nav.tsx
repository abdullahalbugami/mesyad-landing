'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/cn';
import type { Dict, Locale } from '@/content/types';

/*
 * A floating pill rather than a full-width bar: it keeps the ivory ground
 * visible down both margins, which is what stops the page reading as a
 * template. It gains a border and a shadow once the hero scrolls under it.
 */

type NavProps = { dict: Dict; locale: Locale };

export function Nav({ dict, locale }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const other: Locale = locale === 'ar' ? 'en' : 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A menu left open while the viewport grows would strand the panel on screen.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-300 md:px-5',
          scrolled
            ? 'border border-ivory-line bg-ivory-card/92 shadow-[0_10px_40px_-22px_rgba(34,26,14,0.55)] backdrop-blur-md'
            : 'border border-transparent bg-ivory-card/80 backdrop-blur-sm',
        )}
      >
        <Link href={`/${locale}`} aria-label={dict.brand.name} className="shrink-0">
          <Logo
            name={dict.brand.name}
            sub={dict.brand.sub}
            tone="gold"
            priority
            markClassName="h-9 w-auto"
            className="[&_span]:whitespace-nowrap"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {dict.nav.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="relative text-[0.95rem] text-ink transition-colors duration-200 hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`/${other}`}
            aria-label={dict.nav.switchLabel}
            className="latin grid size-9 place-items-center rounded-full border border-ivory-line text-xs text-ink transition-colors duration-200 hover:border-gold hover:text-gold"
          >
            {dict.nav.switchTo}
          </Link>

          <a
            href="#contact"
            className="hidden rounded-full bg-night px-5 py-2.5 text-[0.95rem] text-ivory transition-colors duration-300 hover:bg-gold sm:inline-block"
          >
            {dict.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={dict.nav.cta}
            className="grid size-9 place-items-center rounded-full border border-ivory-line text-ink lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl rounded-3xl border border-ivory-line bg-ivory-card/97 p-4 shadow-[0_16px_50px_-26px_rgba(34,26,14,0.6)] backdrop-blur-md lg:hidden"
      >
        <ul className="flex flex-col">
          {dict.nav.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block border-b border-ivory-line py-3 text-ink transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block py-3 text-gold"
            >
              {dict.nav.cta}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
