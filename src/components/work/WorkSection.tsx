"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { projectsData, ProjectItem } from "@/data/projects";
import { ProjectModal } from "@/components/work/ProjectModal";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
  PanInfo,
} from "framer-motion";

const TOTAL = projectsData.length;
const THETA_STEP = 0.48; // ~27.5 deg per concave step

/* ─── Helper: continuous shortest signed distance across ring [−N/2, N/2) ─── */
function getWrappedOffset(index: number, progress: number, total: number): number {
  const raw = index - progress;
  const wrapped = ((((raw % total) + total) + total / 2) % total) - total / 2;
  return wrapped;
}

/* ─── Individual 3D Concave Slide Card ──────────────────────────────────────── */
interface ConcaveCardProps {
  project: ProjectItem;
  index: number;
  smoothProgress: MotionValue<number>;
  radius: number;
  isActive: boolean;
  onSelect: () => void;
}

function ConcaveCard({
  project,
  index,
  smoothProgress,
  radius,
  isActive,
  onSelect,
}: ConcaveCardProps) {
  const offset = useTransform(smoothProgress, (p) =>
    getWrappedOffset(index, p, TOTAL)
  );

  // True 3D concave cylindrical arc coordinates:
  // Outer wings curve forward (+Z) and angle inward toward the viewer.
  const x = useTransform(offset, (d) => radius * Math.sin(d * THETA_STEP));
  const z = useTransform(
    offset,
    (d) => radius * (1 - Math.cos(d * THETA_STEP)) - 50
  );
  const rotateY = useTransform(
    offset,
    (d) => -(d * THETA_STEP * 180) / Math.PI
  );
  const scale = useTransform(
    offset,
    [-1.6, -1, 0, 1, 1.6],
    [0.9, 0.96, 1, 0.96, 0.9]
  );
  const opacity = useTransform(
    offset,
    [-1.65, -1.15, 0, 1.15, 1.65],
    [0, 0.8, 1, 0.8, 0]
  );
  const wingShade = useTransform(
    offset,
    [-1.3, -0.35, 0, 0.35, 1.3],
    [0.48, 0.25, 0, 0.25, 0.48]
  );
  const zIndex = useTransform(offset, (d) =>
    Math.round(50 - Math.abs(d) * 12)
  );
  const pointerEvents = useTransform(offset, (d) =>
    Math.abs(d) > 1.45 ? "none" : "auto"
  );

  return (
    <motion.div
      style={{
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        pointerEvents,
        transformStyle: "preserve-3d",
      }}
      onClick={onSelect}
      data-cursor={isActive ? "VIEW" : undefined}
      className={`absolute w-[280px] sm:w-[420px] lg:w-[500px] h-[280px] sm:h-[340px] lg:h-[370px] rounded-3xl overflow-hidden cursor-pointer select-none transition-colors duration-300 border ${
        isActive
          ? "border-[#F26A32]/75 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          : "border-white/15 hover:border-white/35 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
      } bg-[#181818]`}
    >
      {/* Preview Visual */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 500px"
        draggable={false}
        className="object-cover object-center pointer-events-none"
      />

      {/* Base gradient for crisp card footer contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15 pointer-events-none" />

      {/* Dynamic wing dimming so active recessed center shines */}
      <motion.div
        style={{ opacity: wingShade }}
        className="absolute inset-0 bg-black pointer-events-none"
      />

      {/* Card Inner Footer (Minimal, Left-Aligned) */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 z-10">
        <div className="text-left min-w-0">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F26A32] font-sora mb-1 truncate">
            0{index + 1} / {project.category}
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white font-sora tracking-tight truncate">
            {project.title}
          </h3>
        </div>

        {isActive && (
          <span className="shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F26A32] text-white text-xs font-bold font-sora shadow-md">
            Inspect <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Main Interactive Concave Work Carousel ───────────────────────────────── */
export function WorkSection() {
  const [targetIndex, setTargetIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [arcRadius, setArcRadius] = useState(960);

  const dragBase = useRef(0);
  const didDrag = useRef(false);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 175,
    damping: 25,
    mass: 0.7,
  });

  // Responsive cylindrical arc radius so cards fit gracefully across viewports
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setArcRadius(540);
      else if (w < 1024) setArcRadius(780);
      else setArcRadius(980);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  const activeIdx = ((targetIndex % TOTAL) + TOTAL) % TOTAL;
  const activeProject = projectsData[activeIdx];

  const goToRelative = useCallback(
    (delta: number) => {
      setTargetIndex((prev) => {
        const next = prev + delta;
        rawProgress.set(next);
        return next;
      });
    },
    [rawProgress]
  );

  const goToProject = useCallback(
    (idx: number) => {
      setTargetIndex((prev) => {
        const currentMod = ((prev % TOTAL) + TOTAL) % TOTAL;
        let diff = idx - currentMod;
        if (diff > TOTAL / 2) diff -= TOTAL;
        if (diff < -TOTAL / 2) diff += TOTAL;
        const next = prev + diff;
        rawProgress.set(next);
        return next;
      });
    },
    [rawProgress]
  );

  // Horizontal pan / drag gestures on the concave stage
  const dragStride = arcRadius < 600 ? 220 : 340;

  const handlePanStart = () => {
    dragBase.current = targetIndex;
    didDrag.current = false;
  };

  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 8) {
      didDrag.current = true;
    }
    rawProgress.set(dragBase.current - info.offset.x / dragStride);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const projected =
      dragBase.current - (info.offset.x + info.velocity.x * 0.14) / dragStride;
    const snapped = Math.round(projected);
    setTargetIndex(snapped);
    rawProgress.set(snapped);
    setTimeout(() => {
      didDrag.current = false;
    }, 60);
  };

  const handleCardSelect = (idx: number) => {
    if (didDrag.current) return;
    if (idx === activeIdx) {
      setSelectedProject(projectsData[idx]);
    } else {
      goToProject(idx);
    }
  };

  return (
    <section
      id="work"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goToRelative(-1);
        if (e.key === "ArrowRight") goToRelative(1);
      }}
      className="relative min-h-screen bg-[#111111] bg-noise text-white py-20 sm:py-24 flex flex-col justify-between overflow-hidden focus:outline-none select-none"
    >
      {/* Subtle Concave Theater Ambient Backlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 48%, rgba(242,106,50,0.08) 0%, transparent 72%)",
        }}
      />

      {/* Top Header Strip — Clean Baseline Alignment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F26A32] font-sora">
                03 / Selected Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora leading-none tracking-tight text-white">
              Less talking. <span className="text-[#F26A32]">More making.</span>
            </h2>
          </div>

          {/* Right Controls: Slide Counter & Arrow Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-white/40 font-inter">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#F26A32]" />
              Drag to orbit
            </span>
            <span className="text-xs font-mono text-white/60 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
              0{activeIdx + 1} / 0{TOTAL}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToRelative(-1)}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-[#F26A32] hover:border-[#F26A32] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToRelative(1)}
                aria-label="Next project"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-[#F26A32] hover:border-[#F26A32] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── INTERACTIVE 3D CONCAVE CAROUSEL STAGE ── */}
      <motion.div
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] my-4 cursor-grab active:cursor-grabbing touch-pan-y"
        style={{
          perspective: "1150px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        {/* Concave Horizon Arc Guides */}
        <svg
          viewBox="0 0 1200 120"
          fill="none"
          className="absolute inset-x-0 bottom-2 w-full max-w-6xl mx-auto h-16 pointer-events-none opacity-25"
          preserveAspectRatio="none"
        >
          <path
            d="M 40 20 Q 600 108 1160 20"
            stroke="#F26A32"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
        </svg>

        {/* 3D Scene Inner Container */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projectsData.map((project, idx) => (
            <ConcaveCard
              key={project.id}
              project={project}
              index={idx}
              smoothProgress={smoothProgress}
              radius={arcRadius}
              isActive={idx === activeIdx}
              onSelect={() => handleCardSelect(idx)}
            />
          ))}
        </div>
      </motion.div>

      {/* ── BOTTOM ALIGNED DETAILS & PROJECT TAB STRIP ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Active Project Summary Row (Strictly Left-Aligned, Zero Clutter) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-xl text-left min-h-[76px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-sm sm:text-base text-white/75 leading-relaxed font-inter mb-3">
                  {activeProject.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-white/60 px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setSelectedProject(activeProject)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#171717] hover:bg-[#F26A32] hover:text-white text-xs font-bold uppercase tracking-wider font-sora transition-colors shadow-md cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Project Selector Tabs with Shared Animated Indicator */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
          {projectsData.map((project, idx) => {
            const isTabActive = idx === activeIdx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(idx)}
                className="relative text-left pb-3 group cursor-pointer focus:outline-none"
              >
                <span
                  className={`block text-[10px] font-mono mb-1 transition-colors ${
                    isTabActive ? "text-[#F26A32]" : "text-white/35 group-hover:text-white/60"
                  }`}
                >
                  0{idx + 1} · {project.year}
                </span>
                <span
                  className={`block text-xs sm:text-sm font-bold font-sora truncate transition-colors ${
                    isTabActive ? "text-white" : "text-white/45 group-hover:text-white/80"
                  }`}
                >
                  {project.title}
                </span>

                {isTabActive && (
                  <motion.div
                    layoutId="concaveTabIndicator"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F26A32]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Drawer Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
