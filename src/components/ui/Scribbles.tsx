"use client";

import React from "react";
import { motion } from "framer-motion";

// Hand-drawn double underline scribble for headings
export function UnderlineScribble({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M3 14C50 4 140 3 277 11M14 17C65 8 185 7 265 14"
        stroke="#F26A32"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

// Flowing organic wavy stroke with low opacity for background depth
export function FlowingWavyStroke({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute w-full select-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M-50 180 C 200 60, 400 320, 650 160 C 900 0, 1050 260, 1250 140"
        stroke="#F26A32"
        strokeWidth="2.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
        className="opacity-20"
      />
      <path
        d="M-40 220 C 180 120, 450 360, 720 200 C 950 60, 1100 300, 1260 210"
        stroke="#F26A32"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="opacity-15"
      />
    </svg>
  );
}

// Playful hand-drawn arrow pointing to key elements
export function CurvedArrow({
  className = "",
  label,
  direction = "down",
}: {
  className?: string;
  label?: string;
  direction?: "down" | "up" | "right";
}) {
  return (
    <div className={`inline-flex items-center gap-2 select-none pointer-events-none ${className}`}>
      {label && (
        <span className="font-handwriting text-xs text-[#F26A32] font-semibold tracking-wide italic">
          {label}
        </span>
      )}
      <svg
        width="46"
        height="38"
        viewBox="0 0 46 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#F26A32]"
      >
        <path
          d="M4 6C16 4 36 12 38 28M38 28L30 25M38 28L42 20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.8"
        />
      </svg>
    </div>
  );
}

// Hand-drawn sketch circle / loop
export function SketchCircle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 160 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -inset-x-3 -inset-y-2 w-[calc(100%+24px)] h-[calc(100%+16px)] pointer-events-none overflow-visible"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M12 32C8 14 38 6 82 8C132 10 152 24 148 40C142 54 98 56 46 52C16 50 6 38 18 24C28 12 60 8 96 10"
          stroke="#F26A32"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}

// Hand-drawn starburst / sparkle doodle
export function StarburstDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-[#F26A32] ${className}`}
    >
      <path
        d="M16 2V30M2 16H30M6 6L26 26M6 26L26 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

// Swirl loop accent
export function AbstractSwirl({ className = "" }: { className?: string }) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-[#F26A32] ${className}`}
    >
      <path
        d="M10 45C12 25 24 10 40 12C52 14 56 28 48 38C38 50 20 44 26 26C30 14 44 20 46 30"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.25"
      />
    </svg>
  );
}
