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
const THETA_STEP = 0.43; // ~24.6 deg per concave slot

/* ─── Continuous shortest signed distance across ring [-N/2, N/2) ─────────── */
function getWrappedOffset(index: number, progress: number, total: number): number {
  const raw = index - progress;
  const half = total / 2;
  return ((((raw % total) + total) + half) % total) - half;
}

/* ─── Drift offsets for layered smudged orange backdrop per active slide ──── */
const SMUDGE_SHIFTS = [
  { x: -24, y: 8, rotate: -6, scale: 1.04 },
  { x: 26, y: -10, rotate: 7, scale: 1.08 },
  { x: -16, y: -12, rotate: -4, scale: 1.03 },
  { x: 22, y: 12, rotate: 5, scale: 1.06 },
  { x: -12, y: 14, rotate: -5, scale: 1.05 },
];

interface StageGeometry {
  cardW: number;
  cardH: number;
  arcRadius: number;
  dragStride: number;
}

function computeStageGeometry(stageWidth: number): StageGeometry {
  if (stageWidth < 640) {
    const cardW = Math.min(Math.max(stageWidth - 36, 260), 340);
    return {
      cardW,
      cardH: Math.round(cardW * 0.62),
      arcRadius: Math.round(cardW * 1.95),
      dragStride: 190,
    };
  }
  if (stageWidth < 1024) {
    const cardW = Math.min(Math.round(stageWidth * 0.56), 460);
    return {
      cardW,
      cardH: Math.round(cardW * 0.6),
      arcRadius: Math.round(cardW * 2.2),
      dragStride: 260,
    };
  }
  const cardW = Math.min(Math.round(stageWidth * 0.45), 580);
  return {
    cardW,
    cardH: Math.round(cardW * 0.58),
    arcRadius: Math.round(cardW * 2.42),
    dragStride: 320,
  };
}

/* ─── Individual 3D Concave Slide Card (Imagery First, Minimal Text) ─────── */
interface ConcaveCardProps {
  project: ProjectItem;
  index: number;
  smoothProgress: MotionValue<number>;
  geometry: StageGeometry;
  isActive: boolean;
  onSelect: () => void;
}

function ConcaveCard({
  project,
  index,
  smoothProgress,
  geometry,
  isActive,
  onSelect,
}: ConcaveCardProps) {
  const { cardW, cardH, arcRadius } = geometry;

  const offset = useTransform(smoothProgress, (p) =>
    getWrappedOffset(index, p, TOTAL)
  );

  // True cylindrical concave arc: outer wing edges angle inward toward viewer,
  // capped cleanly past |d| = 1.25 so wrapping cards fade out softly without zooming toward lens.
  const x = useTransform(offset, (d) => arcRadius * Math.sin(d * THETA_STEP));
  const z = useTransform(offset, (d) => {
    const clampedD = Math.min(Math.abs(d), 1.25);
    return arcRadius * (1 - Math.cos(clampedD * THETA_STEP)) - 52;
  });
  const rotateY = useTransform(
    offset,
    (d) => -(d * THETA_STEP * 180) / Math.PI
  );
  const scale = useTransform(
    offset,
    [-1.6, -1.0, 0, 1.0, 1.6],
    [0.88, 0.96, 1, 0.96, 0.88]
  );
  const opacity = useTransform(
    offset,
    [-1.58, -1.05, 0, 1.05, 1.58],
    [0, 0.9, 1, 0.9, 0]
  );
  const wingHaze = useTransform(
    offset,
    [-1.3, -0.3, 0, 0.3, 1.3],
    [0.36, 0.16, 0, 0.16, 0.36]
  );
  const zIndex = useTransform(offset, (d) =>
    Math.round(50 - Math.abs(d) * 12)
  );
  const pointerEvents = useTransform(offset, (d) =>
    Math.abs(d) > 1.35 ? "none" : "auto"
  );

  return (
    <motion.div
      style={{
        width: cardW,
        height: cardH,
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
      className={`absolute rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer select-none transition-[border-color,box-shadow] duration-300 bg-white ${
        isActive
          ? "border-2 border-[#F26A32] shadow-[0_32px_85px_-12px_rgba(242,106,50,0.55),0_12px_36px_-8px_rgba(255,107,44,0.38)]"
          : "border border-[#E8D5C8] hover:border-[#F26A32]/60 shadow-[0_18px_42px_rgba(23,23,23,0.1)]"
      }`}
    >
      {/* Full-Bleed Crisp Software Showcase Imagery */}
      <Image
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        fill
        sizes="(max-width: 640px) 340px, (max-width: 1024px) 460px, 580px"
        preload={index === 0}
        draggable={false}
        className="object-cover object-center pointer-events-none"
      />

      {/* Active card: subtle energetic orange rim warmth at very bottom edge without covering product */}
      {isActive && (
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F26A32]/35 via-[#F26A32]/10 to-transparent pointer-events-none" />
      )}

      {/* Subtle bright haze over side wing cards */}
      <motion.div
        style={{ opacity: wingHaze }}
        className="absolute inset-0 bg-[#FFF4EC] pointer-events-none"
      />

      {/* Minimal Corner Tag ONLY (leaves >92% of product UI totally unobstructed) */}
      <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 pointer-events-none">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-sora backdrop-blur-md transition-colors ${
            isActive
              ? "bg-[#171717]/85 text-white"
              : "bg-white/85 text-[#171717] border border-black/5"
          }`}
        >
          <span className="text-[#F26A32]">0{index + 1}</span>
          <span>{project.title}</span>
        </span>
      </div>

      {/* Minimal Bottom-Right Inspect Arrow Only on Active Card */}
      {isActive && (
        <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 pointer-events-none">
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F26A32] text-white flex items-center justify-center shadow-lg">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      )}
    </motion.div>
  );
}

/* ─── Main Optimized Interactive 3D Concave Work Carousel ────────────────── */
export function WorkSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [targetIndex, setTargetIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [geometry, setGeometry] = useState<StageGeometry>(() =>
    computeStageGeometry(1280)
  );

  const dragBase = useRef(0);
  const didDrag = useRef(false);
  const wheelLockRef = useRef(false);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 280,
    damping: 32,
    mass: 0.55,
  });

  // Measure actual stage width continuously for mathematically clean wing spacing on all screens
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth || window.innerWidth;
      setGeometry(computeStageGeometry(width));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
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

  // Horizontal pan / swipe gestures (snappy 1:1 follow + momentum projection)
  const handlePanStart = () => {
    dragBase.current = targetIndex;
    didDrag.current = false;
  };

  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 8) {
      didDrag.current = true;
    }
    rawProgress.set(dragBase.current - info.offset.x / geometry.dragStride);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const projected =
      dragBase.current -
      (info.offset.x + info.velocity.x * 0.16) / geometry.dragStride;
    const snapped = Math.round(projected);
    setTargetIndex(snapped);
    rawProgress.set(snapped);
    setTimeout(() => {
      didDrag.current = false;
    }, 60);
  };

  // Horizontal two-finger trackpad swipe (only intercepts strong horizontal swipes; never blocks vertical scroll)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (wheelLockRef.current) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      wheelLockRef.current = true;
      goToRelative(e.deltaX > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 340);
    }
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
      aria-roledescription="carousel"
      aria-label="BrandMachii Software & Product Showcase"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goToRelative(-1);
        if (e.key === "ArrowRight") goToRelative(1);
      }}
      className="relative min-h-screen bg-gradient-to-b from-[#FFEBE0] via-[#FFF4EC] to-[#FFFFFF] text-[#171717] py-16 sm:py-22 flex flex-col justify-between overflow-hidden border-b border-[#EAEAEA] focus:outline-none select-none"
    >
      {/* Top Header Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#171717]/10">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-6 h-px bg-[#F26A32]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F26A32] font-sora">
                03 / Products &amp; Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora leading-none tracking-tight text-[#171717]">
              Less talking. <span className="text-[#F26A32]">More shipping.</span>
            </h2>
          </div>

          {/* Right Controls: Slide Counter & Arrow Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#737373] font-inter">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#F26A32]" />
              Drag or swipe
            </span>
            <span className="text-xs font-mono font-semibold text-[#171717] px-3 py-1.5 rounded-full border border-[#E5D5CA] bg-white shadow-2xs">
              0{activeIdx + 1} / 0{TOTAL}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToRelative(-1)}
                aria-label="Previous software product"
                className="w-10 h-10 rounded-full border border-[#E5D5CA] bg-white hover:bg-[#F26A32] hover:border-[#F26A32] text-[#171717] hover:text-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToRelative(1)}
                aria-label="Next software product"
                className="w-10 h-10 rounded-full border border-[#E5D5CA] bg-white hover:bg-[#F26A32] hover:border-[#F26A32] text-[#171717] hover:text-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── INTERACTIVE 3D CONCAVE CAROUSEL STAGE ── */}
      <motion.div
        ref={stageRef}
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        onWheel={handleWheel}
        className="relative w-full my-4 sm:my-6 cursor-grab active:cursor-grabbing touch-pan-y flex items-center justify-center"
        style={{
          height: geometry.cardH + 64,
          perspective: "1200px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        {/* Ample Multi-Tone Warm Colours Behind Entire Concave Carousel Track */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          {/* Panoramic Sunlit Orange -> Coral -> Amber Stage Wash */}
          <div className="w-[92vw] max-w-[1160px] h-[280px] sm:h-[390px] rounded-full bg-gradient-to-r from-[#FF8E53]/40 via-[#F26A32]/50 to-[#FFB36B]/40 blur-[88px]" />
        </div>

        {/* Dynamic Smudged Energetic Orange Bloom Centered Directly Behind Active Card */}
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
          <div className="absolute w-[320px] sm:w-[520px] lg:w-[660px] h-[230px] sm:h-[340px] rounded-full bg-[#F26A32]/58 blur-[54px]" />
          <div className="absolute -translate-x-12 translate-y-4 w-[240px] sm:w-[390px] h-[190px] sm:h-[260px] rounded-full bg-[#FF6B2C]/55 blur-[46px]" />
          <div className="absolute translate-x-14 -translate-y-6 w-[220px] sm:w-[340px] h-[180px] sm:h-[240px] rounded-full bg-[#FFA257]/52 blur-[58px]" />
        </motion.div>

        {/* Subtle Concave Horizon Arc Guides */}
        <svg
          viewBox="0 0 1200 120"
          fill="none"
          className="absolute inset-x-0 bottom-0 w-full max-w-6xl mx-auto h-14 pointer-events-none opacity-40"
          preserveAspectRatio="none"
        >
          <path
            d="M 40 16 Q 600 108 1160 16"
            stroke="#F26A32"
            strokeWidth="1.25"
            strokeDasharray="6 8"
          />
        </svg>

        {/* 3D Cylindrical Concave Stage */}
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
              geometry={geometry}
              isActive={idx === activeIdx}
              onSelect={() => handleCardSelect(idx)}
            />
          ))}
        </div>
      </motion.div>

      {/* ── CLEAN PRODUCT SUMMARY & 5-TAB NAVIGATION STRIP ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Compact Product Details Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#171717]/10">
          <div className="max-w-2xl text-left min-h-[64px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold font-sora text-[#171717]">
                    {activeProject.title}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F26A32] font-sora">
                    &mdash; {activeProject.category}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed font-inter">
                  {activeProject.tagline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedProject(activeProject)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171717] text-white hover:bg-[#F26A32] text-xs font-bold uppercase tracking-wider font-sora transition-colors shadow-md cursor-pointer"
            >
              <span>Explore {activeProject.title}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Project Selector Tabs with Animated Orange Active Indicator */}
        <div className="flex md:grid md:grid-cols-5 gap-5 md:gap-3 pt-5 overflow-x-auto no-scrollbar">
          {projectsData.map((project, idx) => {
            const isTabActive = idx === activeIdx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(idx)}
                className="relative text-left pb-3 shrink-0 min-w-[130px] md:min-w-0 group cursor-pointer focus:outline-none"
              >
                <span
                  className={`block text-[10px] font-mono mb-0.5 transition-colors ${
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
