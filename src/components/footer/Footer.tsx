"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { KineticWordmark } from "@/components/footer/KineticWordmark";
import { ArrowUp, Sparkles, Heart } from "lucide-react";

export function Footer() {
  const [istTime, setIstTime] = useState("");
  const [year, setYear] = useState(2025);

  useEffect(() => {
    const now = new Date();
    setYear(now.getFullYear());
    const options: Intl.DateTimeFormatOptions = {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    setIstTime(now.toLocaleTimeString("en-US", options));

    const interval = setInterval(() => {
      const current = new Date();
      setIstTime(current.toLocaleTimeString("en-US", options));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-[#E5E5E5] pt-16 pb-12 text-[#171717] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Kinetic Wordmark Wave Physics (Two26-inspired) */}
        <div className="mb-14 pb-8 border-b border-[#E5E5E5]">
          <KineticWordmark />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E5E5]">
          {/* Brand Info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#171717] flex items-center justify-center text-white font-extrabold text-sm">
                BM
              </div>
              <span className="font-extrabold text-2xl tracking-tight font-sora">
                Brand<span className="text-[#F26A32]">Machii</span>
              </span>
            </div>
            <p className="text-sm text-[#737373] max-w-sm mb-6 leading-relaxed font-inter">
              Independent Creative & Technology Studio. Turning ambitious ideas
              into brands, digital experiences and software that actually work.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3F3F3] text-xs font-medium text-[#171717]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Bengaluru / India Time: {istTime || "IST"}</span>
            </div>
          </div>

          {/* Quick Sitemap Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#737373] font-sora mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm font-medium">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#737373] hover:text-[#F26A32] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-[#737373] hover:text-[#F26A32] transition-colors"
                >
                  FAQ & Answers
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Socials & Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#737373] font-sora mb-4">
              Direct Channels & Socials
            </p>
            <div className="space-y-2 text-sm text-[#737373] mb-6">
              <p>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-bold text-[#171717] hover:text-[#F26A32]"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="font-bold text-[#171717] hover:text-[#F26A32]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {siteConfig.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-[#F3F3F3] hover:bg-[#171717] hover:text-white transition-colors text-xs font-semibold"
                >
                  {soc.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Sign-Off with Passion */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#737373] text-center sm:text-left">
            &copy; {year} BrandMachii Studio. All rights reserved. &bull;{" "}
            <span className="italic font-medium text-[#171717]">
              Made with stubborn passion in India. Collaborating with ambitious humans worldwide.
            </span>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#737373] hover:text-[#171717] transition-colors p-2 rounded-lg hover:bg-[#F3F3F3]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
