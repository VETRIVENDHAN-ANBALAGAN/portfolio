"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Zap, Layers, Cpu, Flame } from "lucide-react";

interface ShowcaseSlide {
  tag: string;
  title: string;
  metric: string;
  quote: string;
  icon: React.ReactNode;
  accent: string;
}

export function ShowcaseMarquee() {
  const slides: ShowcaseSlide[] = [
    {
      tag: "HEADLESS COMMERCE",
      title: "HyperCart Flagship",
      metric: "0.6s checkout flow",
      quote: "Because slow checkout flows are where revenue goes to die.",
      icon: <Zap className="w-4 h-4 text-[#F26A32]" />,
      accent: "#F26A32",
    },
    {
      tag: "DESIGN SYSTEMS",
      title: "Pixel-Perfect Tokens",
      metric: "8px precision grid",
      quote: "We kern typography and tune line-heights until our eyes water.",
      icon: <Layers className="w-4 h-4 text-[#171717]" />,
      accent: "#171717",
    },
    {
      tag: "TURBOPACK ARCHITECTURE",
      title: "Next.js App Router",
      metric: "100% clean TypeScript",
      quote: "Clean, modular code that won't collapse under real customer traffic.",
      icon: <Code className="w-4 h-4 text-[#F26A32]" />,
      accent: "#F26A32",
    },
    {
      tag: "BRUTALIST ARCHIVE",
      title: "Studio Kura Monograph",
      metric: "Award-winning UX",
      quote: "Quiet confidence in every pixel. Zero templates, pure authority.",
      icon: <Flame className="w-4 h-4 text-[#171717]" />,
      accent: "#171717",
    },
    {
      tag: "REAL-TIME TELEMETRY",
      title: "PulseStack SaaS",
      metric: "Sub-50ms streaming",
      quote: "Turning millions of chaotic server metrics into single-screen clarity.",
      icon: <Cpu className="w-4 h-4 text-[#F26A32]" />,
      accent: "#F26A32",
    },
  ];

  // Duplicate for seamless infinite loop
  const duplicatedSlides = [...slides, ...slides, ...slides];

  return (
    <section className="py-12 bg-[#FAFAFA] border-y border-[#E5E5E5] overflow-hidden select-none relative">
      {/* Kicker label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#737373] font-sora">
          <span className="w-2 h-2 rounded-full bg-[#F26A32] animate-pulse" />
          <span>Proof of Craft &bull; The Showcase Reel</span>
        </div>
        <span className="text-xs text-[#737373] hidden sm:block italic">
          (Hover card to inspect)
        </span>
      </div>

      {/* Infinite scrolling track */}
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: [0, -1600] }}
          transition={{
            repeat: Infinity,
            duration: 32,
            ease: "linear",
          }}
          whileHover={{ animationPlayState: "paused" }}
          className="flex gap-6 shrink-0"
        >
          {duplicatedSlides.map((slide, idx) => (
            <div
              key={idx}
              className="w-80 sm:w-96 p-6 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#F26A32]/60 hover:shadow-lg transition-all flex flex-col justify-between shrink-0 group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F26A32] font-sora">
                    {slide.tag}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#F3F3F3] flex items-center justify-center group-hover:bg-[#FFF2EC] transition-colors">
                    {slide.icon}
                  </div>
                </div>

                <h3 className="text-lg font-extrabold text-[#171717] font-sora mb-1 group-hover:text-[#F26A32] transition-colors">
                  {slide.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-600 mb-3">
                  {slide.metric}
                </p>
                <p className="text-xs text-[#737373] leading-relaxed italic">
                  &ldquo;{slide.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#F3F3F3] flex items-center justify-between text-[11px] font-bold text-[#171717]">
                <span>BrandMachii Engineering</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F26A32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
