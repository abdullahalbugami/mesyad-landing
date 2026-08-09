import { cn } from '@/lib/cn';

/*
 * The organic divider that separates the dark bands from the ivory page. It is
 * one asymmetric curve reused in two orientations — symmetry here would read as
 * a decorative swoosh rather than a deliberate edge.
 */

type WaveProps = {
  /** `down` fills the bottom of a dark band; `up` caps the top of one. */
  direction: 'down' | 'up';
  className?: string;
};

/* Both shapes fill downward to the box's bottom edge, so the wave always joins
   the band that follows it and never leaves a hairline gap. */
const PATHS = {
  down: 'M0,84 C220,142 380,26 640,56 C880,84 1104,152 1440,90 L1440,140 L0,140 Z',
  up: 'M0,60 C264,-8 420,102 700,78 C960,56 1180,-12 1440,46 L1440,140 L0,140 Z',
} as const;

export function Wave({ direction, className }: WaveProps) {
  return (
    <svg
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('pointer-events-none block h-[7vw] min-h-[44px] w-full', className)}
    >
      <path d={PATHS[direction]} fill="currentColor" />
    </svg>
  );
}
