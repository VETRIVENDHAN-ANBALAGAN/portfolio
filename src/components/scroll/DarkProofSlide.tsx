"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* ─── Project card data ─────────────────────────────────────────── */
const proofItems = [
  {
    id: "hypercart",
    index: "01",
    name: "HyperCart",
    category: "Headless Commerce",
    tagline: "0.6s checkout. No drama.",
    desc: "An e-commerce engine built for brands that refuse to lose customers at the final click.",
    tech: ["Next.js", "TypeScript", "Stripe"],
    side: "left" as const,
  },
  {
    id: "kura",
    index: "02",
    name: "Studio Kura",
    category: "Brand Identity",
    tagline: "Quiet. Confident. Unmissable.",
    desc: "A complete visual language for a Tokyo-based creative studio — editorial layouts, zero noise.",
    tech: ["Branding", "Motion", "Web"],
    side: "right" as const,
  },
  {
    id: "pulsestack",
    index: "03",
    name: "PulseStack",
    category: "SaaS Platform",
    tagline: "Millions of signals. One clear view.",
    desc: "Real-time telemetry dashboard that turned server chaos into actionable clarity.",
    tech: ["React", "WebSocket", "Postgres"],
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
        x: fromLeft ? -120 : 120,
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
        delay: cardIndex * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative cursor-pointer"
    >
      <div className="relative border border-white/8 rounded-2xl overflow-hidden hover:border-[#F26A32]/40 transition-all duration-500 bg-white/[0.03] hover:bg-white/[0.06]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-6 pb-0">
          <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#F26A32] font-sora">
            {item.index}
          </span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-white/30 font-sora">
            {item.category}
          </span>
        </div>

        {/* Large project name */}
        <div className="px-6 pt-4 pb-2">
          <h3 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold font-sora text-white leading-none tracking-tight group-hover:text-[#F26A32] transition-colors duration-500">
            {item.name}
          </h3>
          <p className="text-sm text-[#F26A32] font-sora font-semibold mt-2">
            {item.tagline}
          </p>
        </div>

        {/* Description + tech row */}
        <div className="px-6 pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mt-4">
          <p className="text-sm text-white/50 leading-relaxed max-w-sm font-inter">
            {item.desc}
          </p>
          <div className="flex flex-wrap gap-2 shrink-0">
            {item.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10 text-white/40 font-sora"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Hover overlay: view project */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-[#F26A32]/10 backdrop-blur-sm rounded-2xl"
        >
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F26A32] text-white font-semibold text-sm font-sora shadow-lg">
            View Case Study <ArrowUpRight className="w-4 h-4" />
          </span>
        </motion.div>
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
      className="relative bg-[#111111] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle warm radial behind content */}
      <motion.div
        style={{
          opacity: bgOpacity,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(242,106,50,0.05) 0%, transparent 70%)",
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
        {/* Starburst */}
        <circle cx="1300" cy="150" r="80" stroke="#F26A32" strokeWidth="0.5" fill="none" />
        <circle cx="1300" cy="150" r="50" stroke="#F26A32" strokeWidth="0.5" fill="none" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1={1300 + 95 * Math.cos((deg * Math.PI) / 180)}
            y1={150 + 95 * Math.sin((deg * Math.PI) / 180)}
            x2={1300 - 95 * Math.cos((deg * Math.PI) / 180)}
            y2={150 - 95 * Math.sin((deg * Math.PI) / 180)}
            stroke="#F26A32"
            strokeWidth="0.5"
          />
        ))}
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-16 sm:mb-24 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#F26A32]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A32] font-sora">
                03 / The Proof
              </span>
            </div>
            <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-extrabold font-sora text-white leading-none tracking-tight">
              Less talking.
              <br />
              <span className="text-[#F26A32]">More making.</span>
            </h2>
          </div>
          <p className="text-sm text-white/40 max-w-xs leading-relaxed font-inter sm:text-right">
            Real projects. Real problems. No fabricated case studies,
            inflated metrics or stock-photo clients.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {proofItems.map((item, i) => (
            <ProofCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Bottom pull */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-white/25 text-sm font-inter">
            More projects are cooking. Some under NDA. Some just not ready to show yet.
          </p>
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F26A32] hover:gap-3 transition-all font-sora group"
          >
            See full portfolio{" "}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
