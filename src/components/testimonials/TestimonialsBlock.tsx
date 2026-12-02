"use client";

import React, { useState } from "react";
import { testimonialsData, credibilityPillars } from "@/data/testimonials";
import { ArrowLeft, ArrowRight, Quote, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function TestimonialsBlock() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonialsData[activeIndex];
  const total = testimonialsData.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <div id="testimonials" className="pt-2">
      {/* Sub-Section Header & Hierarchy */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-5 h-px bg-[#F26A32]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F26A32] font-sora">
              Client Proof &amp; Testimonials
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora tracking-tight">
            Built for teams that ship.
          </h3>
        </div>

        {/* Interactive Switcher Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="text-xs font-mono text-[#737373] px-2.5 py-1 rounded-full border border-[#E5E5E5] bg-[#FAFAFA]">
            0{activeIndex + 1} / 0{total}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-[#E5E5E5] bg-white hover:bg-[#171717] hover:text-white hover:border-[#171717] text-[#171717] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full border border-[#E5E5E5] bg-white hover:bg-[#F26A32] hover:text-white hover:border-[#F26A32] text-[#171717] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Featured Editorial Testimonial Frame */}
      <div className="rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] p-7 sm:p-10 relative overflow-hidden mb-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171717] font-sora">
            <Quote className="w-4 h-4 text-[#F26A32]" />
            <span>{current.engagement}</span>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white border border-dashed border-[#D4D4D4] text-[#737373]">
            {current.statusTag}
          </span>
        </div>

        <div className="min-h-[120px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <blockquote className="text-lg sm:text-xl font-medium text-[#171717] leading-relaxed font-inter mb-8">
                {current.quote}
              </blockquote>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-[#E5E5E5]">
                <div>
                  <p className="text-sm font-extrabold text-[#171717] font-sora">
                    {current.authorName}
                  </p>
                  <p className="text-xs text-[#737373] font-inter mt-0.5">
                    {current.authorRole}
                  </p>
                </div>

                {/* Slot selector pills */}
                <div className="flex items-center gap-1.5">
                  {testimonialsData.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View quote slot ${item.index}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-7 bg-[#F26A32]"
                          : "w-2.5 bg-[#D4D4D4] hover:bg-[#A3A3A3]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Factual Delivery & Trust Hierarchy (Zero cards, crisp typographic grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E5E5]">
        {credibilityPillars.map((pillar) => (
          <div key={pillar.label} className="text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F26A32] shrink-0" />
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#171717] font-sora">
                {pillar.label}
              </h4>
            </div>
            <p className="text-xs text-[#737373] leading-relaxed font-inter">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
