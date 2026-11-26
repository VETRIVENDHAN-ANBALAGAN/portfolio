"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MachiiCharacter } from "@/components/character/MachiiCharacter";
import { ArrowDown } from "lucide-react";

/* ─── Kinetic letter component ─────────────────────────────────── */
function KineticLetter({
  char,
  index,
}: {
  char: string;
  index: number;
}) {
  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, y: 80, rotateX: -40 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.75,
        delay: index * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

/* ─── Floating badge ────────────────────────────────────────────── */
function FloatingBadge({
  value,
  label,
  delay,
  className,
}: {
  value: string;
  label: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute hidden lg:flex flex-col items-center px-5 py-3 rounded-2xl bg-white border border-[#E5E5E5] shadow-sm pointer-events-none ${className}`}
    >
      <span className="text-2xl font-extrabold font-sora text-[#171717] leading-none">
        {value}
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#737373] mt-0.5">
        {label}
      </span>
    </motion.div>
  );
}

/* ─── Orange arc accent ─────────────────────────────────────────── */
function OrangeArc() {
  return (
    <motion.div
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-0 top-0 w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: "translate(25%, -15%)" }}
      >
        <circle
          cx="350"
          cy="350"
          r="320"
          stroke="#F26A32"
          strokeWidth="1.5"
          strokeDasharray="12 18"
          opacity="0.18"
        />
        <circle
          cx="350"
          cy="350"
          r="260"
          stroke="#F26A32"
          strokeWidth="1"
          opacity="0.09"
        />
        {/* Filled warm arc sector */}
        <path
          d="M350 350 L670 200 A320 320 0 0 1 580 640 Z"
          fill="#F26A32"
          opacity="0.06"
        />
      </svg>
    </motion.div>
  );
}

/* ─── HeroSection ───────────────────────────────────────────────── */
export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const characterY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const line1 = "Got an idea?".split("");
  const line2 = "Make it real.".split("");

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-white"
      style={{ perspective: "800px" }}
    >
      {/* Subtle dot grid */}
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-30" />

      {/* Large decorative orange arc — right side */}
      <OrangeArc />

      {/* Thin horizontal rule at top (editorial feel) */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-px bg-[#171717]/10 origin-left"
      />

      {/* ── MAIN CONTENT ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-8 relative z-10"
      >
        {/* Studio label */}
        {mounted && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-8 h-px bg-[#F26A32]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F26A32] font-sora">
              Independent Creative & Technology Studio
            </span>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left: Giant typographic headline */}
          <div className="lg:col-span-7 relative">
            {/* Headline: Line 1 */}
            <div
              className="text-[clamp(3.5rem,10vw,9rem)] font-extrabold font-sora leading-none tracking-tight text-[#171717] overflow-hidden mb-1"
              style={{ perspective: "600px" }}
            >
              {mounted && line1.map((char, i) => (
                <KineticLetter key={i} char={char} index={i} />
              ))}
            </div>

            {/* Headline: Line 2 — with blinking cursor */}
            <div
              className="text-[clamp(3.5rem,10vw,9rem)] font-extrabold font-sora leading-none tracking-tight overflow-hidden mb-10"
              style={{ perspective: "600px" }}
            >
              {mounted &&
                line2.map((char, i) => (
                  <KineticLetter
                    key={i}
                    char={char}
                    index={line1.length + i}
                  />
                ))}
              <span
                className="inline-block w-[0.12em] h-[0.85em] bg-[#F26A32] ml-1 align-middle"
                style={{
                  animation: "blink 1s step-end infinite",
                }}
              />
            </div>

            {/* Sub-headline */}
            {mounted && (
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.85 }}
                className="text-base sm:text-xl text-[#737373] leading-relaxed max-w-lg mb-10 font-inter"
              >
                We turn ambitious ideas into brands, digital experiences and
                software that actually work.{" "}
                <span className="text-[#171717] font-semibold">
                  Dangerously obsessive. Allergic to templates.
                </span>
              </motion.p>
            )}

            {/* CTAs */}
            {mounted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 1 }}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#F26A32] transition-all duration-300 shadow-md hover:shadow-xl font-sora"
                >
                  Start a Project
                  <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
                    ↗
                  </span>
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#171717] border border-[#E5E5E5] text-sm font-semibold hover:bg-[#F3F3F3] hover:border-[#D5D5D5] transition-all duration-300 font-sora"
                >
                  See the work
                </a>
              </motion.div>
            )}
          </div>

          {/* Right: Machii character — large, dominating */}
          <motion.div
            style={{ y: characterY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-end justify-center relative"
          >
            {/* Floating stat badges around Machii */}
            <FloatingBadge
              value="4+"
              label="Projects Delivered"
              delay={1.1}
              className="top-6 -left-4 lg:-left-12"
            />
            <FloatingBadge
              value="60fps"
              label="Or we riot"
              delay={1.25}
              className="bottom-16 -right-4 lg:-right-10"
            />

            <MachiiCharacter />
          </motion.div>
        </div>
      </motion.div>

      {/* ── SCROLL PULL ── bottom anchor bar */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-10"
        >
          <a
            href="#typewriter"
            className="group flex items-center justify-between w-full py-4 px-6 rounded-2xl border border-[#E5E5E5] hover:border-[#F26A32]/50 hover:bg-[#FAFAFA] transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#F3F3F3] flex items-center justify-center group-hover:bg-[#FFF2EC] transition-colors">
                <ArrowDown className="w-4 h-4 text-[#F26A32] animate-bounce" />
              </span>
              <span className="text-sm font-semibold text-[#171717] font-sora">
                Scroll — we don&apos;t bite.{" "}
                <span className="text-[#737373] font-normal">
                  (We do, actually. But only deadlines.)
                </span>
              </span>
            </div>
            <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-[#F26A32] group-hover:gap-2 transition-all">
              Explore <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </a>
        </motion.div>
      )}

      {/* Cursor-blink keyframe */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
