"use client";

import React, { useState } from "react";
import { servicesData, ServiceItem } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>(servicesData[0].id);
  const activeService = servicesData.find((s) => s.id === activeTab) || servicesData[0];

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#FAFAFA] border-t border-[#F3F3F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Our Capabilities"
          title="What we bring to the table."
          subtitle="Four focused disciplines engineered to turn business objectives into high-converting digital realities. No filler, no vague consulting."
        />

        {/* Tab Navigation Pill Strip */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-2 border-b border-[#E5E5E5]">
          {servicesData.map((service) => {
            const isActive = service.id === activeTab;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive
                    ? "bg-[#171717] text-white shadow-md"
                    : "bg-white text-[#737373] hover:text-[#171717] hover:bg-[#F3F3F3] border border-[#E5E5E5]"
                }`}
              >
                <span className={`text-[10px] ${isActive ? "text-[#F26A32]" : "text-[#737373]"}`}>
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="rounded-3xl bg-white border border-[#E5E5E5] p-6 sm:p-10 lg:p-12 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Scope & Overview */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm font-extrabold text-[#F26A32] font-sora">
                      Service Pillar {activeService.index}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]" />
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F3F3F3] text-[#171717]">
                      {activeService.visualMetric}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold text-[#171717] font-sora mb-4">
                    {activeService.title}
                  </h3>
                  <p className="text-base sm:text-lg text-[#F26A32] font-medium mb-6">
                    {activeService.tagline}
                  </p>
                  <p className="text-base text-[#737373] leading-relaxed mb-8 font-inter">
                    {activeService.description}
                  </p>
                </div>

                {/* What problems it solves */}
                <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E5E5]/60 mb-6 lg:mb-0">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#F26A32]" />
                    Problems We Solve
                  </h4>
                  <ul className="space-y-2">
                    {activeService.problemsSolved.map((prob, i) => (
                      <li key={i} className="text-xs sm:text-sm text-[#737373] flex items-start gap-2">
                        <span className="text-[#F26A32] font-bold">✕</span>
                        <span>{prob}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Deliverables Checklist & CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#171717] text-white p-6 sm:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F26A32] font-sora mb-4">
                    Tangible Deliverables
                  </p>
                  <h4 className="text-lg font-bold text-white font-sora mb-6">
                    What you actually receive:
                  </h4>
                  <ul className="space-y-3.5 mb-8">
                    {activeService.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-neutral-400">Need this built?</p>
                    <p className="text-sm font-bold text-white">Let&apos;s map your scope</p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F26A32] text-white text-xs font-semibold hover:bg-[#dc5822] transition-colors"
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
