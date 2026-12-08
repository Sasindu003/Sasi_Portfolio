"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { BlurReveal } from "./BlurReveal";
import { CornerFrame } from "./CornerFrame";

export function FeaturedWorks() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const additionalProjects = PROJECTS.filter((p) => !p.featured);
  const activeProject: ProjectItem =
    PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <section
      id="work"
      className="border-b border-white/10 bg-black py-20 md:py-28 architectural-grid"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#858585]">
              <span>Work</span>
              <span className="inline-block h-px w-12 bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5900]" />
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
              Featured works
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm text-[#858585]">
            Selected systems engineered with business requirements analysis, role-based
            architecture, and end-to-end validation.
          </p>
        </div>

        {/* 3 Featured Project Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => {
            const isSelected = project.id === activeProject.id;
            return (
              <BlurReveal key={project.id} delayMs={idx * 100}>
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className="w-full text-left cursor-pointer"
                >
                  <CornerFrame
                    active={isSelected}
                    className={`flex h-full flex-col justify-between p-6 md:p-7 transition-all duration-300 ${
                      isSelected
                        ? "bg-[#121212] ring-1 ring-[#ff5900]/40"
                        : "hover:bg-[#121212]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono-tech text-[#858585]">
                        <span>
                          {project.index} · {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      {/* Dark Architectural Card Preview Banner */}
                      <div
                        className="relative mt-5 flex h-40 flex-col justify-between overflow-hidden border border-white/10 p-4"
                        style={{
                          background: `radial-gradient(circle at 85% 20%, ${project.accent}55, #080808 72%)`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <Layers className="h-4 w-4 text-white/60" />
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform ${
                              isSelected
                                ? "text-[#ff5900] translate-x-0.5 -translate-y-0.5"
                                : "text-white/40"
                            }`}
                          />
                        </div>
                        <div>
                          <p className="font-display text-2xl font-semibold tracking-tight text-white">
                            {project.title}
                          </p>
                          <p className="text-xs text-[#d6d6d6]">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#d6d6d6]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/10 bg-black/60 px-2.5 py-1 font-mono-tech text-[11px] text-[#858585]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 font-mono-tech text-[11px] text-[#ff5900]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </CornerFrame>
                </button>
              </BlurReveal>
            );
          })}
        </div>

        {/* Active Project Deep-Dive Panel */}
        <CornerFrame className="mt-8 p-6 md:p-8" active>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff5900]">
                Case Study {activeProject.index} · {activeProject.category}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-white">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm text-[#858585]">{activeProject.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#d6d6d6]">
                {activeProject.summary}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#858585]">
                  Key Engineering & Analysis Highlights
                </p>
                <ul className="mt-4 space-y-3">
                  {activeProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#d6d6d6]"
                    >
                      <span className="mt-1 font-mono-tech text-xs text-[#ff5900]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-black px-3 py-1 font-mono-tech text-xs text-[#d6d6d6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </CornerFrame>

        {/* Toggle Additional Academic Projects */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-white/20 bg-[#121212] px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:border-[#ff5900] hover:text-[#ff5900] transition-colors cursor-pointer"
          >
            <span>
              {showAll
                ? "Hide Additional Projects"
                : `View All Projects (${PROJECTS.length})`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showAll && (
            <div className="mt-8 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              {additionalProjects.map((project) => {
                const isSelected = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="w-full text-left cursor-pointer"
                  >
                    <CornerFrame
                      active={isSelected}
                      className="flex h-full flex-col justify-between p-6 hover:bg-[#121212]"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono-tech text-xs text-[#858585]">
                          <span>
                            {project.index} · {project.category}
                          </span>
                          <span>{project.year}</span>
                        </div>
                        <h4 className="mt-4 font-display text-xl font-medium text-white">
                          {project.title}
                        </h4>
                        <p className="text-xs text-[#858585]">{project.subtitle}</p>
                        <p className="mt-3 text-sm text-[#d6d6d6] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/10 bg-black/60 px-2 py-0.5 font-mono-tech text-[11px] text-[#858585]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CornerFrame>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
