"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "@/data/portfolio";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="border-b border-white/10 bg-black py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
              <span>Questions</span>
              <span className="inline-block h-px w-12 bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
              FAQs
            </h2>
            <p className="mt-4 text-sm text-[#858585] leading-relaxed">
              Quick answers about my academic background, internship availability, and
              technical focus areas.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left hover:text-[#ff5900] transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs text-[#858585]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-medium text-white">
                        {faq.question}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-[#d6d6d6]">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#ff5900]" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-9 pr-4 text-sm sm:text-base leading-relaxed text-[#858585]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
