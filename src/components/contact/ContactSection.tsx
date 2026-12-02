"use client";

import React, { useState, useRef } from "react";
import { siteConfig } from "@/data/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, Phone, MessageSquare, Copy, Check } from "lucide-react";
import {
  UnderlineScribble,
  FlowingWavyStroke,
  CurvedArrow,
} from "@/components/ui/Scribbles";
import { motion, useScroll, useTransform } from "framer-motion";

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgParallax = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-28 sm:py-40 bg-[#FAFAFA] border-t border-[#F3F3F3] relative overflow-hidden"
    >
      {/* Background flowing stroke with parallax */}
      <motion.div style={{ y: bgParallax }} className="absolute inset-0 pointer-events-none">
        <FlowingWavyStroke className="top-1/4 -right-16 opacity-20" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Left Column: Direct verified touchpoints & Witty scribble */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="relative mb-14">
                <SectionHeader
                  kicker="09 / Get In Touch"
                  title="Got something cooking?"
                  subtitle="Drop us a line. We respond faster than your agency quotes, and we don't do awkward pitch decks."
                  className="mb-0"
                />
                <UnderlineScribble className="max-w-sm -mt-2 hidden sm:block" />
              </div>

              {/* Playful scribble note pointing to direct channels */}
              <div className="mb-4 hidden sm:flex items-center gap-1">
                <CurvedArrow label="fastest reply: WhatsApp or email" />
              </div>

              {/* Direct channels cards with generous breathing room */}
              <div className="space-y-4 mb-10">
                {/* Email Channel */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#FFF2EC] text-[#F26A32] flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Direct Studio Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm sm:text-base font-bold text-[#171717] hover:text-[#F26A32] transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="p-2.5 rounded-lg hover:bg-[#F3F3F3] text-[#737373] hover:text-[#171717] transition-colors"
                    title="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone Channel */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#F3F3F3] text-[#171717] flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Phone Call</p>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="text-sm sm:text-base font-bold text-[#171717] hover:text-[#F26A32] transition-colors"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="text-xs font-semibold px-4 py-2 rounded-lg bg-[#F3F3F3] text-[#171717] hover:bg-[#E5E5E5]"
                  >
                    Call
                  </a>
                </div>

                {/* WhatsApp Channel */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Instant Chat</p>
                      <p className="text-sm sm:text-base font-bold text-[#171717]">
                        WhatsApp Studio Line
                      </p>
                    </div>
                  </div>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-xs"
                  >
                    Chat →
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Timezone badge */}
            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] text-xs sm:text-sm text-[#737373] shadow-xs">
              <span className="font-semibold text-[#171717] block mb-1">
                Headquartered in India
              </span>
              Collaborating with founders and teams across North America, Europe, Asia & worldwide.
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
