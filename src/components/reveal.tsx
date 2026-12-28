"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fades its content up the first time it scrolls into view (styles: .reveal in the global CSS).
 * It is only hidden once this script runs, so the content always shows without JavaScript,
 * and visitors who prefer reduced motion see no animation.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen or scrolled past (e.g. a reload halfway down): leave it as it is.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also when a menu link jumps straight past it.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
