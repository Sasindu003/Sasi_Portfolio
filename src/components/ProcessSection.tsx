import React from "react";
import { PROCESS_STEPS } from "@/data/portfolio";
import { BlurReveal } from "./BlurReveal";
import { CornerFrame } from "./CornerFrame";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-white/10 bg-black py-20 md:py-28 architectural-grid"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
            <span>Process</span>
            <span className="inline-block h-px w-12 bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
            How I Work
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROCESS_STEPS.map((item, idx) => (
            <BlurReveal key={item.step} delayMs={idx * 90}>
              <CornerFrame className="flex h-full flex-col justify-between p-7 md:p-9 hover:bg-[#121212]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff5900]">
                      Stage {item.step}
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-display text-5xl sm:text-6xl font-semibold leading-none text-[#4f5052]/55 select-none">
                    {item.step}
                  </span>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
                  <p className="text-sm sm:text-base font-medium text-[#d6d6d6]">
                    {item.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#858585]">
                    {item.details}
                  </p>
                </div>
              </CornerFrame>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
