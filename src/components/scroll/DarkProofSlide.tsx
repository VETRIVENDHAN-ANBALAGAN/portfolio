"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";

/* ─── Project card data ─────────────────────────────────────────── */
const proofItems = [
  {
    id: "hypercart",
    index: "01",
    name: "HyperCart",
    category: "Headless Commerce",
    tagline: "0.6s checkout. No drama.",
    desc: "An e-commerce engine built for brands that refuse to lose customers at the final click. Built with Next.js, Turbopack and Stripe API.",
    tech: ["Next.js", "TypeScript", "Stripe API", "Tailwind CSS"],
    image: "/projects/hypercart.svg",
    borderAccent: "#F26A32",
    side: "left" as const,
  },
  {
    id: "kura",
    index: "02",
    name: "Studio Kura",
    category: "Brand Identity",
    tagline: "Quiet. Confident. Unmissable.",
    desc: "A complete visual language and spatial monograph for a Tokyo architectural practice — brutalist layouts, zero noise, pure authority.",
    tech: ["Branding", "Motion", "Web Architecture", "Editorial"],
    image: "/projects/kura.svg",
    borderAccent: "#FFFFFF",
    side: "right" as const,
  },
  {
    id: "pulsestack",
    index: "03",
    name: "PulseStack",
    category: "SaaS Platform",
    tagline: "Millions of signals. One clear view.",
    desc: "Real-time telemetry dashboard turning chaotic Kubernetes cluster metrics into clean, single-screen clarity with sub-50ms streaming.",
    tech: ["React", "WebSocket", "Telemetry UI", "Postgres"],
    image: "/projects/pulsestack.svg",
    borderAccent: "#737373",
    side: "left" as const,
  },
];

/* ─── Single proof card ─────────────────────────────────────────── */
function ProofCard({
  item,
  index: cardIndex,
}: {
  item: (typeof proofItems)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const fromLeft = item.side === "left";

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        x: fromLeft ? -100 : 100,
        clipPath: fromLeft
          ? "inset(0 100% 0 0)"
          : "inset(0 0 0 100%)",
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: 0,
              clipPath: "inset(0 0% 0 0)",
            }
          : {}
      }
      transition={{
        duration: 0.9,
        delay: cardIndex * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative cursor-pointer w-full"
    >
      <div
        className="relative border border-white/10 rounded-3xl overflow-hidden hover:border-[#F26A32]/60 transition-all duration-500 bg-white/[0.02] hover:bg-white/[0.05] p-6 sm:p-10 lg:p-12"
        style={{
          borderLeftWidth: "6px",
          borderLeftColor: item.borderAccent,
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left / Info column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Top metadata */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-black tracking-[0.25em] uppercase text-[#F26A32] font-sora">
                {item.index}
              </span>
              <span className="text-white/20">•</span>
              <span className="text-xs font-bold tracking-widest uppercase text-white/40 font-sora">
                {item.category}
              </span>
            </div>

            {/* Giant project name */}
            <h3 className="text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold font-sora text-white leading-none tracking-tight group-hover:text-[#F26A32] transition-colors duration-400">
              {item.name}
            </h3>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-[#F26A32] font-sora font-semibold mt-3 mb-4">
              {item.tagline}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-white/50 leading-relaxed max-w-xl font-inter mb-6">
              {item.desc}
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-semibold tracking-wider px-3.5 py-1.5 rounded-full border border-white/10 text-white/60 bg-white/[0.02] font-sora"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right / Visual Preview Thumbnail Slot */}
          <div className="lg:col-span-5 relative">
            <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-white/10 bg-black/40 relative group-hover:border-[#F26A32]/40 transition-colors">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* View action pill */}
              <div className="absolute bottom-4 right-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717]/90 border border-white/20 text-white text-xs font-semibold font-sora group-hover:bg-[#F26A32] group-hover:border-[#F26A32] transition-colors shadow-lg">
                  Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── DarkProofSlide main component ────────────────────────────── */
export function DarkProofSlide() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section
      id="proof"
      ref={sectionRef}
      className="relative bg-[#111111] py-28 sm:py-36 overflow-hidden bg-noise text-white"
    >
      {/* Subtle warm radial behind content */}
      <motion.div
        style={{
          opacity: bgOpacity,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(242,106,50,0.06) 0%, transparent 70%)",
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Low-opacity flow strokes */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 200 Q400 100 800 200 T1440 200"
          stroke="#F26A32"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 700 Q500 580 900 700 T1440 700"
          stroke="#F26A32"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-16 sm:mb-24 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-white/10"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#F26A32]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A32] font-sora">
                03 / The Proof
              </span>
            </div>
            <h2 className="text-[clamp(2.75rem,7vw,7rem)] font-extrabold font-sora text-white leading-none tracking-tight">
              Less talking.
              <br />
              <span className="text-[#F26A32]">More making.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/50 max-w-sm leading-relaxed font-inter sm:text-right">
            Real projects. Verified problems. No fabricated client rosters or vanity mockups that only exist in Figma.
          </p>
        </motion.div>

        {/* Full-width Cards stack */}
        <div className="flex flex-col gap-8">
          {proofItems.map((item, i) => (
            <ProofCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Bottom pull / transition teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-3 text-white/40 text-sm font-inter">
            <Sparkles className="w-4 h-4 text-[#F26A32]" />
            <span>More projects cooking right now. Some under NDA, some in final deploy.</span>
          </div>
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-[#F26A32] text-white text-xs font-bold font-sora tracking-wider uppercase transition-all duration-300"
          >
            Explore Complete Archive <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
