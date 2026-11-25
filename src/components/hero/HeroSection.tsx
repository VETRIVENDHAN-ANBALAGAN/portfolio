"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site-config";

// Lazy load 3D Canvas with ssr: false to prevent hydration clash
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
  return (
    <section className="relative min-h-[92vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex flex-col justify-center overflow-hidden bg-white">
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Pill kicker badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF2EC] border border-[#F26A32]/20 text-[#F26A32] text-xs font-semibold tracking-wider uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Independent Creative & Technology Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#171717] font-sora leading-[1.06] mb-6">
              Got an idea? <br />
              <span className="text-[#F26A32] relative inline-block">
                Let&apos;s make it happen.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                  className="absolute left-0 bottom-1 w-full h-1 bg-[#F26A32]/30 origin-left rounded-full"
                />
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl text-[#737373] leading-relaxed max-w-2xl mb-8 font-inter">
              We turn ambitious ideas into brands, digital experiences and
              software that actually work. No fluff, no bloated corporate speak —
              just high-caliber craft and code.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <MagneticButton href="#contact">
                <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#F26A32] transition-all shadow-md hover:shadow-lg">
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton href="#work">
                <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#171717] border border-[#E5E5E5] text-sm font-semibold hover:bg-[#F3F3F3] transition-all">
                  See Selected Work
                </span>
              </MagneticButton>
            </div>

            {/* Trust & Methodology Micro-stats */}
            <div className="pt-6 border-t border-[#E5E5E5] w-full grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#171717] font-sora">
                  4 Pillars
                </p>
                <p className="text-xs text-[#737373] mt-0.5">Brand to Software</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#F26A32] font-sora">
                  100%
                </p>
                <p className="text-xs text-[#737373] mt-0.5">Bespoke Code</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#171717] font-sora">
                  Sub-1s
                </p>
                <p className="text-xs text-[#737373] mt-0.5">Fast Deliverables</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="w-full relative rounded-3xl bg-gradient-to-b from-[#FAFAFA] to-white border border-[#E5E5E5]/80 p-2 shadow-sm">
              <Hero3DCanvas />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 flex justify-start">
        <a
          href="#intro"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#737373] hover:text-[#171717] transition-colors"
        >
          <span className="w-6 h-10 rounded-full border-2 border-[#171717]/20 flex items-start justify-center p-1.5">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-[#F26A32]"
            />
          </span>
          <span>Scroll to uncover BrandMachii</span>
        </a>
      </div>
    </section>
  );
}
