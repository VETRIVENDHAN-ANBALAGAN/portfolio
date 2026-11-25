"use client";

import React from "react";
import { motion } from "framer-motion";

export function KineticWordmark() {
  const letters = "BRANDMACHII".split("");

  return (
    <div className="overflow-hidden py-4 select-none">
      <div className="flex items-center justify-between flex-wrap gap-1 md:gap-3">
        {letters.map((letter, idx) => (
          <motion.span
            key={idx}
            whileHover={{
              y: -18,
              color: "#F26A32",
              scale: 1.12,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 12,
            }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold font-sora tracking-tighter text-[#171717] cursor-pointer inline-block will-change-transform transition-colors duration-150"
          >
            {letter}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
