"use client";

import React, { useState } from "react";
import { SERVICES } from "@/data/portfolio";
import { CornerFrame } from "./CornerFrame";

export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section id="services" className="border-b border-white/10 bg-black py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-14 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
            <span>Capabilities</span>
            <span className="inline-block h-px w-12 bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
            Services & Skills
          </h2>
        </div>

        {/* Interactive 6-item list + Corner-bracketed Preview Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`group flex w-full items-center justify-between px-4 py-5 text-left transition-colors cursor-pointer ${
                    isActive ? "bg-[#121212]" : "hover:bg-[#121212]/60"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono-tech text-xs transition-colors ${
                        isActive
                          ? "text-[#ff5900]"
                          : "text-[#4f5052] group-hover:text-[#858585]"
                      }`}
                    >
                      {service.code}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl font-medium transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[#858585] group-hover:text-[#d6d6d6]"
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-[#ff5900]" : "bg-white/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <CornerFrame active className="overflow-hidden">
              {/* Atmospheric Crimson Showcase Header */}
              <div
                className="relative flex h-44 flex-col justify-between border-b border-white/10 p-6 md:p-8"
                style={{
                  background:
                    "radial-gradient(circle at 85% 25%, rgba(112, 12, 24, 0.78), rgba(18, 18, 18, 0.95) 68%)",
                }}
              >
                <div className="flex items-center justify-between font-mono-tech text-xs text-[#d6d6d6]">
                  <span>CAPABILITY {activeService.code}</span>
                  <span className="text-[#ff5900]">ACTIVE MODULE</span>
                </div>
                <h3 className="font-display text-3xl font-medium text-white">
                  {activeService.title}
                </h3>
              </div>

              {/* Description & Tool Tags */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="text-sm sm:text-base leading-relaxed text-[#d6d6d6]">
                  {activeService.description}
                </p>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#858585]">
                    Core Deliverables
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#d6d6d6]"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#ff5900]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {activeService.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/15 bg-black px-3 py-1 font-mono-tech text-xs text-[#d6d6d6]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </CornerFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
