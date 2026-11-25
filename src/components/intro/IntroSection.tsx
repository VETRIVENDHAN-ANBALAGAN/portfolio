"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CheckCircle2, Zap, HeartHandshake, Code2 } from "lucide-react";

export function IntroSection() {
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
    <section id="intro" className="py-24 sm:py-32 bg-white relative border-t border-[#F3F3F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Heading & Philosophy */}
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="About The Studio"
              title="So, who's this Machii?"
              subtitle="Machii (pronounced maa-chee) is our slang for a trusted collaborator, creative partner, and the person in your corner who gets things done."
            />

            {/* Core Philosophy Highlight Card */}
            <div className="p-8 rounded-2xl bg-[#F3F3F3] border border-[#E5E5E5] relative overflow-hidden">
              <div className="w-2 h-full bg-[#F26A32] absolute left-0 top-0" />
              <p className="text-xs font-bold uppercase tracking-widest text-[#737373] mb-2 font-sora">
                Our Core Philosophy
              </p>
              <blockquote className="text-xl sm:text-2xl font-extrabold text-[#171717] font-sora leading-snug">
                &ldquo;We take ideas seriously. <br />
                <span className="text-[#F26A32]">Ourselves? Not always.&rdquo;</span>
              </blockquote>
              <p className="mt-4 text-sm text-[#737373] leading-relaxed">
                Because building groundbreaking brands and digital software should feel exciting, collaborative, and human — not stiff or bureaucratic.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Manifesto & Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#171717] font-sora leading-tight mb-8">
                We&apos;re a bunch of creative minds, designers and developers who
                believe{" "}
                <span className="bg-[#FFF2EC] text-[#F26A32] px-2 py-0.5 rounded-md">
                  good ideas deserve better execution.
                </span>
              </p>
              <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-10 font-inter">
                From shaping your brand identity to building your digital products,
                we bring creativity and technology together to make things that
                matter. We bridge the gap between aesthetic sophistication and
                hardcore software engineering so you don&apos;t have to juggle five
                different agencies.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E5E5E5]">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-xl bg-white border border-[#E5E5E5] hover:border-[#F26A32]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F3F3F3] flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-sm text-[#171717] font-sora mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#737373] leading-relaxed">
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
