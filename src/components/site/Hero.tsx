import { Arch } from '@/components/ui/Arch';
import { Button } from '@/components/ui/Button';
import { Frame } from '@/components/ui/Frame';
import { Wave } from '@/components/ui/Wave';
import { media, pick } from '@/content/media';
import type { Dict } from '@/content/types';

/*
 * The one dark band at the top of the page. The identity is gold-on-ivory with
 * no dark tone of its own, so this near-black is the site's own invention —
 * used exactly twice, here and in the footer, to bracket the ivory body.
 */
export function Hero({ dict }: { dict: Dict }) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-ivory">
      <span aria-hidden="true" className="absolute inset-0 bg-arabesque opacity-[0.07]" />
      {/* A slow gold bloom behind the subject keeps the flat black from
          reading as a void on wide screens. */}
      <span
        aria-hidden="true"
        className="absolute -top-1/4 start-[-10%] size-[70vw] max-w-3xl rounded-full bg-gold/12 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-28 pt-36 md:px-8 md:pb-40 md:pt-44 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-48">
        <div className="text-center lg:text-start">
          <p className="text-sm text-gold-bright md:text-base">{dict.hero.eyebrow}</p>

          <h1 className="mt-5 text-4xl leading-[1.15] md:text-6xl lg:text-[4.25rem]">
            {dict.hero.title}
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base text-ivory/75 md:text-lg lg:mx-0">
            {dict.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Button href="#contact" variant="gold">
              {dict.hero.cta}
            </Button>
            <a
              href="#services"
              className="rounded-full border border-ivory/25 px-6 py-3.5 text-[0.95rem] text-ivory/85 transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {dict.hero.scroll}
            </a>
          </div>
        </div>

        {/* The arch is sized off the wrapper and the photograph is inset within
            it, so the gold outline stays visible down both sides and the image
            breaks out through the arch's open foot. */}
        {/* Kept small on phones: at full width the arch alone runs past a
            phone screen and pushes the whole hero out of one view. */}
        <div className="relative mx-auto aspect-4/5 w-full max-w-[15rem] sm:max-w-xs lg:max-w-md">
          <Arch className="absolute inset-0 size-full" />
          <Frame
            {...pick(media.hero, 0)}
            tone="gold"
            /* The one image above the fold, so it loads eagerly rather than
               waiting its turn behind the rest of the page. */
            priority
            sizes="(max-width: 1024px) 70vw, 32vw"
            /* An oversized top radius is clamped by the browser to half the
               width, so the crown always matches the arch at any size. */
            className="absolute inset-x-[14%] -bottom-[5%] top-[11%] rounded-t-[999px] rounded-b-frame"
          />
        </div>
      </div>

      <Wave direction="down" className="absolute inset-x-0 bottom-0 text-ivory" />
    </section>
  );
}
