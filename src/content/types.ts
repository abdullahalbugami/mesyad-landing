export const LOCALES = ['ar', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ar';

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Right-to-left is a property of the locale, not of any one component. */
export function dirOf(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export interface NavLink {
  /** Anchor id on the page, without the leading hash. */
  id: string;
  label: string;
}

export interface FeatureItem {
  title: string;
  body: string;
}

export interface ServiceCard {
  title: string;
  tags: string[];
  cta: string;
}

export interface Dict {
  meta: { title: string; description: string };
  /** `sub` is the lockup's second line: the name in the *other* script, which
      is how the printed identity sets it. Never the same string as `name`. */
  brand: { name: string; sub: string; tagline: string };
  nav: { links: NavLink[]; cta: string; switchTo: string; switchLabel: string };
  hero: { eyebrow: string; title: string; subtitle: string; cta: string; scroll: string };
  about: { heading: string; body: string[] };
  vision: { heading: string; body: string[] };
  services: { heading: string; lead: string; cards: ServiceCard[] };
  audiences: { heading: string; lead: string; items: FeatureItem[] };
  contact: {
    heading: string;
    lead: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    orReach: string;
    whatsapp: string;
    call: string;
    email: string;
  };
  footer: { tagline: string; rights: string; nav: string; follow: string };
}
