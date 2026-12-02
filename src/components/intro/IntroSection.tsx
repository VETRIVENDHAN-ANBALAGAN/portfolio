"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FlowingWavyStroke } from "@/components/ui/Scribbles";
import { TestimonialsBlock } from "@/components/testimonials/TestimonialsBlock";

export function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="intro"
      ref={containerRef}
      className="py-24 sm:py-36 bg-white relative border-b border-[#EAEAEA] overflow-hidden"
    >
      {/* Decorative background scribble */}
      <motion.div style={{ y: floatY }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/4 -right-16 opacity-20" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Studio Identity & Philosophy */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#F26A32] font-sora">
                04 / The Studio
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#171717] font-sora leading-tight tracking-tight mb-6">
              So, who&apos;s this <br />
              <span className="text-[#F26A32]">Machii?</span>
            </h2>

            {/* Phonetic Pronunciation Box */}
            <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold font-sora text-[#171717]">
                  Machii <span className="text-xs font-normal text-[#737373]">/mɑː-tʃiː/</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-white border border-[#E5E5E5] text-[#737373]">
                  noun
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#737373] leading-relaxed font-inter">
                Slang for a trusted partner, collaborator, and the person in your corner who gets things done. Not a corporate suit.
              </p>
            </div>

            {/* Core Philosophy Card */}
            <div className="p-7 rounded-3xl bg-[#171717] text-white relative overflow-hidden shadow-md">
              <div className="w-2 h-full bg-[#F26A32] absolute left-0 top-0" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#F26A32] font-sora mb-3">
                Core Philosophy
              </p>
              <blockquote className="text-xl sm:text-2xl font-extrabold font-sora leading-snug mb-3">
                &ldquo;We take ideas seriously. <br />
                <span className="text-[#F26A32]">Ourselves? Not always.&rdquo;</span>
              </blockquote>
              <p className="text-xs sm:text-sm text-neutral-400 font-inter leading-relaxed">
                Building brands and digital software should feel sharp, collaborative, and deeply human — never stiff.
              </p>
            </div>
          </div>

          {/* Right Column: Studio Manifesto + Testimonials & Credibility */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Lead Manifesto Hierarchy */}
            <div className="pb-8 border-b border-[#E5E5E5]">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] font-sora leading-tight tracking-tight mb-4">
                We&apos;re a team of designers and engineers who believe good ideas deserve{" "}
                <span className="text-[#F26A32]">better execution.</span>
              </p>
              <p className="text-base sm:text-lg text-[#737373] leading-relaxed font-inter">
                From shaping your brand identity to engineering full-scale digital platforms, we bridge the gap between aesthetic taste and technical capability.
              </p>
            </div>

            {/* Replaced 4 cards with Client Testimonials & Verified Credibility Block */}
            <TestimonialsBlock />
          </div>
        </div>
      </div>
    </section>
  );
}
