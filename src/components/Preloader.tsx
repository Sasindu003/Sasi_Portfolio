"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function Preloader() {
  const [progress, setProgress] = useState(1);
  const [closing, setClosing] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const update = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const value = Math.max(1, Math.floor(ratio * 100));
      setProgress(value);

      if (ratio < 1) {
        rafId = requestAnimationFrame(update);
      } else {
        setClosing(true);
        setTimeout(() => setDone(true), 420);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden={closing}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-black p-6 md:p-10 transition-opacity duration-400 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#858585]">
        <span>{PROFILE.name}</span>
        <span className="font-mono-tech">PORTFOLIO / 2026</span>
      </div>

      <div className="flex items-end justify-between border-t border-white/10 pt-6">
        <span className="text-xs uppercase tracking-[0.2em] text-[#858585]">
          Initializing Experience
        </span>
        <span className="font-display text-6xl sm:text-8xl font-medium tracking-tight tabular-nums text-white">
          {String(progress).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
