import { Frame } from '@/components/ui/Frame';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { media, pick } from '@/content/media';
import type { Dict } from '@/content/types';

/*
 * The proof section. Its mosaic is a 3×3 grid turned 45°, which rhymes with the
 * diamond of the logo mark — the one place on the page where the identity's
 * geometry drives the layout rather than decorating it.
 */

const TILES = Array.from({ length: 9 }, (_, i) => i);

export function Audiences({ dict }: { dict: Dict }) {
  return (
    <section id="audiences" className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <Reveal className="lg:order-2">
          <SectionHeading>{dict.audiences.heading}</SectionHeading>
          <p className="mt-6 text-base text-ink-muted md:text-lg">{dict.audiences.lead}</p>

          <ul className="mt-8 space-y-6">
            {dict.audiences.items.map((item) => (
              <li key={item.title} className="border-s-[3px] border-gold/35 ps-5">
                <h3 className="text-lg text-gold md:text-xl">{item.title}</h3>
                <p className="mt-2 text-base leading-[1.95] text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:order-1">
          {/* Rotating the grid rather than each tile keeps the gutters square to
              one another, so the diamond reads as one object. */}
          <div className="relative mx-auto aspect-square w-[86%] max-w-lg">
            <div className="absolute inset-[13%] grid rotate-45 grid-cols-3 gap-2.5">
              {TILES.map((i) => (
                <Frame
                  key={i}
                  {...pick(media.audiences, i)}
                  tone={i % 3 === 1 ? 'gold' : 'ivory'}
                  sizes="(max-width: 1024px) 26vw, 13vw"
                  className="aspect-square rounded-xl border-4 border-ivory shadow-none"
                  /* The grid is rotated, so the photograph rides along with it.
                     Undo the rotation on the image and scale past √2 so the
                     upright crop still covers the diamond's corners — a tilted
                     horizon reads as a mistake, not as art direction. */
                  imageClassName="-rotate-45 scale-150"
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
