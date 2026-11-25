"use client";

import React, { useState, useRef } from "react";
import { processData, ProcessStep } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { FlowingWavyStroke, StarburstDoodle } from "@/components/ui/Scribbles";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = processData[activeStepIndex];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgParallax = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-36 sm:py-52 bg-[#FAFAFA] border-t border-[#F3F3F3] relative overflow-hidden"
    >
      {/* Background flowing stroke */}
      <motion.div style={{ y: bgParallax }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/2 -left-10 opacity-20" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          kicker="Methodology"
          title="Good work doesn't happen by accident."
          subtitle="Our 4-stage delivery process keeps projects on time, on budget, and free from awkward surprises."
          className="mb-16 sm:mb-20"
        />

        {/* Stepper Timeline Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {processData.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-5 sm:p-6 rounded-2xl text-left transition-all border ${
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
                    PHASE {step.step}
                  </span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#F26A32]" />}
                </div>
                <h4 className="font-extrabold text-base sm:text-xl font-sora">
                  {step.name}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Detailed Stage Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl bg-white border border-[#E5E5E5] p-8 sm:p-12 lg:p-16 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Stage Summary & Activities */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F26A32] uppercase tracking-wider mb-3 font-sora">
                  <span>Stage {currentStep.step} of 04</span>
                  <span>•</span>
                  <span>{currentStep.tagline}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] font-sora mb-6">
                  {currentStep.name}
                </h3>

                <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-10 font-inter">
                  {currentStep.summary}
                </p>

                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-4">
                  Core Stage Activities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                  {currentStep.activities.map((act, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E5E5] flex items-start gap-3"
                    >
                      <ChevronRight className="w-4 h-4 text-[#F26A32] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#171717] font-medium leading-relaxed">
                        {act}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Deliverables & Studio Quote */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#F3F3F3] p-8 sm:p-10 border border-[#E5E5E5]">
                <div className="mb-10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] font-sora mb-5">
                    Tangible Deliverables
                  </h4>
                  <ul className="space-y-4">
                    {currentStep.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-[#171717]">
                        <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5]">
                  <p className="text-xs sm:text-sm italic text-[#737373] leading-relaxed">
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
