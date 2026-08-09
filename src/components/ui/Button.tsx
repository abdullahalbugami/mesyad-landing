import Link from 'next/link';
import { cn } from '@/lib/cn';

/*
 * The pill button: label, then a filled disc carrying an arrow at the trailing
 * edge. The disc is what makes it read as a *call* rather than a link, and it
 * sits at the end of the reading direction, so RTL and LTR both point forward.
 */

const VARIANTS = {
  gold: 'bg-gold text-ivory hover:bg-gold-deep',
  ivory: 'bg-ivory-card text-night hover:bg-white',
  night: 'bg-night text-ivory hover:bg-night-soft',
  outline: 'border-2 border-gold text-gold hover:bg-gold hover:text-ivory',
} as const;

const DISCS = {
  gold: 'bg-ivory/95 text-gold',
  ivory: 'bg-gold text-ivory',
  night: 'bg-gold text-ivory',
  outline: 'bg-gold/15 text-current',
} as const;

type Variant = keyof typeof VARIANTS;

type ButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  /** Renders an <a>/<Link>; omit for a real <button>. */
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  /** Drops the arrow disc — for form submits where the label carries it. */
  bare?: boolean;
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      /* Drawn pointing left for Arabic; mirrored for Latin so it always leads
         away from the text rather than back into it. */
      className="size-4 ltr:-scale-x-100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function Button({
  children,
  variant = 'gold',
  className,
  href,
  type = 'button',
  disabled,
  bare,
}: ButtonProps) {
  const inner = (
    <>
      <span className="pt-0.5">{children}</span>
      {!bare && (
        <span
          className={cn(
            'grid size-9 place-items-center rounded-full transition-transform duration-300',
            'group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5',
            DISCS[variant],
          )}
        >
          <Arrow />
        </span>
      )}
    </>
  );

  const classes = cn(
    'group inline-flex items-center gap-3 rounded-full text-base leading-none transition-colors duration-300',
    bare ? 'px-7 py-4' : 'ps-7 pe-2 py-2',
    'disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    className,
  );

  if (href) {
    const external = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}
