"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Code, Zap, Layers, Cpu, Flame, Sparkles } from "lucide-react";
import { UnderlineScribble } from "@/components/ui/Scribbles";

interface ShowcaseSlide {
  tag: string;
  title: string;
  metric: string;
  quote: string;
  icon: React.ReactNode;
  accent: string;
}

export function ShowcaseMarquee() {
  const transitionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: transitionRef,
    offset: ["start end", "end start"],
  });

  const quoteOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.7], [0.3, 1, 0.9]);
  const quoteScale = useTransform(scrollYProgress, [0.1, 0.5], [0.96, 1]);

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

  const duplicatedSlides = [...slides, ...slides, ...slides];

  return (
    <div className="relative select-none">
      {/* ── THE EXHALE: Dark-to-Light Transition Band ── */}
      <div
        ref={transitionRef}
        className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#111111] via-[#1a1a1a] to-white text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F26A32] text-xs font-bold uppercase tracking-widest font-sora mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Machii Standard</span>
          </motion.div>

          <motion.blockquote
            style={{ opacity: quoteOpacity, scale: quoteScale }}
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-sora text-white leading-tight tracking-tight relative mb-4"
          >
            &ldquo;Your business deserves more than a Canva template and a generic Squarespace site.&rdquo;
          </motion.blockquote>

          <p className="text-sm sm:text-base text-neutral-400 font-inter font-medium">
            We bridge the gap between world-class brand aesthetic and battle-tested engineering.
          </p>
        </div>
      </div>

      {/* ── SHOWCASE REEL: Clean Infinite Marquee on Pure White ── */}
      <section className="py-12 bg-white border-b border-[#F3F3F3] overflow-hidden">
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
                className="w-80 sm:w-96 p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#F26A32]/60 hover:shadow-lg transition-all flex flex-col justify-between shrink-0 group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F26A32] font-sora">
                      {slide.tag}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E5E5E5] flex items-center justify-center group-hover:bg-[#FFF2EC] group-hover:border-[#F26A32]/30 transition-colors">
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

                <div className="pt-4 mt-4 border-t border-[#EAEAEA] flex items-center justify-between text-[11px] font-bold text-[#171717]">
                  <span>BrandMachii Engineering</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F26A32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
