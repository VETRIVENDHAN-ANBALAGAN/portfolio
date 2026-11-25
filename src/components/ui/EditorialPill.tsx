"use client";

import React from "react";
import { motion } from "framer-motion";

interface EditorialPillProps {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
}

export function EditorialPill({
  children,
  rotate = -2,
  className = "",
}: EditorialPillProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.06, rotate: 0, y: -2 }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
      style={{ rotate: `${rotate}deg` }}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F3F3] border border-[#E5E5E5] text-xs font-bold text-[#171717] font-sora shadow-2xs hover:border-[#F26A32]/50 hover:bg-white transition-colors cursor-pointer select-none mx-1.5 align-middle ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32] shrink-0" />
      <span>{children}</span>
    </motion.span>
  );
}
