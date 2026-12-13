import React from "react";
import {
  AWARD_HIGHLIGHT,
  EXPERIENCE_HIGHLIGHT,
  OTHER_CERTIFICATIONS_AND_WORKSHOPS,
  UOM_CERTIFICATIONS,
} from "@/data/portfolio";
import { BlurReveal } from "./BlurReveal";

export function RecognitionSection() {
  const allCertifications = [
    ...UOM_CERTIFICATIONS,
    ...OTHER_CERTIFICATIONS_AND_WORKSHOPS,
  ];

  return (
    <section
      id="recognition"
      className="border-b border-white/10 bg-black py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
              <span className="inline-block h-px w-8 bg-white/25" />
              <span>Credentials</span>
              <span className="inline-block h-px w-8 bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-white">
              Recognition &amp; Certifications
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm text-[#858585]">
            Industry experience, leadership awards, and verified certifications
            &amp; workshops.
          </p>
        </div>

        {/* PART 01: Research Assistant & Awardee (Compact Row Style) */}
        <div className="mb-12">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff5900]">
              Part 01 · Experience &amp; Leadership
            </p>
            <span className="font-mono-tech text-[11px] text-[#4f5052]">
              02 HIGHLIGHTS
            </span>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            <BlurReveal delayMs={40}>
              <div className="group grid grid-cols-1 items-start gap-3 py-4 px-2 md:grid-cols-12 md:items-center hover:bg-[#121212]/70 transition-colors">
                <div className="md:col-span-1 font-mono-tech text-xs text-[#ff5900]">
                  {EXPERIENCE_HIGHLIGHT.index}
                </div>
                <div className="md:col-span-4">
                  <p className="font-display text-lg sm:text-xl text-white">
                    {EXPERIENCE_HIGHLIGHT.role} · {EXPERIENCE_HIGHLIGHT.organization}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#858585]">
                    {EXPERIENCE_HIGHLIGHT.mode}
                  </p>
                </div>
                <div className="md:col-span-5 text-xs sm:text-sm text-[#858585] group-hover:text-[#d6d6d6] transition-colors">
                  {EXPERIENCE_HIGHLIGHT.highlights[0]}
                </div>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2 font-mono-tech text-xs">
                  <span className="border border-white/15 px-2.5 py-0.5 text-[#858585]">
                    Experience
                  </span>
                  <span className="text-white whitespace-nowrap">
                    {EXPERIENCE_HIGHLIGHT.period}
                  </span>
                </div>
              </div>
            </BlurReveal>

            <BlurReveal delayMs={90}>
              <div className="group grid grid-cols-1 items-start gap-3 py-4 px-2 md:grid-cols-12 md:items-center hover:bg-[#121212]/70 transition-colors">
                <div className="md:col-span-1 font-mono-tech text-xs text-[#ff5900]">
                  {AWARD_HIGHLIGHT.index}
                </div>
                <div className="md:col-span-4">
                  <p className="font-display text-lg sm:text-xl text-white">
                    {AWARD_HIGHLIGHT.title}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#ff5900]">
                    {AWARD_HIGHLIGHT.distinction}
                  </p>
                </div>
                <div className="md:col-span-5 text-xs sm:text-sm text-[#858585] group-hover:text-[#d6d6d6] transition-colors">
                  {AWARD_HIGHLIGHT.description}
                </div>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2 font-mono-tech text-xs">
                  <span className="border border-white/15 px-2.5 py-0.5 text-[#858585]">
                    Award
                  </span>
                  <span className="text-white">{AWARD_HIGHLIGHT.category}</span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>

        {/* PART 02: Certifications & Workshops (Compact Row Style) */}
        <div id="certifications" className="scroll-mt-24">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff5900]">
              Part 02 · Certifications &amp; Workshops
            </p>
            <span className="font-mono-tech text-[11px] text-[#4f5052]">
              08 CREDENTIALS
            </span>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {allCertifications.map((item, idx) => (
              <BlurReveal key={item.index} delayMs={idx * 35}>
                <div className="group grid grid-cols-1 items-center gap-2 py-3.5 px-2 md:grid-cols-12 hover:bg-[#121212]/70 transition-colors">
                  <div className="md:col-span-1 font-mono-tech text-xs text-[#ff5900]">
                    {item.index}
                  </div>
                  <div className="md:col-span-5 font-display text-base sm:text-lg text-white">
                    {item.title}
                  </div>
                  <div className="md:col-span-4 text-xs sm:text-sm text-[#858585] group-hover:text-[#d6d6d6] transition-colors">
                    {item.issuer}
                  </div>
                  <div className="md:col-span-2 flex items-center justify-start md:justify-end font-mono-tech text-xs">
                    <span className="border border-white/15 px-2.5 py-0.5 text-[#858585]">
                      {item.category}
                    </span>
                  </div>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
