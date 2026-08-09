/*
 * Contact details and social handles — the only values on the site that are
 * neither design nor copy, kept in one place so they can be corrected without
 * touching either language file.
 *
 * PLACEHOLDER: phone, email and domain were read off the business-card mockup
 * in the identity PDF. Confirm them before the site goes live.
 */
export const SITE = {
  domain: 'mesyad.com',
  url: 'https://mesyad.com',
  email: 'info@mesyad.com',
  /** E.164, used for tel: and wa.me links. */
  phone: '+966553670060',
  /** Pre-formatted for display; Arabic-indic digits are deliberately avoided
      so the number stays scannable in both directions. */
  phoneDisplay: '966 55 367 0060',
  socials: [
    { name: 'X', href: 'https://x.com/', icon: 'x' },
    { name: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
    { name: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
    { name: 'WhatsApp', href: 'https://wa.me/966553670060', icon: 'whatsapp' },
  ],
} as const;

/** Opens WhatsApp with a locale-appropriate first line already typed. */
export function whatsappHref(message: string): string {
  const digits = SITE.phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
