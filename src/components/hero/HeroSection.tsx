"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  UnderlineScribble,
  FlowingWavyStroke,
  CurvedArrow,
  StarburstDoodle,
  AbstractSwirl,
} from "@/components/ui/Scribbles";

// Lazy load 3D Canvas with ssr: false
const Hero3DCanvas = dynamic(
  () => import("@/components/canvas/Hero3DCanvas").then((mod) => mod.Hero3DCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-[#F26A32]/20 animate-pulse bg-[#FFF2EC]" />
      </div>
    ),
  }
);

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll parallax transforms
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scribbleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[96vh] pt-36 pb-28 sm:pt-44 sm:pb-36 flex flex-col justify-center overflow-hidden bg-white"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-50" />

      {/* Floating Low-Opacity Accent Wavy Stroke */}
      <FlowingWavyStroke className="top-1/4 -left-10 opacity-30" />

      {/* Decorative floating scribbles with parallax */}
      <motion.div
        style={{ y: scribbleY }}
        className="absolute top-28 right-[12%] hidden lg:block pointer-events-none"
      >
        <StarburstDoodle className="w-8 h-8 opacity-40 animate-pulse" />
      </motion.div>
      <motion.div
        style={{ y: textY }}
        className="absolute bottom-20 left-[6%] hidden lg:block pointer-events-none"
      >
        <AbstractSwirl className="w-12 h-12 opacity-30" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Headlines & Editorial Copy with Parallax */}
          <motion.div
            style={{ y: textY, opacity: heroOpacity }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Pill kicker badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Independent Creative & Technology Studio</span>
            </div>

            {/* Main Headline */}
            <div className="relative mb-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#171717] font-sora leading-[1.06]">
                Got an idea? <br />
                <span className="relative inline-block text-[#171717]">
                  Let&apos;s make it happen.
                  <UnderlineScribble className="absolute -bottom-3 left-0" />
                </span>
              </h1>
            </div>

            {/* Supporting Copy with generous line height */}
            <p className="text-lg sm:text-xl text-[#737373] leading-relaxed max-w-2xl mb-10 font-inter">
              We turn ambitious ideas into brands, digital experiences and
              software that actually work. No fluff, no bloated corporate speak —
              just high-caliber craft and code.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-14">
              <MagneticButton href="#contact">
                <span className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#F26A32] transition-all shadow-md hover:shadow-xl">
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton href="#work">
                <span className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#171717] border border-[#E5E5E5] text-sm font-semibold hover:bg-[#F3F3F3] transition-all">
                  See Selected Work
                </span>
              </MagneticButton>
            </div>

            {/* Studio Micro-stats */}
            <div className="pt-8 border-t border-[#E5E5E5] w-full grid grid-cols-3 gap-6 text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora">
                  4 Pillars
                </p>
                <p className="text-xs text-[#737373] mt-1">Brand to Software</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#F26A32] font-sora">
                  100%
                </p>
                <p className="text-xs text-[#737373] mt-1">Bespoke Engineering</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora">
                  Sub-1s
                </p>
                <p className="text-xs text-[#737373] mt-1">Performant Delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Canvas with Parallax & Playful Annotation */}
          <motion.div
            style={{ y: canvasY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center"
          >
            {/* Playful Scribble Arrow pointing to 3D object */}
            <div className="absolute -top-10 right-4 hidden sm:flex items-center gap-1 z-20">
              <CurvedArrow label="drag & rotate ↺" />
            </div>

            <div className="w-full relative rounded-3xl bg-gradient-to-b from-[#FAFAFA] to-white border border-[#E5E5E5]/90 p-3 shadow-xs">
              <Hero3DCanvas />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator with ample breathing room */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-16 flex justify-start relative z-10">
        <a
          href="#intro"
          className="inline-flex items-center gap-3 text-xs font-semibold text-[#737373] hover:text-[#171717] transition-colors"
        >
          <span className="w-6 h-10 rounded-full border-2 border-[#171717]/20 flex items-start justify-center p-1.5">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-[#F26A32]"
            />
          </span>
          <span>Scroll to explore BrandMachii</span>
        </a>
      </div>
    </section>
  );
}
