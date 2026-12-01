"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";

const WITTY_QUOTES = [
  "Sup! Scroll down — the good stuff is right below.",
  "Yes, the hoodie is BrandMachii orange. Obviously.",
  "No 40-slide corporate decks here. Just real craft.",
  "I don't write TypeScript, but the humans below obsess over it.",
  "60fps or we riot. Your brand deserves better than a template.",
];

export function Machii3D({ className = "" }: { className?: string }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const haloX = useTransform(smoothX, [-1, 1], [14, -14]);
  const haloY = useTransform(smoothY, [-1, 1], [10, -10]);

  useEffect(() => {
    const isPointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isPointerFine) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleCycleQuote = () => {
    setIsPressed(true);
    setQuoteIndex((prev) => (prev + 1) % WITTY_QUOTES.length);
    setTimeout(() => setIsPressed(false), 180);
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none w-full max-w-[460px] mx-auto ${className}`}
      style={{ perspective: "1100px" }}
    >
      {/* Interactive Speech Bubble near Machii's pointing hand */}
      <div className="mb-3 sm:mb-2 lg:absolute lg:-top-5 lg:-right-2 z-30 max-w-[260px] sm:max-w-[280px]">
        <AnimatePresence mode="wait">
          <motion.button
            key={quoteIndex}
            type="button"
            onClick={handleCycleQuote}
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="text-left px-4 py-2.5 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#F26A32] shadow-md text-xs font-semibold text-[#171717] font-sora flex items-start gap-2 group cursor-pointer transition-colors relative"
          >
            <span className="w-2 h-2 rounded-full bg-[#F26A32] mt-1 shrink-0" />
            <span className="leading-snug">
              &ldquo;{WITTY_QUOTES[quoteIndex]}&rdquo;
              <span className="block text-[10px] font-normal text-[#737373] group-hover:text-[#F26A32] mt-0.5 transition-colors">
                Tap Machii for another thought
              </span>
            </span>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* 3D Interactive Stage */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          scale: isPressed ? 0.96 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        onClick={handleCycleQuote}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleCycleQuote();
          }
        }}
        aria-label="Interactive 3D Machii character — click to cycle quotes"
        className="relative flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        {/* Back 3D Depth Layer: Brand Orange Studio Halo */}
        <motion.div
          style={{
            x: haloX,
            y: haloY,
            transform: "translateZ(-40px)",
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] lg:w-[370px] lg:h-[370px] rounded-full bg-[#FFF2EC] border border-[#F26A32]/20 relative flex items-center justify-center">
            <div className="w-[108%] h-[108%] rounded-full border border-dashed border-[#F26A32]/30" />
          </div>
        </motion.div>

        {/* Middle 3D Layer: Floating 3D Character */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          style={{ transform: "translateZ(20px)" }}
          className="relative z-10 flex flex-col items-center"
        >
          <Image
            src="/machii-character.png"
            width={563}
            height={833}
            preload={true}
            alt="Machii — BrandMachii 3D Mascot in brand orange hoodie and sneakers"
            className="w-auto h-[350px] sm:h-[420px] lg:h-[480px] object-contain drop-shadow-[0_22px_36px_rgba(23,23,23,0.14)] group-hover:drop-shadow-[0_28px_44px_rgba(242,106,50,0.22)] transition-all duration-300"
          />
        </motion.div>

        {/* Ground Contact Shadow */}
        <motion.div
          animate={{
            scaleX: [1, 0.9, 1],
            opacity: [0.22, 0.14, 0.22],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="absolute -bottom-2 w-48 sm:w-56 h-5 rounded-full bg-[#171717] blur-md pointer-events-none"
        />
      </motion.div>

      {/* Studio Mascot Badge */}
      <div className="mt-4 relative z-20">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3F3F3] border border-[#E5E5E5] text-[11px] font-semibold text-[#171717] font-sora shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
          Machii &bull; Head of Vibes &amp; No-Nonsense
        </span>
      </div>
    </div>
  );
}
