import { Logo } from '@/components/ui/Logo';
import { SocialIcon, type SocialName } from '@/components/ui/SocialIcon';
import { Wave } from '@/components/ui/Wave';
import { SITE } from '@/content/site';
import type { Dict } from '@/content/types';

/*
 * The closing dark band. Its wave is anchored above the footer rather than
 * inside the gold section, so the two never fight over a shared edge and no
 * hairline shows at fractional zoom levels.
 */
export function Footer({ dict }: { dict: Dict }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-night text-ivory">
      <Wave direction="up" className="absolute inset-x-0 bottom-full text-night" />
      <span aria-hidden="true" className="absolute inset-0 bg-arabesque opacity-[0.06]" />

      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-16 md:px-8 md:pt-20">
        <div className="flex flex-col items-center text-center">
          <Logo
            name={dict.brand.name}
            sub={dict.brand.sub}
            tone="ivory"
            layout="stack"
            markClassName="h-16 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm text-ivory/60">{dict.footer.tagline}</p>

          <nav aria-label={dict.footer.nav} className="mt-8">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
              {dict.nav.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-ivory/75 transition-colors duration-200 hover:text-gold-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-sm text-ivory/75 transition-colors duration-200 hover:text-gold-bright"
                >
                  {dict.nav.cta}
                </a>
              </li>
            </ul>
          </nav>

          <ul aria-label={dict.footer.follow} className="mt-8 flex items-center gap-3">
            {SITE.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="grid size-10 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors duration-300 hover:border-gold hover:text-gold-bright"
                >
                  <SocialIcon name={social.icon as SocialName} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-ivory/12 pt-6 text-center text-xs text-ivory/45 sm:flex-row sm:justify-between sm:text-start">
          <p>
            © {year} {dict.brand.name} — {dict.footer.rights}
          </p>
          <a
            href={SITE.url}
            dir="ltr"
            className="latin transition-colors duration-200 hover:text-gold-bright"
          >
            {SITE.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
