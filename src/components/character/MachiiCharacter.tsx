"use client";

import React, { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { Sparkles, MessageCircle } from "lucide-react";

export function MachiiCharacter({ className = "" }: { className?: string }) {
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [isWinking, setIsWinking] = useState(false);

  const wittyQuotes = [
    "Sup! Scroll down, the good stuff is right below.",
    "No 40-slide corporate decks here. Just real craft.",
    "Yes, I'm Machii. I don't code, but the humans below do.",
    "Built with Next.js & ungodly amounts of filter coffee.",
    "Scroll down. Your business deserves better than a template.",
  ];

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10 to 10 deg
      const y = (e.clientY / innerHeight - 0.5) * 16;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleCharacterClick = () => {
    setIsWinking(true);
    setBubbleIndex((prev) => (prev + 1) % wittyQuotes.length);
    setTimeout(() => setIsWinking(false), 800);
  };

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Interactive Speech Bubble */}
      <motion.div
        key={bubbleIndex}
        initial={{ opacity: 0, y: 10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={handleCharacterClick}
        className="cursor-pointer mb-4 px-4 py-2.5 rounded-2xl bg-white border border-[#E5E5E5] shadow-lg text-xs font-semibold text-[#171717] font-sora flex items-center gap-2 group hover:border-[#F26A32] transition-colors relative z-20"
      >
        <span className="w-2 h-2 rounded-full bg-[#F26A32] animate-pulse shrink-0" />
        <span>&ldquo;{wittyQuotes[bubbleIndex]}&rdquo;</span>
        <span className="text-[10px] text-[#737373] group-hover:text-[#F26A32] font-mono shrink-0">
          (click me)
        </span>

        {/* Speech Bubble Tail */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-[#E5E5E5] rotate-45" />
      </motion.div>

      {/* Main Character Body with Swag & Float Animation */}
      <motion.div
        style={{
          rotateY: springX,
          rotateX: springY,
        }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
        onClick={handleCharacterClick}
        className="cursor-pointer relative w-64 h-80 sm:w-72 sm:h-88 flex items-center justify-center filter drop-shadow-xl"
        title="Click Machii for more wisdom"
      >
        <svg
          viewBox="0 0 280 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          {/* Ambient Lighting Gradients */}
          <defs>
            <linearGradient id="bodyGradient" x1="60" y1="40" x2="220" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.75" stopColor="#F9FAFB" />
              <stop offset="1" stopColor="#E5E7EB" />
            </linearGradient>

            <linearGradient id="shadesReflection" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#F26A32" />
              <stop offset="0.6" stopColor="#171717" />
              <stop offset="1" stopColor="#262626" />
            </linearGradient>

            <linearGradient id="kickGradient" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#F26A32" />
              <stop offset="1" stopColor="#DC5822" />
            </linearGradient>

            <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.08" />
            </filter>
          </defs>

          {/* Character Shadow on Ground */}
          <ellipse cx="140" cy="326" rx="68" ry="10" fill="#171717" fillOpacity="0.09" />
          <ellipse cx="140" cy="326" rx="42" ry="6" fill="#171717" fillOpacity="0.07" />

          {/* BACK ARM / CASUAL POSE */}
          <path
            d="M86 168 C62 185 58 220 72 242 C78 250 90 250 94 240 C98 228 92 195 102 180"
            fill="url(#bodyGradient)"
            stroke="#E5E5E5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* LEGS & SWAGGY SNEAKERS */}
          {/* Left Leg (Straight, confident) */}
          <path
            d="M112 235 L106 295"
            stroke="url(#bodyGradient)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Left Sneaker (Warm Orange Accent High-top) */}
          <g>
            <path
              d="M88 300 C88 290 102 288 116 288 L122 305 L84 312 Z"
              fill="url(#kickGradient)"
            />
            <rect x="80" y="308" width="46" height="8" rx="4" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1" />
            {/* Sneaker Swoosh / Detail */}
            <path d="M92 299 Q106 303 118 295" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Right Leg (Crossed / Casual Angle) */}
          <path
            d="M165 235 C172 260 178 280 188 295"
            stroke="url(#bodyGradient)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Right Sneaker */}
          <g>
            <path
              d="M172 300 C172 290 186 288 200 288 L206 305 L168 312 Z"
              fill="url(#kickGradient)"
            />
            <rect x="164" y="308" width="46" height="8" rx="4" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1" />
            <path d="M176 299 Q190 303 202 295" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* BODY (Smooth, egg-like Vodafone Zoozoo-style torso with swagger tilt) */}
          <path
            d="M102 142 C92 165 90 220 108 245 C122 258 158 258 174 245 C192 220 190 165 178 142 Z"
            fill="url(#bodyGradient)"
            stroke="#E5E5E5"
            strokeWidth="2"
            filter="url(#softGlow)"
          />

          {/* FRONT ARM (Hand in pocket / Resting with relaxed swag) */}
          <path
            d="M176 156 C198 175 204 205 192 232 C186 242 172 240 168 230 C162 216 168 185 160 170"
            fill="url(#bodyGradient)"
            stroke="#E5E5E5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* HEAD (Signature minimalist Vodafone Zoozoo-inspired egg shape) */}
          <ellipse
            cx="140"
            cy="92"
            rx="54"
            ry="62"
            fill="url(#bodyGradient)"
            stroke="#E5E5E5"
            strokeWidth="2.5"
            filter="url(#softGlow)"
          />

          {/* SWAGGY SHADES / SUNGLASSES (Differentiating BrandMachii Identity) */}
          <g className="cursor-pointer transition-transform hover:scale-105">
            {/* Sunglasses Bridge */}
            <path d="M130 92 L150 92" stroke="#171717" strokeWidth="4.5" strokeLinecap="round" />
            
            {/* Left Lens */}
            <path
              d="M98 84 H130 C132 84 133 98 126 106 C120 114 104 114 98 106 C92 98 94 84 98 84 Z"
              fill="url(#shadesReflection)"
              stroke="#171717"
              strokeWidth="3.5"
            />
            {/* Left Lens Glare */}
            <line x1="102" y1="88" x2="114" y2="88" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8" />
            <line x1="103" y1="94" x2="108" y2="94" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />

            {/* Right Lens (or Winking when clicked!) */}
            {isWinking ? (
              <path
                d="M148 98 Q164 112 180 98"
                fill="none"
                stroke="#F26A32"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ) : (
              <g>
                <path
                  d="M150 84 H182 C186 84 188 98 182 106 C176 114 160 114 154 106 C148 98 148 84 150 84 Z"
                  fill="url(#shadesReflection)"
                  stroke="#171717"
                  strokeWidth="3.5"
                />
                <line x1="154" y1="88" x2="166" y2="88" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8" />
                <line x1="155" y1="94" x2="160" y2="94" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
              </g>
            )}

            {/* Sunglasses Temples / Frames extending to ears */}
            <path d="M96 90 L85 86" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M184 90 L195 86" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* SMIRK / SWAGGY SMILE */}
          <path
            d="M136 122 Q148 128 156 121"
            fill="none"
            stroke="#171717"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* WARM ORANGE BRAND HOODIE / SCARF PIN ACCENT */}
          <circle cx="140" cy="144" r="6" fill="#F26A32" />
          <circle cx="140" cy="144" r="3" fill="#FFFFFF" />
        </svg>

        {/* Small floating Sparkle */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute top-8 right-6 text-[#F26A32]"
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Witty Mascot Badge */}
      <div className="mt-2 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F3F3] text-[11px] font-semibold text-[#171717] font-sora">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
          Machii &bull; Head of Vibes & No-Nonsense
        </span>
      </div>
    </div>
  );
}
