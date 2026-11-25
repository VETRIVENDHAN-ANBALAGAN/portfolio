"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/data/site-config";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/92 backdrop-blur-md border-b border-[#E5E5E5] py-3.5 shadow-xs"
          : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* BrandMachii Wordmark */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#171717] flex items-center justify-center text-white font-extrabold text-sm tracking-tighter group-hover:bg-[#F26A32] transition-colors">
            BM
          </div>
          <span className="font-extrabold text-xl tracking-tight text-[#171717] font-sora">
            Brand<span className="text-[#F26A32]">Machii</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#737373] hover:text-[#171717] transition-colors relative py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA / Status */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3F3F3] text-xs font-medium text-[#171717]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Taking Q1/Q2 Projects
          </div>
          <MagneticButton href="#contact">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#F26A32] transition-colors shadow-xs">
              Let&apos;s Talk <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#171717] hover:bg-[#F3F3F3] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-[#E5E5E5] px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-[#171717] py-2 border-b border-[#F3F3F3] hover:text-[#F26A32]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-[#F26A32] text-white font-semibold text-sm shadow-sm"
                >
                  Start a Project
                </a>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-[#F3F3F3] text-[#171717] font-medium text-xs"
                >
                  Quick WhatsApp Chat
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
