import Image from 'next/image';
import { cn } from '@/lib/cn';

/*
 * The lockup: the square-kufic diamond, then the name over its counterpart in
 * the other script — the arrangement the printed identity uses. Two colourways,
 * because the mark is a solid shape and inverting it in CSS would flatten the
 * arabesque fill inside its bars, so each ground gets its own asset.
 */

/** Arabic must never take the Latin line's letter-spacing: tracking breaks the
    joins between letters and the word falls apart. */
const ARABIC = /[؀-ۿ]/;

type LogoProps = {
  name: string;
  /** Second line — the name in the other script. */
  sub: string;
  /** `ivory` for dark and gold grounds, `gold` for ivory grounds. */
  tone?: 'gold' | 'ivory';
  /** `stack` centres the mark above the name — used in the footer. */
  layout?: 'inline' | 'stack';
  className?: string;
  markClassName?: string;
  /** Hide the wordmark and keep the mark alone. */
  showText?: boolean;
  /** Only the nav lockup is above the fold and worth preloading. */
  priority?: boolean;
};

export function Logo({
  name,
  sub,
  tone = 'gold',
  layout = 'inline',
  className,
  markClassName,
  showText = true,
  priority = false,
}: LogoProps) {
  const subIsArabic = ARABIC.test(sub);

  return (
    <span
      className={cn(
        'flex items-center gap-3',
        layout === 'stack' && 'flex-col gap-4 text-center',
        className,
      )}
    >
      <Image
        src={tone === 'ivory' ? '/brand/mark-ivory.png' : '/brand/mark-gold.png'}
        alt=""
        width={516}
        height={519}
        priority={priority}
        className={cn('h-10 w-auto', markClassName)}
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'text-lg font-black',
              tone === 'ivory' ? 'text-ivory' : 'text-gold',
            )}
          >
            {name}
          </span>
          <span
            dir={subIsArabic ? 'rtl' : 'ltr'}
            className={cn(
              'mt-1 text-[0.68rem]',
              subIsArabic ? 'text-xs' : 'latin uppercase tracking-[0.14em]',
              tone === 'ivory' ? 'text-ivory/75' : 'text-gold/75',
            )}
          >
            {sub}
          </span>
        </span>
      )}
    </span>
  );
}
