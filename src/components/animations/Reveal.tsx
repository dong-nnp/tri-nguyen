'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'motion/react';

export function Reveal({ children, className, stagger = false }: { children: ReactNode; className?: string; stagger?: boolean }) {
  const element = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = element.current;
    if (!node || reduced || !('IntersectionObserver' in window)) return;

    let animations: ReturnType<typeof animate>[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const targets = stagger ? Array.from(node.children) : [node];
      animations = targets.map((target, index) => animate(
        target,
        { opacity: [0.72, 1], y: [10, 0] },
        { duration: 0.45, delay: Math.min(index, 5) * 0.045, ease: [0.22, 1, 0.36, 1] },
      ));
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [reduced, stagger]);

  return <div ref={element} className={className}>{children}</div>;
}
