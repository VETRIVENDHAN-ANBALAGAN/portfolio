"use client";

import React, { useState } from "react";
import { processData, ProcessStep } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

export function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = processData[activeStepIndex];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#FAFAFA] border-t border-[#F3F3F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Methodology"
          title="Good work doesn't happen by accident."
          subtitle="Our 4-stage delivery process keeps projects on time, on budget, and free from awkward surprises."
        />

        {/* Stepper Timeline Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {processData.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 sm:p-5 rounded-2xl text-left transition-all border ${
                  isActive
                    ? "bg-[#171717] text-white border-[#171717] shadow-md"
                    : "bg-white text-[#737373] hover:text-[#171717] hover:border-[#171717]/40 border-[#E5E5E5]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-bold font-sora ${
                      isActive ? "text-[#F26A32]" : "text-[#737373]"
                    }`}
                  >
                    PHASE {step.step}
                  </span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#F26A32]" />}
                </div>
                <h4 className="font-extrabold text-base sm:text-lg font-sora">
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-white border border-[#E5E5E5] p-6 sm:p-10 lg:p-12 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Stage Summary & Activities */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F26A32] uppercase tracking-wider mb-2 font-sora">
                  <span>Stage {currentStep.step} of 04</span>
                  <span>•</span>
                  <span>{currentStep.tagline}</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#171717] font-sora mb-4">
                  {currentStep.name}
                </h3>

                <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-8 font-inter">
                  {currentStep.summary}
                </p>

                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-3">
                  Core Stage Activities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {currentStep.activities.map((act, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E5E5] flex items-start gap-2.5"
                    >
                      <ChevronRight className="w-4 h-4 text-[#F26A32] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#171717] font-medium">
                        {act}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Deliverables & Studio Quote */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F3F3F3] p-6 sm:p-8 border border-[#E5E5E5]">
                <div className="mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] font-sora mb-4">
                    Stage Deliverables
                  </h4>
                  <ul className="space-y-3">
                    {currentStep.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-[#171717]">
                        <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E5E5E5]">
                  <p className="text-xs italic text-[#737373] leading-relaxed">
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
