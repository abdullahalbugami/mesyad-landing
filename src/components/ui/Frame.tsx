import Image from 'next/image';
import { cn } from '@/lib/cn';

/*
 * A rounded media slot. Until real photography exists it renders a branded
 * panel rather than a grey box, so the collages read as designed instead of
 * unfinished. Passing `src` swaps in the photograph with no layout change.
 */

type FrameProps = {
  /** Path under /public, e.g. `/media/tower.jpg`. */
  src?: string;
  alt?: string;
  className?: string;
  /** Sizes hint for the responsive image; ignored by the placeholder. */
  sizes?: string;
  priority?: boolean;
  tone?: 'gold' | 'ivory';
  /** Extra classes on the photograph itself — used to undo a parent rotation. */
  imageClassName?: string;
};

const TONES = {
  gold: 'bg-gold text-ivory',
  ivory: 'bg-gold-wash text-gold',
} as const;

export function Frame({
  src,
  alt = '',
  className,
  sizes = '(max-width: 768px) 90vw, 40vw',
  priority,
  tone = 'ivory',
  imageClassName,
}: FrameProps) {
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-frame shadow-[0_18px_50px_-24px_rgba(34,26,14,0.45)]',
        !src && TONES[tone],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', imageClassName)}
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-0',
              tone === 'gold' ? 'bg-arabesque-ivory opacity-25' : 'bg-arabesque opacity-30',
            )}
          />
          {/* The mark, rotated back to a square, reads as a watermark rather
              than a logo placement. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center opacity-[0.18]"
          >
            <span className="size-[38%] rotate-45 border-[3px] border-current" />
          </span>
        </>
      )}
    </div>
  );
}
