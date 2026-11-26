"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ─── Single phrase block revealed at a scroll threshold ────────── */
interface PhraseProps {
  text: string;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
  accent?: boolean;
  size?: "xl" | "lg" | "sm";
}

function ScrollPhrase({
  text,
  scrollYProgress,
  inStart,
  inEnd,
  outStart,
  outEnd,
  accent = false,
  size = "xl",
}: PhraseProps) {
  const opacity = useTransform(
    scrollYProgress,
    [inStart, inEnd, outStart, outEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [inStart, inEnd, outStart, outEnd],
    [60, 0, 0, -60]
  );
  const skewX = useTransform(
    scrollYProgress,
    [inStart, inEnd],
    [4, 0]
  );

  const sizeClasses = {
    xl: "text-[clamp(3rem,8vw,8rem)] font-extrabold leading-[0.95] tracking-tight",
    lg: "text-[clamp(2rem,5vw,5rem)] font-bold leading-[1.1] tracking-tight",
    sm: "text-[clamp(1rem,2.5vw,2rem)] font-semibold leading-relaxed tracking-normal",
  };

  return (
    <motion.div
      style={{ opacity, y, skewX }}
      className={`font-sora ${sizeClasses[size]} ${
        accent ? "text-[#F26A32]" : "text-white"
      } pointer-events-none select-none`}
    >
      {text}
    </motion.div>
  );
}

/* ─── Scroll progress bar ───────────────────────────────────────── */
function ProgressBar({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const scaleX = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);
  return (
    <motion.div
      style={{ scaleX, originX: 0 }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-[#F26A32] z-50"
    />
  );
}

/* ─── Floating side label ───────────────────────────────────────── */
function SideLabel({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(scrollYProgress, [0.05, 0.1, 0.9, 0.95], [0, 1, 1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      className="fixed left-6 bottom-16 hidden lg:flex items-center gap-3 z-40 pointer-events-none"
    >
      <span
        className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        Keep scrolling
      </span>
      <span className="w-px h-12 bg-white/20" />
    </motion.div>
  );
}

/* ─── TypewriterReveal main component ──────────────────────────── */
export function TypewriterReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Background shifts from near-black → very dark → dark-orange tinted
  const bg = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8],
    ["#111111", "#0F0F0F", "#120A04"]
  );

  return (
    <>
      <ProgressBar scrollYProgress={scrollYProgress} />
      <SideLabel scrollYProgress={scrollYProgress} />

      {/* Tall scroll container — 500vh of scroll travel */}
      <div
        id="promise"
        ref={containerRef}
        style={{ height: "500vh" }}
        className="relative"
      >
        {/* Sticky viewport */}
        <motion.div
          style={{ backgroundColor: bg }}
          className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-noise"
        >
          {/* Subtle radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(242,106,50,0.07) 0%, transparent 70%)",
            }}
          />

          {/* Low-opacity scribble lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-5"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M-100 450 Q300 300 720 450 T1540 450"
              stroke="#F26A32"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M-100 530 Q400 380 720 530 T1540 530"
              stroke="#F26A32"
              strokeWidth="1"
              fill="none"
            />
          </svg>

          {/* Content stack — each phrase fades in/out as scroll progresses */}
          <div className="max-w-5xl mx-auto px-6 sm:px-10 w-full text-left relative z-10">
            {/* Phrase 1: "We build" (early) */}
            <ScrollPhrase
              text="We build"
              scrollYProgress={scrollYProgress}
              inStart={0.03}
              inEnd={0.12}
              outStart={0.2}
              outEnd={0.28}
              size="xl"
            />

            {/* Phrase 2: "stuff that" */}
            <ScrollPhrase
              text="stuff that"
              scrollYProgress={scrollYProgress}
              inStart={0.18}
              inEnd={0.27}
              outStart={0.35}
              outEnd={0.43}
              size="xl"
            />

            {/* Phrase 3: "actually" in orange */}
            <ScrollPhrase
              text="actually"
              scrollYProgress={scrollYProgress}
              inStart={0.33}
              inEnd={0.42}
              outStart={0.5}
              outEnd={0.58}
              accent={true}
              size="xl"
            />

            {/* Phrase 4: "slaps." */}
            <ScrollPhrase
              text="slaps."
              scrollYProgress={scrollYProgress}
              inStart={0.48}
              inEnd={0.57}
              outStart={0.65}
              outEnd={0.72}
              size="xl"
            />

            {/* Phrase 5: Closing witty line */}
            <ScrollPhrase
              text="Professionally speaking, of course."
              scrollYProgress={scrollYProgress}
              inStart={0.68}
              inEnd={0.76}
              outStart={0.88}
              outEnd={0.95}
              size="sm"
            />
          </div>

          {/* Corner accent: chapter number */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0.05, 0.12], [0, 1]),
            }}
            className="absolute top-10 right-8 sm:right-16 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25 font-sora pointer-events-none"
          >
            02 / The Promise
          </motion.div>

          {/* Orange dot accent, bottom-right */}
          <motion.div
            style={{
              scale: useTransform(scrollYProgress, [0.3, 0.5], [0, 1]),
              opacity: useTransform(scrollYProgress, [0.3, 0.5, 0.85, 0.95], [0, 1, 1, 0]),
            }}
            className="absolute bottom-12 right-12 w-16 h-16 rounded-full bg-[#F26A32] opacity-80 pointer-events-none"
          />
        </motion.div>
      </div>
    </>
  );
}
