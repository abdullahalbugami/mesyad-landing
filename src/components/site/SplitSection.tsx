import { CornerBrackets } from '@/components/ui/CornerBrackets';
import { Frame } from '@/components/ui/Frame';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

/** ما تُرجعه `pick` من ملف الصور. */
type MediaSlot = { src: string; alt: string };

/*
 * Copy on one side, a pair of overlapping frames on the other. Consecutive
 * instances flip via `reverse`, and that alternation is the whole rhythm of the
 * page's middle — it is why the body does not feel like a stack of rows.
 */

type SplitSectionProps = {
  id: string;
  heading: string;
  body: string[];
  /** Puts the media on the reading-start side instead of the end. */
  reverse?: boolean;
  media?: { primary?: MediaSlot; secondary?: MediaSlot };
};

export function SplitSection({ id, heading, body, reverse, media }: SplitSectionProps) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div
        className={cn(
          'grid items-center gap-14 lg:grid-cols-2 lg:gap-16',
          reverse && 'lg:[&>*:first-child]:order-2',
        )}
      >
        <Reveal className="text-start">
          <SectionHeading>{heading}</SectionHeading>
          <div className="mt-6 space-y-5">
            {body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-[2] text-ink-muted md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          {/* The lower frame hangs past the grid cell, so the cell reserves the
              overhang instead of letting it collide with the next section. */}
          <div className="relative pb-[18%]">
            <CornerBrackets on={reverse ? 'tr-bl' : 'tl-br'} className="absolute inset-0" />
            <Frame
              {...media?.primary}
              sizes="(max-width: 1024px) 90vw, 44vw"
              className={cn('aspect-5/4 w-[88%]', reverse ? 'me-auto' : 'ms-auto')}
            />
            <Frame
              {...media?.secondary}
              tone="gold"
              sizes="(max-width: 1024px) 46vw, 22vw"
              className={cn(
                'absolute bottom-0 aspect-4/3 w-[48%] border-[6px] border-ivory',
                reverse ? 'end-0' : 'start-0',
              )}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
