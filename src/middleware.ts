import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES } from '@/content/types';

/*
 * Every page lives under a locale segment, so `/` has nothing to render. Rather
 * than 404, read the browser's preference once and send it somewhere real.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const accepted = request.headers.get('accept-language') ?? '';
  const preferred = accepted.toLowerCase().startsWith('en') ? 'en' : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  /*
   * Skip the API, Next's internals, and anything with a file extension.
   * Matching on the dot rather than on a list of folders means a file dropped
   * into /public later — an OG image, a domain-verification txt — is served as
   * itself instead of being redirected into /ar and 404ing.
   */
  matcher: ['/((?!api|_next|.*\\.).*)'],
};
