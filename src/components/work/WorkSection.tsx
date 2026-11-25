"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { projectsData, ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticDualHeading } from "@/components/ui/MagneticDualHeading";
import { ProjectModal } from "@/components/work/ProjectModal";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  UnderlineScribble,
  FlowingWavyStroke,
} from "@/components/ui/Scribbles";

export function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = [
    "All",
    "E-commerce Solutions",
    "Personal Branding",
    "Software Solutions",
    "Creative & Design",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  // Parallax Scroll Tracking for Asymmetric Stagger
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [30, -50]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-20, 50]);
  const bgStrokeY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section
      id="work"
      ref={containerRef}
      className="py-36 sm:py-52 bg-white relative border-t border-[#F3F3F3] overflow-hidden"
    >
      {/* Background flowing strokes with parallax */}
      <motion.div style={{ y: bgStrokeY }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/4 -left-12 opacity-25" />
        <FlowingWavyStroke className="bottom-1/4 -right-12 opacity-15 rotate-180" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              Selected Portfolio
            </div>

            <div className="mb-4">
              <MagneticDualHeading as="h2" className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora leading-tight">
                Less talking. More making.
              </MagneticDualHeading>
            </div>

            <p className="text-base sm:text-lg text-[#737373] max-w-xl font-inter leading-relaxed">
              An editorial showcase of digital products, brand identities, and custom software engineered for ambitious founders.
            </p>
            <UnderlineScribble className="max-w-xs mt-2 hidden sm:block" />
          </div>

          {/* Filter Pills */}
          <div className="mt-8 md:mt-0 flex flex-wrap gap-2.5 items-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? "bg-[#171717] text-white shadow-xs"
                    : "bg-[#F3F3F3] text-[#737373] hover:text-[#171717] hover:bg-[#E5E5E5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Parallax Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-start">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const parallaxStyle = isEven ? col1Y : col2Y;

            return (
              <motion.div
                key={project.id}
                style={{ y: parallaxStyle }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: (idx % 2) * 0.15 }}
                data-cursor="VIEW"
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] overflow-hidden hover:border-[#171717] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl ${
                  !isEven ? "md:mt-12" : ""
                }`}
              >
                {/* Project Visual Banner with Zoom Reveal */}
                <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-neutral-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-5 left-5">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#171717] shadow-xs">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#171717] group-hover:bg-[#F26A32] group-hover:text-white transition-colors shadow-xs">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Project Card Content */}
                <div className="p-8 sm:p-10 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#737373] mb-3">
                      <span className="font-medium">{project.clientType}</span>
                      <span className="font-semibold text-[#171717]">{project.year}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora group-hover:text-[#F26A32] transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#737373] line-clamp-2 mb-8 font-inter leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tags & Action */}
                  <div className="pt-5 border-t border-[#E5E5E5] flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-[#F26A32] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Case Study →
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom invitation note with scribble */}
        <div className="mt-24 text-center flex flex-col items-center">
          <p className="text-sm font-semibold text-[#737373]">
            Want to see how we&apos;d approach your specific industry?
          </p>
          <a
            href="#contact"
            className="mt-2 text-base font-bold text-[#171717] hover:text-[#F26A32] underline decoration-[#F26A32] decoration-2 underline-offset-4 transition-colors"
          >
            Let&apos;s schedule a 20-minute creative sprint discussion →
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
