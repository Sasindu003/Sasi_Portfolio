import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CornerFrame } from "./CornerFrame";

export function ContactCtaFooter() {
  return (
    <footer id="contact" className="bg-black pt-20 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Let's Connect CTA Block */}
        <CornerFrame className="relative overflow-hidden p-8 sm:p-14 md:p-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 88% 20%, rgba(112, 12, 24, 0.7), rgba(0, 0, 0, 0.9) 62%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#d6d6d6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
                <span>Let&apos;s Connect</span>
                <span className="inline-block h-px w-12 bg-white/30" />
              </div>
              <h2 className="mt-4 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white max-w-2xl">
                Ready To Build Reliable Solutions Together?
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base text-[#d6d6d6]">
                Open to internships in Business & Systems Analysis, Software Quality
                Assurance, Full-Stack Development, and Data Analytics.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 bg-[#ff5900] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:bg-[#ff5e2b] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email Sasindu</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.workEmail}`}
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-black/60 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-white hover:border-[#ff5900] transition-colors"
              >
                <span>Work Email</span>
              </a>
            </div>
          </div>
        </CornerFrame>

        {/* 4-Column Horizontal Footer Links */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-b border-white/10 py-10 sm:grid-cols-4 text-sm">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#858585]">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-[#d6d6d6]">
              <li>
                <a href="#top" className="hover:text-[#ff5900] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#ff5900] transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff5900] transition-colors"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#ff5900] transition-colors">
                  Process
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#858585]">
              Credentials
            </p>
            <ul className="mt-4 space-y-2.5 text-[#d6d6d6]">
              <li>
                <a
                  href="#recognition"
                  className="hover:text-[#ff5900] transition-colors"
                >
                  Experience &amp; Awards
                </a>
              </li>
              <li>
                <a
                  href="#certifications"
                  className="hover:text-[#ff5900] transition-colors"
                >
                  Certifications &amp; Workshops
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-[#ff5900] transition-colors">
                  FAQs
                </a>
              </li>
              <li className="text-[#858585]">SLIIT · Malabe</li>
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#858585]">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[#d6d6d6] break-all">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#ff5900] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.workEmail}`}
                  className="hover:text-[#ff5900] transition-colors"
                >
                  {PROFILE.workEmail}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#858585]">
              Profiles
            </p>
            <ul className="mt-4 space-y-2.5 text-[#d6d6d6]">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#ff5900] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#ff5900] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Orange-Gradient Wordmark */}
        <div className="py-10 overflow-hidden">
          <p className="font-display text-[clamp(2.75rem,10.5vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] wordmark-orange select-none">
            {PROFILE.name}
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-[#858585]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3 font-mono-tech">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            <span>Built with Next.js & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
