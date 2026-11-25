"use client";

import React, { useState, useRef } from "react";
import { servicesData, ServiceItem } from "@/data/services";
import { MagneticDualHeading } from "@/components/ui/MagneticDualHeading";
import { EditorialPill } from "@/components/ui/EditorialPill";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  FlowingWavyStroke,
  AbstractSwirl,
} from "@/components/ui/Scribbles";

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<string>(servicesData[0].id);
  const activeService = servicesData.find((s) => s.id === activeTab) || servicesData[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgParallax = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-36 sm:py-52 bg-[#FAFAFA] border-t border-[#F3F3F3] relative overflow-hidden"
    >
      {/* Flowing background stroke with parallax */}
      <motion.div style={{ y: bgParallax }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/3 -right-16 opacity-20" />
      </motion.div>

      <div className="absolute top-24 right-16 hidden lg:block pointer-events-none">
        <AbstractSwirl className="w-10 h-10 opacity-30 text-[#F26A32]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
            Our Disciplines
          </div>

          <div className="mb-4">
            <MagneticDualHeading as="h2" className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora leading-tight">
              What we bring to the table.
            </MagneticDualHeading>
          </div>

          <p className="text-base sm:text-lg text-[#737373] max-w-2xl font-inter leading-relaxed">
            Four focused disciplines engineered to turn business objectives into high-converting digital realities. No filler, no vague consulting.
          </p>
        </div>

        {/* Tab Navigation Pill Strip with generous padding */}
        <div className="flex flex-wrap items-center gap-3 mb-14 pb-4 border-b border-[#E5E5E5]">
          {servicesData.map((service) => {
            const isActive = service.id === activeTab;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`px-5 sm:px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 ${
                  isActive
                    ? "bg-[#171717] text-white shadow-md"
                    : "bg-white text-[#737373] hover:text-[#171717] hover:bg-[#F3F3F3] border border-[#E5E5E5]"
                }`}
              >
                <span className={`text-[10px] font-bold ${isActive ? "text-[#F26A32]" : "text-[#737373]"}`}>
                  {service.index}
                </span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Service Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-3xl bg-white border border-[#E5E5E5] p-8 sm:p-12 lg:p-16 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Column: Scope & Overview */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-sm font-extrabold text-[#F26A32] font-sora">
                      Service Pillar {activeService.index}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]" />
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F3F3F3] text-[#171717]">
                      {activeService.visualMetric}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] font-sora mb-5">
                    {activeService.title}
                  </h3>
                  <p className="text-lg sm:text-xl text-[#F26A32] font-medium mb-8 leading-relaxed">
                    {activeService.tagline}
                  </p>
                  <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-10 font-inter">
                    {activeService.description}
                  </p>
                </div>

                {/* What problems it solves */}
                <div className="p-7 sm:p-8 rounded-2xl bg-[#F9FAFB] border border-[#E5E5E5]/70">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#F26A32]" />
                    Real Problems We Solve
                  </h4>
                  <ul className="space-y-3">
                    {activeService.problemsSolved.map((prob, i) => (
                      <li key={i} className="text-xs sm:text-sm text-[#737373] flex items-start gap-2.5">
                        <span className="text-[#F26A32] font-bold mt-0.5">✕</span>
                        <span>{prob}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Tangible Deliverables & Inquire CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#171717] text-white p-8 sm:p-10 shadow-lg">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F26A32] font-sora mb-4">
                    Tangible Deliverables
                  </p>
                  <h4 className="text-xl font-bold text-white font-sora mb-6">
                    What you actually receive:
                  </h4>
                  <ul className="space-y-4 mb-10">
                    {activeService.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 border-t border-neutral-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-neutral-400">Need this built?</p>
                    <p className="text-sm font-bold text-white">Let&apos;s map your scope</p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F26A32] text-white text-xs font-semibold hover:bg-[#dc5822] transition-colors shadow-xs"
                  >
                    Inquire Now <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
