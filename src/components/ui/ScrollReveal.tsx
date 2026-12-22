"use client";

import { useEffect, useRef, useState, ReactNode, ElementType } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Which .fill-reveal-* target colour variant to use once revealed. */
  variant?: "default" | "gold" | "cream";
}

/**
 * Wraps a heading (or any element) with the muted → brand-colour "fill"
 * reveal used throughout the Aarya-inspired design: text starts muted and
 * fills in to its real colour once scrolled into view. Pair with the
 * `.fill-reveal` / `.fill-reveal-gold` / `.fill-reveal-cream` CSS classes
 * defined in globals.css.
 */
export default function ScrollReveal({
  children,
  as: Component = "div",
  className = "",
  variant = "default",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant === "default" ? "fill-reveal" : `fill-reveal fill-reveal-${variant}`;

  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`${variantClass} ${isRevealed ? "is-revealed" : ""} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
