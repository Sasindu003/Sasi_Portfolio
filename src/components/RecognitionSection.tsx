import React from "react";
import { RECOGNITIONS } from "@/data/portfolio";
import { BlurReveal } from "./BlurReveal";

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="border-b border-white/10 bg-black py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
              <span className="inline-block h-px w-8 bg-white/25" />
              <span>Credentials</span>
              <span className="inline-block h-px w-8 bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
              Recognition & Certifications
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm text-[#858585]">
            Industry experience, leadership awards, and technical certifications
            supporting structured delivery.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {RECOGNITIONS.map((item, idx) => (
            <BlurReveal key={item.index} delayMs={idx * 70}>
              <div className="group grid grid-cols-1 items-center gap-4 py-6 px-2 md:grid-cols-12 hover:bg-[#121212]/70 transition-colors">
                <div className="md:col-span-1 font-mono-tech text-xs text-[#ff5900]">
                  {item.index}
                </div>
                <div className="md:col-span-5 font-display text-xl sm:text-2xl text-white">
                  {item.title}
                </div>
                <div className="md:col-span-4 text-sm text-[#858585] group-hover:text-[#d6d6d6] transition-colors">
                  {item.issuer}
                </div>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 font-mono-tech text-xs">
                  <span className="border border-white/15 px-2.5 py-1 text-[#858585]">
                    {item.category}
                  </span>
                  <span className="text-white">{item.year}</span>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
