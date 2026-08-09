import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { getDict } from '@/content';
import { SITE } from '@/content/site';
import { dirOf, isLocale, LOCALES } from '@/content/types';
import '../globals.css';

/*
 * There is no `app/layout.tsx`: every route lives under `[locale]`, so this is
 * the root layout. That is what lets `lang` and `dir` be set from the segment
 * itself rather than patched in on the client after hydration.
 */

const display = localFont({
  src: [
    { path: '../../fonts/mesyad-display-bold.woff2', weight: '700', style: 'normal' },
    { path: '../../fonts/mesyad-display-black.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-mesyad-display',
  display: 'swap',
  // The family covers Arabic and Latin, so one fallback list serves both.
  fallback: ['Times New Roman', 'serif'],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#221a0e',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDict(locale);

  return {
    metadataBase: new URL(SITE.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: '/ar', en: '/en' },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      url: `${SITE.url}/${locale}`,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: dict.brand.name,
    },
    // The tab icon comes from `icon.png` beside this file — Next wires it up.
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    /* `data-scroll-behavior` tells Next the smooth scrolling in globals.css is
       intentional, so it stops warning and keeps its own hop on navigation. */
    <html
      lang={locale}
      dir={dirOf(locale)}
      data-scroll-behavior="smooth"
      className={display.variable}
    >
      <body>{children}</body>
    </html>
  );
}
