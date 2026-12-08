"use client";

import React, { useEffect, useRef, useState } from "react";

interface OdometerCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

/**
 * Animated counter triggered when scrolled into view.
 */
export function OdometerCounter({
  target,
  suffix = "",
  durationMs = 1100,
}: OdometerCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, durationMs]);

  const padded = target < 10 ? String(count).padStart(2, "0") : String(count);

  return (
    <span ref={ref} className="tabular-nums">
      {padded}
      {suffix}
    </span>
  );
}
