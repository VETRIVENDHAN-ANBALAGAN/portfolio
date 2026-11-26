"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { projectsData, ProjectItem } from "@/data/projects";
import { ProjectModal } from "@/components/work/ProjectModal";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      ref={containerRef}
      className="py-28 sm:py-40 bg-white relative border-b border-[#E5E5E5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-20 pb-8 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              06 / Selected Work
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#171717] font-sora leading-none tracking-tight">
              Selected Works &bull; <br />
              <span className="text-[#F26A32]">Real Outcomes.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#737373] max-w-sm leading-relaxed font-inter sm:text-right">
            Every project here solved a real business bottleneck with high-taste design and high-performance engineering.
          </p>
        </div>

        {/* Stacked Full-Width Editorial Rows */}
        <div className="flex flex-col divide-y divide-[#E5E5E5]">
          {projectsData.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="py-16 sm:py-24 group relative"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                    !isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text Details Column */}
                  <div className={`lg:col-span-6 flex flex-col justify-between ${!isEven ? "lg:order-2" : ""}`}>
                    <div>
                      {/* Big Faint Watermark Number & Category */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#F26A32] font-sora">
                          {project.category}
                        </span>
                        <span className="text-xs font-semibold text-[#737373]">
                          {project.year} &bull; {project.clientType}
                        </span>
                      </div>

                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="text-3xl sm:text-5xl font-extrabold text-[#171717] font-sora tracking-tight leading-tight mb-3 cursor-pointer group-hover:text-[#F26A32] transition-colors"
                      >
                        {project.title}
                      </h3>

                      <p className="text-base sm:text-lg text-[#F26A32] font-sora font-semibold mb-4">
                        {project.tagline}
                      </p>

                      <p className="text-sm sm:text-base text-[#737373] font-inter leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Verified Impact Pill */}
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F3F3F3] border border-[#E5E5E5] text-xs font-semibold text-[#171717] mb-6">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{project.impact}</span>
                      </div>

                      {/* Deliverables Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.deliverables.map((del) => (
                          <span
                            key={del}
                            className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E5E5] text-[#737373]"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* View Button */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171717] text-white hover:bg-[#F26A32] text-xs font-bold uppercase tracking-wider font-sora transition-all shadow-sm group-hover:shadow-md cursor-pointer"
                      >
                        <span>Open Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>

                  {/* Media Visual Column */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className={`lg:col-span-6 cursor-pointer ${!isEven ? "lg:order-1" : ""}`}
                  >
                    <div className="relative w-full h-72 sm:h-96 lg:h-[420px] rounded-3xl overflow-hidden border border-[#E5E5E5] bg-[#F3F3F3] group-hover:border-[#F26A32]/50 transition-all duration-500 shadow-xs hover:shadow-xl">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#171717] text-xs font-bold font-sora shadow-lg">
                          Inspect <ArrowUpRight className="w-3.5 h-3.5 text-[#F26A32]" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Modal Drawer */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
