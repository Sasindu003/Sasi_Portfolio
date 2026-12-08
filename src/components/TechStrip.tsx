import React from "react";
import { TECH_STACK_STRIP } from "@/data/portfolio";

export function TechStrip() {
  return (
    <section className="border-b border-white/10 bg-black py-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#858585]">
          <span className="flex items-center gap-2">
            <span>Core Stack & Infrastructure</span>
            <span className="font-mono-tech text-[#ff5900]">(01)</span>
          </span>
          <span className="hidden sm:inline font-mono-tech text-[#4f5052]">
            WEB · BACKEND · DATA · CLOUD
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 border-t border-l border-white/10">
          {TECH_STACK_STRIP.map((tech) => (
            <div
              key={tech}
              className="flex h-16 items-center justify-center border-r border-b border-white/10 bg-[#121212]/40 px-3 text-center text-xs font-medium tracking-wide text-[#d6d6d6] hover:bg-[#121212] hover:text-white transition-colors"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
