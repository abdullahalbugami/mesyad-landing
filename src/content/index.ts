import { ar } from './ar';
import { en } from './en';
import type { Dict, Locale } from './types';

const DICTS: Record<Locale, Dict> = { ar, en };

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}

export * from './types';
export { SITE, whatsappHref } from './site';
