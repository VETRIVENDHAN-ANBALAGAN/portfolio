"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { MachiiCharacter } from "@/components/character/MachiiCharacter";
import { MagneticDualHeading } from "@/components/ui/MagneticDualHeading";
import { EditorialPill } from "@/components/ui/EditorialPill";
import {
  UnderlineScribble,
  FlowingWavyStroke,
  CurvedArrow,
  StarburstDoodle,
} from "@/components/ui/Scribbles";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax tracking for the dedicated 1st scroll screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const characterScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-12 overflow-hidden bg-white"
    >
      {/* Background subtle dot grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-40" />

      {/* Floating Low-Opacity Accent Wavy Stroke */}
      <FlowingWavyStroke className="top-1/3 -left-16 opacity-25" />

      {/* Subtle Starburst Accent */}
      <div className="absolute top-28 right-[15%] hidden lg:block pointer-events-none">
        <StarburstDoodle className="w-8 h-8 opacity-30 animate-pulse" />
      </div>

      {/* Main Content Area (Separated 1st Scroll) */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bold, Witty, Passionate Text */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Quirky Kicker Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase mb-6 font-sora"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Independent Creative & Technology Studio</span>
            </motion.div>

            {/* Magnetic Dual-Layer Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6"
            >
              <MagneticDualHeading as="h1" className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-sora leading-[1.05]">
                Got an ambitious idea? <br />
                <span className="relative inline-block">
                  Let&apos;s make it undeniable.
                  <UnderlineScribble className="absolute -bottom-3 left-0" />
                </span>
              </MagneticDualHeading>
            </motion.div>

            {/* Quirky & Passionate Subline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-base sm:text-xl text-[#737373] leading-relaxed max-w-xl mb-8 font-inter font-normal"
            >
              Ideas are cheap. Everyone with a hot shower has five of them. Turning those ideas into silky, sub-second digital reality that converts strangers into paying fans?{" "}
              <span className="text-[#171717] font-semibold">
                That&apos;s where we get dangerously obsessive.
              </span>
            </motion.p>

            {/* Inline Editorial Pill Stickers */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center gap-2 mb-8"
            >
              <EditorialPill rotate={-2}>Allergic to corporate fluff</EditorialPill>
              <EditorialPill rotate={1.5}>60fps or we riot</EditorialPill>
              <EditorialPill rotate={-1}>Sub-second load times or bust</EditorialPill>
            </motion.div>

            {/* Clean Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#contact">
                <span className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#F26A32] transition-all shadow-md hover:shadow-xl">
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton href="#work">
                <span className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#171717] border border-[#E5E5E5] text-sm font-semibold hover:bg-[#F3F3F3] transition-all">
                  See What We Make
                </span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Swaggy White Machii Character */}
          <motion.div
            style={{ scale: characterScale }}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Playful curved scribble arrow pointing to Machii */}
            <div className="absolute -top-6 -right-2 hidden sm:flex items-center z-20 pointer-events-none">
              <CurvedArrow label="meet Machii (he's chill)" />
            </div>

            <MachiiCharacter />
          </motion.div>
        </div>
      </motion.div>

      {/* Compelling, Scroll-Focused 1st Screen Footer Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pt-4">
        <a
          href="#showcase"
          className="group inline-flex items-center justify-between w-full py-4 px-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#F26A32]/40 transition-all shadow-xs hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center group-hover:bg-[#FFF2EC] group-hover:text-[#F26A32] transition-colors">
              <ArrowDown className="w-4 h-4 animate-bounce text-[#F26A32]" />
            </span>
            <div className="text-left">
              <p className="text-xs sm:text-sm font-bold text-[#171717] font-sora">
                Scroll to see what we actually do &bull;{" "}
                <span className="text-[#737373] font-normal">
                  (Or just judge our taste in typography)
                </span>
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#F26A32]">
            <span>Explore The Proof Reel</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </a>
      </div>
    </section>
  );
}
