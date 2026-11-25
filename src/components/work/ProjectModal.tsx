"use client";

import React from "react";
import { ProjectItem } from "@/data/projects";
import { X, ArrowUpRight, CheckCircle, Layers, Cpu, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#171717]/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#E5E5E5] overflow-y-auto no-scrollbar z-10"
        >
          {/* Top Bar with Close Button */}
          <div className="sticky top-0 bg-white/90 backdrop-blur-md px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFF2EC] text-[#F26A32]">
                {project.category}
              </span>
              <span className="text-xs text-[#737373]">{project.year}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#F3F3F3] text-[#171717] transition-colors"
              aria-label="Close case study details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Visual Header */}
            <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden bg-[#F3F3F3] border border-[#E5E5E5] mb-8">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Title & Tagline */}
            <div className="mb-8">
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#171717] font-sora mb-3">
                {project.title}
              </h3>
              <p className="text-lg text-[#F26A32] font-medium font-inter">
                {project.tagline}
              </p>
            </div>

            {/* Detailed Description */}
            <div className="prose max-w-none text-base text-[#737373] leading-relaxed mb-8 font-inter">
              <p>{project.description}</p>
            </div>

            {/* Metrics & Impact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-8">
              <div>
                <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider block mb-1">
                  Outcome & Verification
                </span>
                <p className="text-base font-bold text-[#171717] font-sora">
                  {project.impact}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider block mb-1">
                  Case Study Status
                </span>
                <p className="text-sm font-semibold text-[#F26A32]">
                  {project.verifiedStatus}
                </p>
              </div>
            </div>

            {/* Deliverables & Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#171717] font-sora mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#F26A32]" />
                  Deliverables Produced
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-[#F3F3F3] text-xs font-medium text-[#171717]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#171717] font-sora mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#F26A32]" />
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-[#171717] text-white text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Inquire CTA */}
            <div className="pt-6 border-t border-[#E5E5E5] flex items-center justify-between">
              <span className="text-xs text-[#737373]">
                Need something similar for your company?
              </span>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#F26A32] transition-colors"
              >
                Discuss This Scope <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
