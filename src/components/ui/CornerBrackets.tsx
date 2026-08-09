import { cn } from '@/lib/cn';

/*
 * Two gold L-brackets set on opposite corners. They frame a block without
 * boxing it in — a full border would close the composition, and this identity
 * is built on open geometry.
 */

type CornerBracketsProps = {
  /** Which diagonal the pair sits on. */
  on?: 'tl-br' | 'tr-bl';
  className?: string;
};

const BRACKET = 'absolute size-14 border-gold/70 md:size-20';

const PAIRS = {
  'tl-br': [
    '-top-3 -left-3 border-t-[3px] border-l-[3px] rounded-tl-2xl',
    '-bottom-3 -right-3 border-b-[3px] border-r-[3px] rounded-br-2xl',
  ],
  'tr-bl': [
    '-top-3 -right-3 border-t-[3px] border-r-[3px] rounded-tr-2xl',
    '-bottom-3 -left-3 border-b-[3px] border-l-[3px] rounded-bl-2xl',
  ],
} as const;

export function CornerBrackets({ on = 'tl-br', className }: CornerBracketsProps) {
  const [first, second] = PAIRS[on];

  return (
    <span aria-hidden="true" className={cn('pointer-events-none', className)}>
      <span className={cn(BRACKET, first)} />
      <span className={cn(BRACKET, second)} />
    </span>
  );
}
