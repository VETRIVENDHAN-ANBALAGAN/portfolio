"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticDualHeading } from "@/components/ui/MagneticDualHeading";
import { MachiiCoffee } from "@/components/character/MachiiCoffee";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  q: string;
  a: string;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      q: "How fast do you actually move from idea to live deployment?",
      a: "Most branding sprints and bespoke websites launch in 2 to 4 weeks. Full-scale SaaS web applications and custom software tools take 4 to 8 weeks. We ship in weekly milestones, which means you play with real, staging links every single Friday — not mysterious monthly progress reports.",
    },
    {
      q: "Why shouldn't I just buy a $50 template on ThemeForest or use an AI site generator?",
      a: "If you want your business to look identical to 12,000 competitors and enjoy a 4-second mobile load time that kills conversion, a template is totally fine! But if you're building a brand that commands premium pricing, investor respect, and instant authority, bespoke craft is non-negotiable.",
    },
    {
      q: "Who will I actually talk to when I email, call, or message?",
      a: "The actual human beings designing and coding your project. Zero junior account managers playing telephone with your vision, zero bureaucratic ticket systems. Direct Slack/WhatsApp access to the makers.",
    },
    {
      q: "What is your core tech stack and why are you obsessed with Next.js?",
      a: "Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion. This stack delivers sub-second page transitions, automated SEO optimization, bulletproof type safety, and 60fps animations that delight your visitors on any device.",
    },
    {
      q: "What's with the white character in sunglasses?",
      a: "That's Machii. He represents our studio vibe: relaxed, confident, and deeply allergic to corporate drama. He doesn't write code, but he keeps the filter coffee hot and ensures our work stays fun.",
    },
    {
      q: "What happens after we launch?",
      a: "Every project includes 30 days of post-launch hypercare. We monitor analytics, optimize real-user speeds, handle domain configurations, and record personalized video guides so your team feels totally empowered.",
    },
  ];

  return (
    <section id="faq" className="py-36 sm:py-52 bg-white relative border-t border-[#F3F3F3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left Column: Heading & Mascot Cameo */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/25 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
              FAQ & Clear Answers
            </div>

            <div className="mb-6">
              <MagneticDualHeading as="h2" className="text-3xl sm:text-5xl font-extrabold font-sora leading-tight">
                Things you might ask.
              </MagneticDualHeading>
            </div>

            <p className="text-base sm:text-lg text-[#737373] leading-relaxed mb-10 font-inter">
              Before trusting anyone with your business, you deserve straight,
              honest answers. No sales pitches, no jargon.
            </p>

            {/* Coffee Machii Mascot Cameo */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col items-center shadow-xs">
              <MachiiCoffee />
            </div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-[#FAFAFA] border-[#171717] shadow-sm"
                      : "bg-white border-[#E5E5E5] hover:border-[#171717]/40"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 select-none"
                  >
                    <span className="font-extrabold text-base sm:text-lg text-[#171717] font-sora">
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isOpen ? "bg-[#171717] text-white" : "bg-[#F3F3F3] text-[#171717]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#737373] font-inter leading-relaxed border-t border-[#E5E5E5]/60 mt-1">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
