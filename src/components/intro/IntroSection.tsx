"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Zap, HeartHandshake, Code2 } from "lucide-react";
import {
  SketchCircle,
  FlowingWavyStroke,
  StarburstDoodle,
  AbstractSwirl,
} from "@/components/ui/Scribbles";

export function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const strokeParallaxX = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  const highlights = [
    {
      icon: <Zap className="w-5 h-5 text-[#F26A32]" />,
      title: "Youth-Led & Fast-Moving",
      desc: "No months of boardroom deliberation. We work in nimble weekly sprints to get real products into your customers' hands.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-[#171717]" />,
      title: "Full-Stack Native",
      desc: "We don't hand off static Figma files and wish you luck. We engineer the frontend, APIs, and animations from day one.",
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[#F26A32]" />,
      title: "Direct Access to Makers",
      desc: "You talk directly with the designers and engineers building your work. Zero account managers, zero telephone games.",
    },
  ];

  return (
    <section
      id="intro"
      ref={containerRef}
      className="py-36 sm:py-52 bg-white relative border-t border-[#F3F3F3] overflow-hidden"
    >
      {/* Background flowing strokes with horizontal parallax */}
      <motion.div style={{ x: strokeParallaxX }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/3 -right-20 opacity-20" />
      </motion.div>

      {/* Playful accent doodle */}
      <div className="absolute top-20 left-12 hidden lg:block pointer-events-none">
        <StarburstDoodle className="w-7 h-7 opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left Column: Heading & Philosophy */}
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="About The Studio"
              title="So, who's this Machii?"
              subtitle="Machii (pronounced maa-chee) is our slang for a trusted collaborator, creative partner, and the person in your corner who gets things done."
              className="mb-14"
            />

            {/* Core Philosophy Highlight Card with Parallax */}
            <motion.div
              style={{ y: cardParallaxY }}
              className="p-8 sm:p-10 rounded-3xl bg-[#F8F8F8] border border-[#E5E5E5] relative overflow-hidden shadow-xs"
            >
              <div className="w-2.5 h-full bg-[#F26A32] absolute left-0 top-0" />
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#737373] font-sora">
                  Our Core Philosophy
                </p>
                <AbstractSwirl className="w-6 h-6 opacity-40 text-[#F26A32]" />
              </div>
              <blockquote className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora leading-snug">
                &ldquo;We take ideas seriously. <br />
                <span className="text-[#F26A32]">Ourselves? Not always.&rdquo;</span>
              </blockquote>
              <p className="mt-5 text-sm sm:text-base text-[#737373] leading-relaxed">
                Because building groundbreaking brands and digital software should feel exciting, collaborative, and human — not stiff or bureaucratic.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Editorial Manifesto & Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Studio Micro-stats Strip */}
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-12">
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
                <p className="text-xs text-[#737373] mt-1">Bespoke Code</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora">
                  Sub-1s
                </p>
                <p className="text-xs text-[#737373] mt-1">Speed Focused</p>
              </div>
            </div>

            <div className="mb-16">
              <p className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#171717] font-sora leading-[1.2] mb-8">
                We&apos;re a bunch of creative minds, designers and developers who
                believe{" "}
                <SketchCircle className="font-extrabold text-[#171717]">
                  good ideas
                </SketchCircle>{" "}
                deserve{" "}
                <span className="text-[#F26A32] underline decoration-[#F26A32]/30 decoration-wavy underline-offset-8">
                  better execution.
                </span>
              </p>
              <p className="text-lg sm:text-xl text-[#737373] leading-relaxed font-inter">
                From shaping your brand identity to building your digital products,
                we bring creativity and technology together to make things that
                matter. We bridge the gap between aesthetic sophistication and
                hardcore software engineering so you don&apos;t have to juggle five
                different agencies.
              </p>
            </div>

            {/* Feature Highlights Grid with hover micro-interactions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-[#E5E5E5]">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#F26A32]/50 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FFF2EC] flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-base text-[#171717] font-sora mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#737373] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
