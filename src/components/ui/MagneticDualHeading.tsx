"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

interface MagneticDualHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  maxOffset?: number;
}

export function MagneticDualHeading({
  children,
  className = "",
  as: Component = "h2",
  maxOffset = 5,
}: MagneticDualHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 220, damping: 18, mass: 0.3 };
  const offsetX = useSpring(0, springConfig);
  const offsetY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const dx = ((e.clientX - centerX) / (width / 2)) * maxOffset;
    const dy = ((e.clientY - centerY) / (height / 2)) * maxOffset;

    offsetX.set(dx);
    offsetY.set(dy);
    if (!isHovered) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    offsetX.set(0);
    offsetY.set(0);
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-block cursor-default select-none ${className}`}
    >
      {/* Background Echo Layer (Warm Orange #F26A32 that shifts with cursor) */}
      <motion.div
        style={{
          x: offsetX,
          y: offsetY,
        }}
        aria-hidden="true"
        className="absolute inset-0 z-0 text-[#F26A32] pointer-events-none select-none font-sora will-change-transform opacity-90"
      >
        <Component className={className}>{children}</Component>
      </motion.div>

      {/* Foreground Primary Layer (#171717 Near Black) */}
      <div className="relative z-10 text-[#171717] font-sora pointer-events-none">
        <Component className={className}>{children}</Component>
      </div>
    </div>
  );
}
