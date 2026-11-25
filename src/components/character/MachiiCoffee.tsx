"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function MachiiCoffee({ className = "" }: { className?: string }) {
  const [bubbleText, setBubbleText] = useState("Filter coffee & 60fps animations. That's the secret.");

  const quotes = [
    "Filter coffee & 60fps animations. That's the secret.",
    "No questions are dumb. Except 'Can we make the logo 400% bigger?'",
    "Yes, the code is handwritten. No copy-pasting from 2018 StackOverflow.",
    "Take your time reading. We're not going anywhere.",
    "Ready to build? Scroll to the contact box below.",
  ];

  const handleClick = () => {
    const nextQuote = quotes[(quotes.indexOf(bubbleText) + 1) % quotes.length];
    setBubbleText(nextQuote);
  };

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Speech Bubble */}
      <motion.div
        key={bubbleText}
        initial={{ opacity: 0, scale: 0.9, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={handleClick}
        className="cursor-pointer mb-3 px-4 py-2 rounded-2xl bg-white border border-[#E5E5E5] shadow-md text-xs font-semibold text-[#171717] font-sora flex items-center gap-2 group hover:border-[#F26A32] transition-colors relative z-10"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32] animate-pulse" />
        <span>&ldquo;{bubbleText}&rdquo;</span>
        <span className="text-[10px] text-[#737373] group-hover:text-[#F26A32] font-mono">
          (tap)
        </span>
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-[#E5E5E5] rotate-45" />
      </motion.div>

      {/* Machii holding Coffee Vector */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
        onClick={handleClick}
        className="cursor-pointer relative w-56 h-72 flex items-center justify-center filter drop-shadow-lg"
      >
        <svg
          viewBox="0 0 240 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="coffeeBody" x1="40" y1="30" x2="200" y2="270" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.8" stopColor="#F9FAFB" />
              <stop offset="1" stopColor="#E5E7EB" />
            </linearGradient>
            <linearGradient id="shadesRef" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#F26A32" />
              <stop offset="0.6" stopColor="#171717" />
              <stop offset="1" stopColor="#262626" />
            </linearGradient>
          </defs>

          {/* Floor Shadow */}
          <ellipse cx="120" cy="285" rx="55" ry="8" fill="#171717" fillOpacity="0.08" />

          {/* LEGS */}
          <path d="M95 210 L90 265" stroke="url(#coffeeBody)" strokeWidth="20" strokeLinecap="round" />
          <path d="M145 210 L150 265" stroke="url(#coffeeBody)" strokeWidth="20" strokeLinecap="round" />
          {/* Orange Kicks */}
          <path d="M76 268 C76 260 88 258 100 258 L104 274 L72 278 Z" fill="#F26A32" />
          <path d="M138 268 C138 260 150 258 162 258 L166 274 L134 278 Z" fill="#F26A32" />

          {/* BODY */}
          <path
            d="M86 130 C76 150 76 198 92 220 C104 232 136 232 148 220 C164 198 164 150 154 130 Z"
            fill="url(#coffeeBody)"
            stroke="#E5E5E5"
            strokeWidth="2"
          />

          {/* LEFT ARM (Holding Coffee Mug) */}
          <path
            d="M80 148 C60 162 60 190 76 200 L95 195"
            stroke="url(#coffeeBody)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* COFFEE MUG */}
          <g>
            <rect x="52" y="174" width="22" height="28" rx="4" fill="#F26A32" />
            {/* Mug Handle */}
            <path d="M52 180 C44 180 44 194 52 194" stroke="#F26A32" strokeWidth="3" fill="none" />
            {/* Steam Wisp */}
            <path d="M58 168 Q62 162 58 156" stroke="#F26A32" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M66 170 Q70 164 66 158" stroke="#F26A32" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* RIGHT ARM (Relaxed on hip) */}
          <path
            d="M158 148 C176 162 178 190 164 205 L148 200"
            stroke="url(#coffeeBody)"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* EGG HEAD */}
          <ellipse cx="120" cy="85" rx="46" ry="54" fill="url(#coffeeBody)" stroke="#E5E5E5" strokeWidth="2.5" />

          {/* SWAGGY SUNGLASSES */}
          <g>
            <path d="M112 85 L128 85" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
            <path d="M84 78 H112 C114 78 115 90 110 97 C104 104 90 104 84 97 C78 90 80 78 84 78 Z" fill="url(#shadesRef)" stroke="#171717" strokeWidth="3" />
            <path d="M128 78 H156 C160 78 162 90 156 97 C150 104 136 104 130 97 C124 90 124 78 128 78 Z" fill="url(#shadesRef)" stroke="#171717" strokeWidth="3" />
            <line x1="88" y1="82" x2="98" y2="82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
            <line x1="132" y1="82" x2="142" y2="82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
          </g>

          {/* SMIRK */}
          <path d="M116 112 Q126 118 134 112" fill="none" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        <Sparkles className="w-4 h-4 text-[#F26A32] absolute top-6 right-6 animate-pulse" />
      </motion.div>

      <span className="text-[10px] font-semibold text-[#737373] mt-1 font-mono">
        Machii &bull; Brewing Fresh Code
      </span>
    </div>
  );
}
