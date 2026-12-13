"use client";

import React, { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { index: "01", label: "Home", href: "#top" },
  { index: "02", label: "Work", href: "#work" },
  { index: "03", label: "Capabilities", href: "#services" },
  { index: "04", label: "Experience & Awards", href: "#recognition" },
  { index: "05", label: "Certifications & Workshops", href: "#certifications" },
  { index: "06", label: "Process", href: "#process" },
  { index: "07", label: "FAQs", href: "#faqs" },
  { index: "08", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="font-display text-base md:text-lg font-medium tracking-tight text-white hover:text-[#ff5900] transition-colors"
          >
            {PROFILE.name}
          </a>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#d6d6d6] hover:text-[#ff5900] transition-colors"
            >
              <span>Available for Internships</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 flex-col items-end justify-center gap-1.5 text-white hover:text-[#ff5900] transition-colors cursor-pointer"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <>
                  <span className="block h-px w-7 bg-current" />
                  <span className="block h-px w-5 bg-current" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-width Editorial Navigation Drawer */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black/95 pt-16 backdrop-blur-xl">
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 border-x border-white/10">
            {/* Left Navigation Links */}
            <div className="flex flex-col justify-between p-6 md:p-12 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="space-y-1">
                <p className="mb-6 text-xs uppercase tracking-[0.22em] text-[#858585]">
                  Navigation
                </p>
                <nav className="flex flex-col">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between border-b border-white/10 py-3.5 text-2xl sm:text-4xl font-display font-medium tracking-tight text-[#d6d6d6] hover:text-white transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs text-[#858585] group-hover:text-[#ff5900] transition-colors">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#4f5052] group-hover:text-[#ff5900] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4">
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#d6d6d6] hover:border-[#ff5900] hover:text-white transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#d6d6d6] hover:border-[#ff5900] hover:text-white transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#d6d6d6] hover:border-[#ff5900] hover:text-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                </div>
                <span className="text-xs text-[#858585]">
                  © {new Date().getFullYear()} {PROFILE.name}
                </span>
              </div>
            </div>

            {/* Right Crimson Studio Panel */}
            <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-end overflow-hidden bg-black p-12">
              <img
                src="images/hero-crimson.svg"
                alt="Editorial crimson light visual"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              />
              <div className="relative z-10 border border-white/15 bg-black/70 p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.2em] text-[#ff5900]">
                  Current Focus
                </p>
                <p className="mt-2 font-display text-xl text-white">
                  {PROFILE.degree}
                </p>
                <p className="mt-1 text-sm text-[#858585]">{PROFILE.university}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
