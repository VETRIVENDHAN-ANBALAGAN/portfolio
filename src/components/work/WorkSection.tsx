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

/* ─── Subtle organic drift offsets per active slide for the orange smudge ─── */
const SMUDGE_SHIFTS = [
  { x: -18, y: 10, rotate: -6, scale: 1.04 },
  { x: 22, y: -12, rotate: 8, scale: 1.08 },
  { x: -14, y: -14, rotate: -4, scale: 1.02 },
  { x: 18, y: 12, rotate: 6, scale: 1.06 },
];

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
    [0, 0.88, 1, 0.88, 0]
  );
  // Bright sunlit studio haze veil on outer angled wings (keeps interface bright, zero black muddiness)
  const wingHaze = useTransform(
    offset,
    [-1.3, -0.35, 0, 0.35, 1.3],
    [0.45, 0.22, 0, 0.22, 0.45]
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
      className={`absolute w-[280px] sm:w-[420px] lg:w-[500px] h-[280px] sm:h-[340px] lg:h-[370px] rounded-3xl overflow-hidden cursor-pointer select-none transition-all duration-300 bg-white ${
        isActive
          ? "border-2 border-[#F26A32] shadow-[0_32px_80px_-12px_rgba(242,106,50,0.48),0_12px_36px_-8px_rgba(255,107,44,0.3)]"
          : "border border-[#E6DCD4] hover:border-[#F26A32]/50 shadow-[0_18px_40px_rgba(23,23,23,0.08)]"
      }`}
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

      {/* Active card: smudged energetic orange mist gradient footer; Wing cards: crisp bright white glass gradient */}
      <div
        className={`absolute inset-x-0 bottom-0 h-[55%] pointer-events-none transition-opacity duration-300 ${
          isActive
            ? "bg-gradient-to-t from-[#F26A32] via-[#F26A32]/75 to-transparent"
            : "bg-gradient-to-t from-white/95 via-white/75 to-transparent"
        }`}
      />

      {/* Soft bright haze over side wing cards so centered card pops forward in color */}
      <motion.div
        style={{ opacity: wingHaze }}
        className="absolute inset-0 bg-[#FFF7F2] pointer-events-none"
      />

      {/* Card Inner Footer (Minimal, Left-Aligned) */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 z-10">
        <div className="text-left min-w-0">
          <p
            className={`text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] font-sora mb-1 truncate ${
              isActive ? "text-white/90" : "text-[#F26A32]"
            }`}
          >
            0{index + 1} / {project.category}
          </p>
          <h3
            className={`text-xl sm:text-2xl font-extrabold font-sora tracking-tight truncate ${
              isActive ? "text-white" : "text-[#171717]"
            }`}
          >
            {project.title}
          </h3>
        </div>

        {isActive && (
          <span className="shrink-0 inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-[#F26A32] text-xs font-extrabold font-sora shadow-md">
            Inspect <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Main Interactive Concave Work Carousel (Bright Energetic Orange UI) ─── */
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
  const smudgeShift = SMUDGE_SHIFTS[activeIdx];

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
      className="relative min-h-screen bg-gradient-to-b from-[#FFF1E8] via-[#FFF9F5] to-[#FFFFFF] text-[#171717] py-20 sm:py-24 flex flex-col justify-between overflow-hidden border-b border-[#EAEAEA] focus:outline-none select-none"
    >
      {/* Top Header Strip — Crisp Bright Baseline Alignment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#171717]/10">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F26A32] font-sora">
                03 / Selected Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora leading-none tracking-tight text-[#171717]">
              Less talking. <span className="text-[#F26A32]">More making.</span>
            </h2>
          </div>

          {/* Right Controls: Slide Counter & Bright Tactile Arrow Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#737373] font-inter">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#F26A32]" />
              Drag to orbit
            </span>
            <span className="text-xs font-mono font-semibold text-[#171717] px-3 py-1.5 rounded-full border border-[#E5E5E5] bg-white shadow-2xs">
              0{activeIdx + 1} / 0{TOTAL}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToRelative(-1)}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full border border-[#E5E5E5] bg-white hover:bg-[#F26A32] hover:border-[#F26A32] text-[#171717] hover:text-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToRelative(1)}
                aria-label="Next project"
                className="w-10 h-10 rounded-full border border-[#E5E5E5] bg-white hover:bg-[#F26A32] hover:border-[#F26A32] text-[#171717] hover:text-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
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
        {/* Smudged Energetic Orange Ambient Aura FOR Active Center Card */}
        <motion.div
          animate={{
            x: smudgeShift.x,
            y: smudgeShift.y,
            rotate: smudgeShift.rotate,
            scale: smudgeShift.scale,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
        >
          {/* Wide feathered smudge */}
          <div className="absolute w-[340px] sm:w-[540px] lg:w-[680px] h-[260px] sm:h-[340px] rounded-full bg-[#F26A32]/35 blur-[76px]" />
          {/* Vibrant energetic core smudge */}
          <div className="absolute w-[240px] sm:w-[390px] lg:w-[470px] h-[200px] sm:h-[260px] rounded-full bg-[#FF6B2C]/45 blur-[46px]" />
          {/* Soft warm amber-coral edge smudge */}
          <div className="absolute translate-x-10 -translate-y-6 w-[220px] sm:w-[330px] h-[180px] rounded-full bg-[#FF9A5C]/45 blur-[56px]" />
        </motion.div>

        {/* Concave Horizon Arc Guide */}
        <svg
          viewBox="0 0 1200 120"
          fill="none"
          className="absolute inset-x-0 bottom-2 w-full max-w-6xl mx-auto h-16 pointer-events-none opacity-35"
          preserveAspectRatio="none"
        >
          <path
            d="M 40 20 Q 600 108 1160 20"
            stroke="#F26A32"
            strokeWidth="1.25"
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
        {/* Active Project Summary Row (Bright Clean Alignment) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#171717]/10">
          <div className="max-w-xl text-left min-h-[76px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed font-inter mb-3">
                  {activeProject.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-[#171717] px-2.5 py-0.5 rounded bg-white border border-[#E5E5E5] shadow-2xs"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F26A32] text-white hover:bg-[#171717] text-xs font-bold uppercase tracking-wider font-sora transition-colors shadow-md cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Project Selector Tabs with Shared Animated Energetic Orange Indicator */}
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
                    isTabActive
                      ? "text-[#F26A32] font-bold"
                      : "text-[#A3A3A3] group-hover:text-[#737373]"
                  }`}
                >
                  0{idx + 1} · {project.year}
                </span>
                <span
                  className={`block text-xs sm:text-sm font-bold font-sora truncate transition-colors ${
                    isTabActive
                      ? "text-[#171717]"
                      : "text-[#737373] group-hover:text-[#171717]"
                  }`}
                >
                  {project.title}
                </span>

                {isTabActive && (
                  <motion.div
                    layoutId="concaveTabIndicator"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#F26A32]"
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
