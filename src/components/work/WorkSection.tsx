"use client";

import React, { useState } from "react";
import Image from "next/image";
import { projectsData, ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectModal } from "@/components/work/ProjectModal";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "E-commerce Solutions", "Personal Branding", "Software Solutions", "Creative & Design"];

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-24 sm:py-32 bg-white relative border-t border-[#F3F3F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeader
            kicker="Selected Work"
            title="Less talking. More making."
            subtitle="An editorial showcase of digital products, brand identities, and custom software engineered for ambitious founders."
            className="mb-0"
          />

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? "bg-[#171717] text-white"
                    : "bg-[#F3F3F3] text-[#737373] hover:text-[#171717] hover:bg-[#E5E5E5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-cursor="VIEW"
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] overflow-hidden hover:border-[#171717] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Project Visual Banner */}
              <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-neutral-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#171717] shadow-xs">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#171717] group-hover:bg-[#F26A32] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Project Card Content */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#737373] mb-2">
                    <span>{project.clientType}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] font-sora group-hover:text-[#F26A32] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#737373] line-clamp-2 mb-6 font-inter leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Tags & Impact */}
                <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white border border-[#E5E5E5] text-[#171717]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#F26A32] flex items-center gap-1">
                    Details →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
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
