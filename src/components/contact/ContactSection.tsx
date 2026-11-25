"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, Phone, MessageSquare, Copy, Check } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAFAFA] border-t border-[#F3F3F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct verified touchpoints */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeader
                kicker="Get In Touch"
                title="So, what are we making together?"
                subtitle="Have an idea? A business? A problem that needs solving? We're listening."
              />

              {/* Direct channels cards */}
              <div className="space-y-4 mb-8">
                {/* Email Channel */}
                <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFF2EC] text-[#F26A32] flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Direct Studio Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm font-bold text-[#171717] hover:text-[#F26A32] transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-lg hover:bg-[#F3F3F3] text-[#737373] hover:text-[#171717] transition-colors"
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
                <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F3F3F3] text-[#171717] flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Phone Call</p>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="text-sm font-bold text-[#171717] hover:text-[#F26A32] transition-colors"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F3F3F3] text-[#171717] hover:bg-[#E5E5E5]"
                  >
                    Call
                  </a>
                </div>

                {/* WhatsApp Channel */}
                <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#737373]">Instant Chat</p>
                      <p className="text-sm font-bold text-[#171717]">WhatsApp Studio Line</p>
                    </div>
                  </div>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                  >
                    Chat →
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Timezone badge */}
            <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] text-xs text-[#737373]">
              <span className="font-semibold text-[#171717] block mb-0.5">
                Headquartered in India
              </span>
              Collaborating with founders and teams across North America, Europe, Asia & worldwide.
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
