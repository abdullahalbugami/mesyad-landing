import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES } from '@/content/types';

/*
 * Every page lives under a locale segment, so `/` has nothing to render.
 *
 * It always lands on Arabic. Sniffing `accept-language` sounds friendlier, but
 * the audience is Saudi and plenty of them run their phone in English — that
 * reading sent local visitors to the English page, which is the wrong first
 * impression for an Arabic brand. English stays one tap away in the nav, and
 * `/en` is still a direct, shareable link.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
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
