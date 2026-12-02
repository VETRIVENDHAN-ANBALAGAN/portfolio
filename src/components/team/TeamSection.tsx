"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { teamData } from "@/data/team";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Plus } from "lucide-react";

/* ─── Isolated Black Scroll Intro ("MEET THE MACHIIS.") ───────── */
function MeetMachiiBlackIntro() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Glow intensity & scroll progress indicator
  const glowScale = useTransform(scrollYProgress, [0.1, 0.7], [0.7, 1.35]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.35, 0.85, 1],
    [0, 1, 0.9, 0.2]
  );
  const progressScaleX = useTransform(scrollYProgress, [0.02, 0.96], [0, 1]);

  // Beat 1: "MEET" — white
  const meetOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.16, 0.82, 0.96],
    [0, 1, 1, 0]
  );
  const meetY = useTransform(scrollYProgress, [0.02, 0.2], [90, 0]);
  const meetX = useTransform(scrollYProgress, [0.02, 0.3], [-40, 0]);
  const meetScale = useTransform(scrollYProgress, [0.02, 0.6], [0.84, 1.03]);

  // Beat 2: "THE" — cool neutral grey
  const theOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.34, 0.82, 0.96],
    [0, 1, 1, 0]
  );
  const theY = useTransform(scrollYProgress, [0.18, 0.36], [80, 0]);
  const theX = useTransform(scrollYProgress, [0.18, 0.44], [50, 0]);
  const theScale = useTransform(scrollYProgress, [0.18, 0.7], [0.85, 1.02]);

  // Beat 3: "MACHIIS." — BrandMachii warm orange (#F26A32)
  const machiisOpacity = useTransform(
    scrollYProgress,
    [0.34, 0.52, 0.85, 0.98],
    [0, 1, 1, 0]
  );
  const machiisY = useTransform(scrollYProgress, [0.34, 0.54], [100, 0]);
  const machiisScale = useTransform(
    scrollYProgress,
    [0.34, 0.78],
    [0.78, 1.04]
  );

  // Subtle footer line
  const footerOpacity = useTransform(
    scrollYProgress,
    [0.54, 0.68, 0.86, 0.98],
    [0, 1, 1, 0]
  );
  const footerY = useTransform(scrollYProgress, [0.54, 0.68], [24, 0]);

  return (
    <div
      ref={containerRef}
      style={{ height: "320vh" }}
      className="relative bg-[#0A0A0A]"
    >
      <div className="sticky top-0 h-screen w-full bg-[#0A0A0A] bg-noise flex flex-col justify-between overflow-hidden px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Scroll-driven warm orange radial aura */}
        <motion.div
          style={{
            scale: glowScale,
            opacity: glowOpacity,
            background:
              "radial-gradient(ellipse 65% 55% at 50% 55%, rgba(242,106,50,0.14) 0%, transparent 70%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* Subtle Top Kicker Bar */}
        <motion.div
          style={{ opacity: meetOpacity }}
          className="relative z-10 flex items-center justify-between pt-12 sm:pt-10"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#F26A32]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#F26A32] font-sora">
              07 / The Humans
            </span>
          </div>
          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-white/30">
            BrandMachii Crew
          </span>
        </motion.div>

        {/* Giant Screen-Filling Words */}
        <div className="relative z-10 w-full my-auto flex flex-col justify-center select-none pointer-events-none">
          <motion.div
            style={{
              opacity: meetOpacity,
              y: meetY,
              x: meetX,
              scale: meetScale,
            }}
            className="text-[clamp(3.2rem,15.5vw,13.5rem)] font-extrabold font-sora leading-[0.86] tracking-[-0.04em] text-white origin-left"
          >
            MEET
          </motion.div>

          <motion.div
            style={{
              opacity: theOpacity,
              y: theY,
              x: theX,
              scale: theScale,
            }}
            className="text-[clamp(3.2rem,15.5vw,13.5rem)] font-extrabold font-sora leading-[0.86] tracking-[-0.04em] text-[#737373] sm:pl-[14vw] origin-center"
          >
            THE
          </motion.div>

          <motion.div
            style={{
              opacity: machiisOpacity,
              y: machiisY,
              scale: machiisScale,
            }}
            className="text-[clamp(3.2rem,15.5vw,13.5rem)] font-extrabold font-sora leading-[0.86] tracking-[-0.04em] text-[#F26A32] sm:text-right origin-right"
          >
            MACHIIS.
          </motion.div>
        </div>

        {/* Bottom Prompt Pulling into Full-Screen Cards (Supporting Hierarchy) */}
        <motion.div
          style={{ opacity: footerOpacity, y: footerY }}
          className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-5"
        >
          <p className="text-xs sm:text-sm text-white/65 font-inter max-w-xl">
            Direct access to the designers &amp; engineers building your product &mdash; one Machii live in the frame, seven seats reserved for upcoming crew.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F26A32] font-sora shrink-0">
            Enter Roster <ArrowDown className="w-3.5 h-3.5" />
          </span>
        </motion.div>

        {/* Bottom-edge scroll progress hairline */}
        <motion.div
          style={{ scaleX: progressScaleX, originX: 0 }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F26A32]"
        />
      </div>
    </div>
  );
}

/* ─── Full-Screen Machiis Card Grid ───────────────────────────── */
export function TeamSection() {
  return (
    <section id="team" className="relative select-none">
      {/* Isolated Black Scroll-Reveal Intro */}
      <MeetMachiiBlackIntro />

      {/* Full-Screen 8-Card Roster Wall (1 Uploaded Machii + 7 Empty Dummy Cards) */}
      <div className="w-full min-h-screen bg-white pt-20 pb-4 px-3 sm:pt-22 sm:pb-5 sm:px-5 lg:px-6 flex">
        <div className="w-full min-h-[calc(100vh-6rem)] sm:min-h-[calc(100vh-6.75rem)] grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 sm:gap-4">
          {teamData.map((member, idx) =>
            member.isFilled && member.image ? (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full min-h-[290px] sm:min-h-[400px] lg:min-h-0 rounded-2xl sm:rounded-3xl bg-white border border-[#E5E5E5] hover:border-[#F26A32] overflow-hidden group shadow-xs hover:shadow-xl transition-all duration-300"
              >
                {/* Uploaded Portrait (with built-in #F26A32 circle) */}
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />

                {/* Top Index Pill */}
                <div className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#E5E5E5] text-[11px] font-bold text-[#F26A32] font-sora">
                    {member.index}
                  </span>
                </div>

                {/* Simple Name Pill */}
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#171717]/90 backdrop-blur-sm text-white shadow-md">
                    <span className="w-2 h-2 rounded-full bg-[#F26A32]" />
                    <span className="text-xs sm:text-sm font-extrabold font-sora tracking-tight">
                      {member.name}
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full min-h-[290px] sm:min-h-[400px] lg:min-h-0 rounded-2xl sm:rounded-3xl bg-[#F7F7F7] border border-dashed border-[#DCDCDC] hover:border-[#F26A32]/50 hover:bg-[#FFF9F6] transition-all duration-300 p-4 sm:p-6 flex flex-col justify-between group"
              >
                {/* Top Slot Number */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-sora text-[#A3A3A3] group-hover:text-[#F26A32] transition-colors">
                    {member.index}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DCDCDC] group-hover:bg-[#F26A32] transition-colors" />
                </div>

                {/* Center Empty Circle Echo */}
                <div className="flex items-center justify-center my-auto">
                  <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border border-dashed border-[#DCDCDC] group-hover:border-[#F26A32]/40 flex items-center justify-center transition-colors">
                    <Plus className="w-5 h-5 text-[#C4C4C4] group-hover:text-[#F26A32] transition-colors" />
                  </div>
                </div>

                {/* Bottom Simple Placeholder Label */}
                <div>
                  <p className="text-sm sm:text-base font-bold font-sora text-[#737373] group-hover:text-[#171717] transition-colors">
                    {member.name}
                  </p>
                  <p className="text-[11px] font-inter text-[#A3A3A3]">
                    Slot reserved
                  </p>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
