import { cn } from '@/lib/cn';

/*
 * A heading with the gold double-stroke beneath it. The stroke is deliberately
 * loose and slightly off-parallel — a ruled line would look like a border, and
 * this one should read as drawn.
 */

type SectionHeadingProps = {
  children: React.ReactNode;
  /** `center` for full-width section titles, `start` inside split layouts. */
  align?: 'start' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  /** Underline colour follows the text unless overridden. */
  strokeClassName?: string;
};

export function SectionHeading({
  children,
  align = 'start',
  as: Tag = 'h2',
  className,
  strokeClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn('relative inline-block', align === 'center' && 'mx-auto')}>
      <Tag className={cn('text-3xl md:text-4xl lg:text-[2.75rem]', className)}>{children}</Tag>
      <svg
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn('mt-3 h-3 w-full text-gold', strokeClassName)}
      >
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <path d="M3,7 C46,2 92,11 140,5 C166,2 186,7 197,4" />
          <path d="M28,13 C64,9 112,14 156,10" strokeWidth="2" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}
