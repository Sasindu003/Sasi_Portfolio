import React from "react";
import { ArrowDownRight } from "lucide-react";
import { HERO_CAPABILITIES, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[820px] lg:min-h-[900px] overflow-hidden border-b border-white/10 bg-black pt-16 architectural-grid"
    >
      {/* Right-aligned crimson-lit editorial visual (swap /images/hero-crimson.svg with your own photo anytime) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <img
          src="/images/hero-crimson.svg"
          alt="Crimson-lit editorial silhouette visual"
          className="h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto flex min-h-[calc(820px-4rem)] lg:min-h-[calc(900px-4rem)] max-w-[1440px] flex-col justify-between px-5 py-10 md:px-10 md:py-14">
        {/* Top Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#d6d6d6]">
            <span>{PROFILE.shortEyebrow}</span>
            <span className="inline-block h-px w-12 bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
          </div>
          <span className="font-mono-tech text-xs text-[#858585]">
            SLIIT · MALABE CAMPUS
          </span>
        </div>

        {/* Oversized Wordmark */}
        <div className="my-auto py-10">
          <h1 className="font-display text-[clamp(3.1rem,10vw,9.25rem)] font-semibold leading-[0.92] tracking-[-0.04em] wordmark-silver">
            {PROFILE.name}
          </h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-[#858585] leading-relaxed">
            {PROFILE.degree} · Research Assistant at{" "}
            <span className="text-white">Kantar</span>
          </p>
        </div>

        {/* Bottom Split Row: Headline + Numbered Capability List */}
        <div className="grid grid-cols-1 items-end gap-8 border-t border-white/10 pt-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.1] tracking-tight text-white max-w-xl">
              {PROFILE.heroHeadline}
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border border-[#700c18] bg-[#700c18]/80 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#ff5900] hover:border-[#ff5900] hover:text-black transition-all duration-300"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#d6d6d6] hover:border-white hover:text-white transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-l border-white/10 pl-0 sm:pl-6">
              {HERO_CAPABILITIES.map((cap) => (
                <li
                  key={cap.code}
                  className="flex items-center gap-2.5 text-xs md:text-sm text-[#d6d6d6]"
                >
                  <span className="font-mono-tech text-[11px] text-[#ff5900]">
                    {cap.code}
                  </span>
                  <span>{cap.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
