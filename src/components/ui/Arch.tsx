import { cn } from '@/lib/cn';

/*
 * The gold arch that sits behind the hero subject. It is an outline, open at
 * the foot, so the photograph can break out of it — the frame suggests a
 * doorway rather than containing the image.
 */
export function Arch({ className }: { className?: string }) {
  return (
    /* The viewBox matches the 4:5 wrapper it is given, so `meet` fills the box
       exactly instead of leaving slack down one axis. */
    <svg
      viewBox="0 0 320 400"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={cn('text-gold', className)}
    >
      <path
        d="M8 400 L8 160 A152 152 0 0 1 312 160 L312 400"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
