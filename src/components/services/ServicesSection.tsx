"use client";

import React, { useState } from "react";
import { servicesData } from "@/data/services";
import { Plus, Minus, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>("personal-branding");

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-28 sm:py-40 bg-[#FAFAFA] border-b border-[#E5E5E5] relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 sm:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              05 / Disciplines
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#171717] font-sora leading-none tracking-tight">
              What we bring <br />
              <span className="text-[#F26A32]">to the table.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#737373] max-w-sm leading-relaxed font-inter sm:text-right">
            Four focused offerings. No vague consulting decks, no buzzwords you have to look up. Just real, tangible deliverables.
          </p>
        </div>

        {/* Full-Width Accordion Rows */}
        <div className="flex flex-col border-t border-[#E5E5E5]">
          {servicesData.map((service) => {
            const isOpen = openId === service.id;

            return (
              <div
                key={service.id}
                className={`border-b border-[#E5E5E5] transition-colors duration-300 ${
                  isOpen ? "bg-white" : "hover:bg-white/60"
                }`}
              >
                {/* Accordion Trigger Row */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full py-8 sm:py-10 px-4 sm:px-8 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-6 sm:gap-12">
                    <span
                      className={`text-xl sm:text-3xl font-extrabold font-sora transition-colors ${
                        isOpen ? "text-[#F26A32]" : "text-[#737373] group-hover:text-[#171717]"
                      }`}
                    >
                      {service.index}
                    </span>

                    <div>
                      <h3
                        className={`text-2xl sm:text-4xl lg:text-5xl font-extrabold font-sora tracking-tight transition-colors ${
                          isOpen ? "text-[#171717]" : "text-[#171717] group-hover:text-[#F26A32]"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#737373] font-inter mt-1 hidden sm:block">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline-flex text-xs font-semibold px-3 py-1 rounded-full bg-[#F3F3F3] text-[#171717] font-sora">
                      {service.visualMetric}
                    </span>

                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#171717] border-[#171717] text-white rotate-180"
                          : "bg-white border-[#E5E5E5] text-[#171717] group-hover:border-[#F26A32] group-hover:text-[#F26A32]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                {/* Accordion Expandable Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-8 pb-10 sm:pb-12 pt-2">
                        {/* Expanded description */}
                        <p className="text-base sm:text-lg text-[#171717] font-inter leading-relaxed max-w-3xl mb-10">
                          {service.description}
                        </p>

                        {/* 2-Column Details: Problems vs Deliverables */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-8">
                          {/* Deliverables Column */}
                          <div>
                            <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-[#171717] font-sora">
                              <span className="w-2 h-2 rounded-full bg-[#F26A32]" />
                              <span>Tangible Deliverables</span>
                            </div>
                            <ul className="flex flex-col gap-2.5">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#737373] font-inter"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#F26A32] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Problems Solved Column */}
                          <div>
                            <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-[#171717] font-sora">
                              <AlertCircle className="w-4 h-4 text-neutral-400" />
                              <span>Bottlenecks We Eliminate</span>
                            </div>
                            <ul className="flex flex-col gap-2.5">
                              {service.problemsSolved.map((prob) => (
                                <li
                                  key={prob}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#737373] font-inter"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 shrink-0 mt-2" />
                                  <span>{prob}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Direct CTA */}
                        <div className="flex items-center justify-between pt-4">
                          <span className="text-xs text-[#737373] font-inter">
                            Have a specific project in this category? Let&apos;s map the scope.
                          </span>
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#171717] text-white hover:bg-[#F26A32] text-xs font-semibold font-sora transition-colors shadow-sm"
                          >
                            Inquire for {service.title} <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
