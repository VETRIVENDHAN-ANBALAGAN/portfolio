"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Zap, Code2, HeartHandshake, CheckCircle2 } from "lucide-react";
import { FlowingWavyStroke, StarburstDoodle } from "@/components/ui/Scribbles";

export function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const valueProps = [
    {
      num: "01",
      title: "Youth-Led & Relentlessly Fast",
      tagline: "Weeks, not fiscal quarters.",
      desc: "No months of boardroom deliberation, billable hours padding, or 40-slide status decks. We work in sharp weekly build sprints, shipping working prototypes you can click on within days.",
      points: ["Weekly deploy cadences", "Rapid interactive prototyping", "No bureaucratic overhead"],
    },
    {
      num: "02",
      title: "Full-Stack Native from Day One",
      tagline: "Design and engineering under one roof.",
      desc: "We don't draw pretty mockups in Figma and throw them over the fence hoping for the best. The same studio crafting your typography and motion curves is optimizing your database queries and edge deployment.",
      points: ["Next.js App Router architecture", "Sub-second page speeds guaranteed", "60fps micro-interactions"],
    },
    {
      num: "03",
      title: "Direct Access to Actual Makers",
      tagline: "Zero account managers. Zero telephone games.",
      desc: "When you have a question or an urgent pivot, you talk directly with the lead designing and coding your project. No intermediaries mistranslating your vision.",
      points: ["Direct Slack / WhatsApp channel", "Honest engineering feedback", "Transparent progress"],
    },
  ];

  return (
    <section
      id="intro"
      ref={containerRef}
      className="py-28 sm:py-40 bg-white relative border-b border-[#F3F3F3] overflow-hidden"
    >
      {/* Decorative background scribble */}
      <motion.div style={{ y: floatY }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/4 -right-16 opacity-20" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-6 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              04 / The Studio
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#171717] font-sora leading-tight tracking-tight mb-8">
              So, who&apos;s this <br />
              <span className="text-[#F26A32]">Machii?</span>
            </h2>

            {/* Phonetic Pronunciation Box */}
            <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-8">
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

            {/* Philosophy Card */}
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
                We believe building digital products should feel creative, ambitious, and deeply human — never stiff.
              </p>
            </div>
          </div>

          {/* Right Column: Numbered Editorial Flow */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Lead manifesto quote */}
            <div className="pb-8 border-b border-[#E5E5E5]">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] font-sora leading-tight tracking-tight mb-4">
                We&apos;re a team of designers and engineers who believe good ideas deserve{" "}
                <span className="text-[#F26A32]">better execution.</span>
              </p>
              <p className="text-base sm:text-lg text-[#737373] leading-relaxed font-inter">
                From shaping your brand identity to engineering full-scale digital platforms, we bridge the gap between aesthetic taste and technical capability.
              </p>
            </div>

            {/* Numbered Value Props Rows */}
            <div className="flex flex-col gap-8">
              {valueProps.map((prop, idx) => (
                <motion.div
                  key={prop.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 sm:p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#F26A32]/60 hover:shadow-md transition-all group"
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-2xl sm:text-3xl font-extrabold font-sora text-[#F26A32]">
                      {prop.num}
                    </span>
                    <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider font-sora">
                      {prop.tagline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] font-sora mb-3 group-hover:text-[#F26A32] transition-colors">
                    {prop.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#737373] leading-relaxed font-inter mb-6">
                    {prop.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#EAEAEA]">
                    {prop.points.map((pt) => (
                      <span
                        key={pt}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] px-3 py-1 rounded-full bg-white border border-[#E5E5E5]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F26A32]" />
                        {pt}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Micro-Stats Summary Strip */}
            <div className="grid grid-cols-3 gap-4 p-6 rounded-2xl bg-[#171717] text-white">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-sora text-[#F26A32]">
                  4
                </p>
                <p className="text-xs text-neutral-400 mt-1">Core Disciplines</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-sora text-white">
                  100%
                </p>
                <p className="text-xs text-neutral-400 mt-1">Bespoke Engineering</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-sora text-[#F26A32]">
                  0
                </p>
                <p className="text-xs text-neutral-400 mt-1">Account Middlemen</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
