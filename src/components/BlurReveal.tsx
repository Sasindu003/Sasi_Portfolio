"use client";

import React, { useEffect, useRef, useState } from "react";

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Scroll-triggered blur-to-sharp text/element reveal.
 */
export function BlurReveal({
  children,
  className = "",
  delayMs = 0,
}: BlurRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`blur-reveal ${
        visible ? "blur-reveal-visible" : "blur-reveal-hidden"
      } ${className}`}
    >
      {children}
    </div>
  );
}
