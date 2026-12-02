"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ─── Single phrase block with crisp supporting hierarchy subtitle ─── */
interface PhraseProps {
  text: string;
  caption: string;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
  accent?: boolean;
}

function ScrollPhrase({
  text,
  caption,
  scrollYProgress,
  inStart,
  inEnd,
  outStart,
  outEnd,
  accent = false,
}: PhraseProps) {
  const opacity = useTransform(
    scrollYProgress,
    [inStart, inEnd, outStart, outEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [inStart, inEnd, outStart, outEnd],
    [48, 0, 0, -40]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2 lg:gap-8 py-2.5 sm:py-3 border-b border-white/10 pointer-events-none select-none"
    >
      <div
        className={`font-sora text-[clamp(2.4rem,6.5vw,6.25rem)] font-extrabold leading-[0.95] tracking-tight ${
          accent ? "text-[#F26A32]" : "text-white"
        }`}
      >
        {text}
      </div>
      <p className="text-xs sm:text-sm text-white/60 font-inter max-w-xs lg:text-right shrink-0">
        {caption}
      </p>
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
        className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45"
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

  const bg = useTransform(
    scrollYProgress,
    [0, 0.45, 0.85],
    ["#111111", "#0F0F0F", "#120A04"]
  );

  return (
    <>
      <ProgressBar scrollYProgress={scrollYProgress} />
      <SideLabel scrollYProgress={scrollYProgress} />

      {/* Snappy 300vh pinned scroll runway */}
      <div
        id="promise"
        ref={containerRef}
        style={{ height: "300vh" }}
        className="relative"
      >
        <motion.div
          style={{ backgroundColor: bg }}
          className="sticky top-0 h-screen flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-16 sm:py-20 overflow-hidden bg-noise"
        >
          {/* Subtle radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(242,106,50,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Top Hierarchy Header */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0.02, 0.1], [0, 1]),
            }}
            className="max-w-6xl mx-auto w-full flex items-center justify-between pt-6 relative z-10 pointer-events-none"
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F26A32] font-sora">
                02 / Studio Standard
              </span>
            </div>
            <span className="text-[11px] font-mono text-white/45 hidden sm:block">
              Design + Engineering under one roof
            </span>
          </motion.div>

          {/* Structured Display + Supporting Captions Stack */}
          <div className="max-w-6xl mx-auto w-full my-auto relative z-10 border-t border-white/10">
            <ScrollPhrase
              text="Brand identity"
              caption="Visual systems, typography & positioning designed to stick."
              scrollYProgress={scrollYProgress}
              inStart={0.04}
              inEnd={0.14}
              outStart={0.82}
              outEnd={0.94}
            />

            <ScrollPhrase
              text="Custom software"
              caption="POS platforms, storefronts & web apps built for daily operations."
              scrollYProgress={scrollYProgress}
              inStart={0.18}
              inEnd={0.3}
              outStart={0.82}
              outEnd={0.94}
            />

            <ScrollPhrase
              text="built to perform."
              caption="Next.js, TypeScript & full source-code ownership included."
              scrollYProgress={scrollYProgress}
              inStart={0.34}
              inEnd={0.48}
              outStart={0.84}
              outEnd={0.96}
              accent={true}
            />

            <ScrollPhrase
              text="Zero fluff."
              caption="Direct maker communication and weekly live staging links."
              scrollYProgress={scrollYProgress}
              inStart={0.52}
              inEnd={0.66}
              outStart={0.86}
              outEnd={0.98}
            />
          </div>

          {/* Bottom Anchor Cue */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0.55, 0.72, 0.9, 1], [0, 1, 1, 0]),
            }}
            className="max-w-6xl mx-auto w-full flex items-center justify-between text-xs text-white/45 font-inter relative z-10 pointer-events-none"
          >
            <span>Next up: software &amp; systems we build</span>
            <span className="font-sora font-semibold text-[#F26A32]">
              Scroll to products &darr;
            </span>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
