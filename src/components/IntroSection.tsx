import React from "react";
import { INTRO_STATEMENTS, INTRO_STATS, PROFILE } from "@/data/portfolio";
import { BlurReveal } from "./BlurReveal";
import { CornerFrame } from "./CornerFrame";
import { OdometerCounter } from "./OdometerCounter";

export function IntroSection() {
  return (
    <section className="border-b border-white/10 bg-black py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Eyebrow & Education Note */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
                <span>About Sasindu</span>
                <span className="inline-block h-px w-10 bg-white/25" />
              </div>

              <div className="mt-8 border-l border-white/15 pl-4 text-xs leading-relaxed text-[#858585] space-y-2">
                <p className="text-[#d6d6d6] font-medium">{PROFILE.university}</p>
                <p>{PROFILE.secondaryEducation}</p>
                <p className="font-mono-tech text-[11px] text-[#ff5900]">
                  {PROFILE.languages.join(" · ")}
                </p>
              </div>
            </div>

            <CornerFrame className="p-4 max-w-xs">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                <span>Current Role</span>
                <span className="text-[#ff5900]">2025 – Present</span>
              </div>
              <p className="mt-2 font-display text-base text-white">
                Research Assistant · Kantar
              </p>
              <p className="mt-1 text-xs text-[#858585]">
                Auditing quantitative & qualitative datasets, flagging anomalies, and
                delivering structured client-ready records.
              </p>
            </CornerFrame>
          </div>

          {/* Right Manifesto + Rolling Stats */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-12">
            <div className="space-y-6">
              {INTRO_STATEMENTS.map((statement, idx) => (
                <BlurReveal key={idx} delayMs={idx * 140}>
                  <p
                    className={`font-display leading-[1.2] tracking-tight ${
                      idx === 0
                        ? "text-2xl sm:text-4xl md:text-[2.65rem] text-white"
                        : "text-xl sm:text-2xl md:text-3xl text-[#858585]"
                    }`}
                  >
                    {statement}
                  </p>
                </BlurReveal>
              ))}
            </div>

            {/* 3 Rolling Odometer Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {INTRO_STATS.map((stat) => (
                <CornerFrame key={stat.label} className="p-6">
                  <div className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-white">
                    <OdometerCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#858585]">
                    {stat.label}
                  </p>
                </CornerFrame>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
