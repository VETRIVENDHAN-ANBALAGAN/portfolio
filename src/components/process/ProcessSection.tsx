"use client";

import React, { useState, useRef } from "react";
import { processData } from "@/data/process";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = processData[activeStepIndex];

  const wittyLines = [
    "We ask too many questions. You'll thank us later.",
    "Where the magic gets planned, not improvised.",
    "60fps or we riot. This is where that happens.",
    "On time, on spec, with a slight hint of swagger.",
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-28 sm:py-40 bg-[#FAFAFA] border-b border-[#E5E5E5] relative overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 sm:mb-20 pb-8 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#F26A32] font-sora">
                06 / Methodology
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#171717] font-sora leading-none tracking-tight">
              Good work doesn&apos;t happen <br />
              <span className="text-[#F26A32]">by accident.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#737373] max-w-sm leading-relaxed font-inter sm:text-right">
            Our 4-stage delivery process keeps milestones clean, budgets protected, and projects completely free from awkward surprises.
          </p>
        </div>

        {/* Horizontal Process Track / Stepper */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {processData.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`p-6 rounded-2xl text-left transition-all border cursor-pointer ${
                  isActive
                    ? "bg-[#171717] text-white border-[#171717] shadow-md"
                    : "bg-white text-[#737373] hover:text-[#171717] hover:border-[#171717]/40 border-[#E5E5E5]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-bold font-sora ${
                      isActive ? "text-[#F26A32]" : "text-[#737373]"
                    }`}
                  >
                    PHASE 0{step.step}
                  </span>
                  {isActive && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#F26A32]">
                      Active
                    </span>
                  )}
                </div>

                <h4 className="font-extrabold text-xl font-sora mb-1">
                  {step.name}
                </h4>

                <p
                  className={`text-xs font-inter line-clamp-1 ${
                    isActive ? "text-neutral-400" : "text-[#737373]"
                  }`}
                >
                  {wittyLines[idx]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Breakdown */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-white border border-[#E5E5E5] p-8 sm:p-12 lg:p-16 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Stage Summary & Core Activities */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F26A32] uppercase tracking-wider mb-3 font-sora">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Phase 0{currentStep.step} &bull; {currentStep.tagline}</span>
                </div>

                <h3 className="text-3xl sm:text-5xl font-extrabold text-[#171717] font-sora mb-4">
                  {currentStep.name}
                </h3>

                <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-8 font-inter">
                  {currentStep.summary}
                </p>

                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-4">
                  Stage Execution Activities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {currentStep.activities.map((act, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E5E5] flex items-start gap-3"
                    >
                      <ChevronRight className="w-4 h-4 text-[#F26A32] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#171717] font-medium leading-relaxed font-inter">
                        {act}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Deliverables & Studio Quote */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#FAFAFA] p-8 sm:p-10 border border-[#E5E5E5]">
                <div className="mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] font-sora mb-5">
                    What You Walk Away With
                  </h4>
                  <ul className="space-y-4">
                    {currentStep.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-[#171717] font-inter">
                        <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Studio Quirk Quote */}
                <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5]">
                  <p className="text-xs sm:text-sm italic text-[#737373] leading-relaxed font-inter">
                    &ldquo;{currentStep.wittyQuote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
