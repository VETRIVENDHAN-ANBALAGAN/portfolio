"use client";

import React from "react";
import { teamData } from "@/data/team";
import { motion } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

export function TeamSection() {
  return (
    <section id="team" className="py-28 sm:py-40 bg-white relative border-b border-[#E5E5E5] overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 sm:mb-20 pb-8 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              08 / The Humans
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#171717] font-sora leading-none tracking-tight">
              Meet the <br />
              <span className="text-[#F26A32]">machiis.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#737373] max-w-sm leading-relaxed font-inter sm:text-right">
            The actual designers, engineers, and creative leads who will be actively thinking about and building your project.
          </p>
        </div>

        {/* Editorial Role-First Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamData.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 sm:p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#171717] transition-all flex flex-col justify-between group shadow-xs hover:shadow-lg"
            >
              <div>
                {/* Role as Primary Headline */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black tracking-[0.2em] uppercase text-[#F26A32] font-sora">
                    Lead 0{idx + 1}
                  </span>
                  <span className="text-xs font-mono text-[#737373] bg-white border border-[#E5E5E5] px-2.5 py-0.5 rounded-full">
                    {member.specialty.split(",")[0]}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-sora tracking-tight leading-tight mb-2 group-hover:text-[#F26A32] transition-colors">
                  {member.role}
                </h3>

                <p className="text-sm font-semibold text-[#737373] font-sora mb-6">
                  {member.name}
                </p>

                <p className="text-sm sm:text-base text-[#737373] leading-relaxed font-inter mb-8">
                  {member.bio}
                </p>
              </div>

              <div>
                {/* Studio Quirk Quote Badge */}
                <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] mb-6 text-xs text-[#737373] font-inter">
                  <span className="font-bold text-[#171717] font-sora block mb-1">
                    Studio Truth:
                  </span>
                  &ldquo;{member.quirk}&rdquo;
                </div>

                {/* Focus Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#EAEAEA]">
                  {member.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#F3F3F3] text-[#171717]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
