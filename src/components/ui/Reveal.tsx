'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/*
 * A short fade-and-rise as a block enters the viewport. Deliberately small:
 * eight pixels and 700ms. Anything larger turns a corporate page into a
 * showreel. Honours prefers-reduced-motion by rendering the end state outright.
 */

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger within a group, in milliseconds. */
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-out',
        shown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
