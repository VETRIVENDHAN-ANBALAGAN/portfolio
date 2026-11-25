"use client";

import React from "react";
import { teamData } from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion } from "framer-motion";
import { Smile } from "lucide-react";

export function TeamSection() {
  return (
    <section id="team" className="py-24 sm:py-32 bg-white relative border-t border-[#F3F3F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="The Humans"
          title="Meet the machiis."
          subtitle="The designers, engineers, and creative minds who will actually be thinking about and building your project."
        />

        {/* Editorial Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamData.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] p-6 hover:border-[#171717] transition-all flex flex-col justify-between"
            >
              <div>
                {/* Visual Avatar / Monogram Box */}
                <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-[#171717] to-[#262626] flex flex-col items-center justify-center p-6 text-center mb-6 relative overflow-hidden group">
                  <div className="w-16 h-16 rounded-full bg-[#F26A32]/20 border border-[#F26A32]/40 flex items-center justify-center text-[#F26A32] font-extrabold text-xl font-sora mb-2">
                    {member.name.charAt(0)}
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-300 font-mono">
                    {member.specialty.split(",")[0]}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="text-lg font-extrabold text-[#171717] font-sora">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#F26A32] mt-0.5">
                    {member.role}
                  </p>
                </div>

                <p className="text-xs text-[#737373] leading-relaxed mb-6 font-inter">
                  {member.bio}
                </p>
              </div>

              <div>
                {/* Personality Quirk Note */}
                <div className="p-3 rounded-xl bg-white border border-[#E5E5E5] mb-4 text-[11px] text-[#737373] italic">
                  <span className="font-bold text-[#171717] not-italic block mb-0.5">
                    Studio Quirk:
                  </span>
                  &ldquo;{member.quirk}&rdquo;
                </div>

                {/* Focus Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E5E5]">
                  {member.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F3F3F3] text-[#171717]"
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
