'use client';

import { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE, whatsappHref } from '@/content/site';
import type { Dict, Locale } from '@/content/types';

/*
 * The end of the page, and the only place the brand's gold ground appears at
 * full strength. Everything above it is ivory with gold accents; arriving at a
 * solid gold band is what makes this feel like a destination rather than one
 * more section.
 *
 * The form posts to /api/contact, which emails the enquiry to the office.
 */

type Status = 'idle' | 'sending' | 'sent' | 'error';

const FIELD =
  'w-full rounded-2xl border border-ivory-line bg-ivory-card px-4 py-3.5 text-base text-ink ' +
  'placeholder:text-ink-muted/55 focus:border-gold focus:outline-none';

export function Contact({ dict, locale }: { dict: Dict; locale: Locale }) {
  const [status, setStatus] = useState<Status>('idle');
  const t = dict.contact;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');

    try {
      const payload = Object.fromEntries(new FormData(form));
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const channels = [
    { icon: MessageCircle, label: t.whatsapp, value: SITE.phoneDisplay, href: whatsappHref(dict.brand.name) },
    { icon: Phone, label: t.call, value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    { icon: Mail, label: t.email, value: SITE.email, href: `mailto:${SITE.email}` },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-gold text-ivory">
      <span aria-hidden="true" className="absolute inset-0 bg-arabesque-ivory opacity-[0.13]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading className="text-ivory" strokeClassName="text-ivory/70">
            {t.heading}
          </SectionHeading>
          <p className="mt-6 max-w-md text-base leading-[2] text-ivory/85 md:text-lg">{t.lead}</p>

          <p className="mt-10 text-sm text-ivory/70">{t.orReach}</p>
          <ul className="mt-4 space-y-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group flex items-center gap-3 text-ivory transition-opacity duration-200 hover:opacity-80"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ivory/35 transition-colors duration-300 group-hover:border-ivory">
                    <channel.icon className="size-4" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[0.78rem] text-ivory/65">{channel.label}</span>
                    <span dir="ltr" className="latin text-[0.95rem]">
                      {channel.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-card bg-ivory p-6 shadow-[0_28px_80px_-40px_rgba(21,15,7,0.65)] md:p-9">
          <form onSubmit={onSubmit} className="space-y-5">
            {/* Honeypot. Positioned off-screen rather than display:none, which
                the cruder bots know to skip, and kept out of the tab order and
                the accessibility tree so no real visitor ever meets it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-ink">
                  {t.nameLabel}
                </label>
                <input id="name" name="name" required maxLength={80} placeholder={t.namePlaceholder} className={FIELD} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm text-ink">
                  {t.phoneLabel}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  dir="ltr"
                  inputMode="tel"
                  maxLength={20}
                  placeholder={t.phonePlaceholder}
                  className={`${FIELD} text-start`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-ink">
                {t.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={1200}
                placeholder={t.messagePlaceholder}
                className={`${FIELD} resize-none`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button type="submit" variant="gold" disabled={status === 'sending'}>
                {status === 'sending' ? t.sending : t.submit}
              </Button>

              <p
                aria-live="polite"
                className={
                  status === 'error' ? 'text-sm text-red-700' : 'text-sm text-gold-deep'
                }
              >
                {status === 'sent' ? t.success : status === 'error' ? t.error : ''}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
