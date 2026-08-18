import { Button } from '@/components/ui/Button';
import { CornerBrackets } from '@/components/ui/CornerBrackets';
import { Frame } from '@/components/ui/Frame';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { media, pick } from '@/content/media';
import type { Dict, ServiceCard } from '@/content/types';

/*
 * Each service is a card of dark tag pills against a scattered photo collage.
 * The tags do the real work: a visitor scanning for one specific job — rent
 * collection, valuation — finds the word itself rather than a paragraph that
 * implies it.
 */

/*
 * Four frames at fixed offsets. The widths deliberately sum past 100% so the
 * frames overlap — separated only by their ivory borders, which is what makes
 * the group read as a stack of photographs rather than a four-cell grid.
 */
const COLLAGE = [
  'start-0 top-[2%] w-[56%] aspect-4/3',
  'end-0 top-[12%] w-[44%] aspect-3/4',
  'start-[10%] bottom-0 w-[50%] aspect-3/2',
  'end-[3%] bottom-[3%] w-[34%] aspect-square',
] as const;

function ServiceBlock({ card, flip, index }: { card: ServiceCard; flip: boolean; index: number }) {
  return (
    <Reveal delay={index * 100}>
      <div className="relative rounded-card bg-ivory-card px-6 py-10 shadow-[0_24px_70px_-40px_rgba(34,26,14,0.5)] md:px-12 md:py-14">
        <CornerBrackets on={flip ? 'tr-bl' : 'tl-br'} className="absolute inset-0" />

        <div
          className={cn(
            'grid items-center gap-12 lg:grid-cols-2 lg:gap-14',
            flip && 'lg:[&>*:first-child]:order-2',
          )}
        >
          <div>
            <h3 className="text-2xl md:text-3xl">{card.title}</h3>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {card.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-night px-4 py-2 text-[0.82rem] text-ivory transition-colors duration-300 hover:bg-gold md:text-sm"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="#contact" variant="gold">
                {card.cta}
              </Button>
            </div>
          </div>

          <div className="relative aspect-4/3 w-full">
            {COLLAGE.map((position, i) => (
              <Frame
                key={position}
                {...pick(media.services[index], i)}
                tone={i % 2 === 0 ? 'ivory' : 'gold'}
                sizes="(max-width: 1024px) 45vw, 22vw"
                className={cn('absolute border-4 border-ivory-card', position)}
              />
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Services({ dict }: { dict: Dict }) {
  return (
    <section id="services" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="text-center">
          <SectionHeading align="center">{dict.services.heading}</SectionHeading>
          <p className="mx-auto mt-6 max-w-xl text-base text-ink-muted md:text-lg">
            {dict.services.lead}
          </p>
        </Reveal>

        <div className="mt-14 space-y-10 md:mt-20 md:space-y-14">
          {dict.services.cards.map((card, i) => (
            <ServiceBlock key={card.title} card={card} flip={i % 2 === 1} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
