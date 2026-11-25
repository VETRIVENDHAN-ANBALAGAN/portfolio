"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { siteConfig } from "@/data/site-config";
import { Check, Send, Sparkles } from "lucide-react";

export function ContactForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const serviceOptions = [
    "Personal Branding",
    "E-commerce Storefront",
    "Custom Software / Web App",
    "Creative & UI/UX Design",
    "3D & Interactive Web",
  ];

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter((s) => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email, and a short message.");
      return;
    }

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#F26A32", "#171717", "#FFD23F"],
      });
    } catch {
      // Confetti fallback
    }

    setSubmitted(true);
    setErrorMsg("");

    // Prepare direct mailto link to hey.brandmachi@gmail.com
    const subject = encodeURIComponent(`Project Inquiry from ${name} [BrandMachii]`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nServices Needed: ${
        selectedServices.join(", ") || "General Inquiry"
      }\n\nProject Scope:\n${message}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-3xl bg-[#FFF2EC] border border-[#F26A32]/30 text-center">
        <div className="w-12 h-12 rounded-full bg-[#F26A32] text-white flex items-center justify-center mx-auto mb-4">
          <Check className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[#171717] font-sora mb-2">
          Boom. Message drafted!
        </h3>
        <p className="text-sm text-[#737373] max-w-md mx-auto mb-6">
          Your default email client has opened with this inquiry targeted to{" "}
          <strong className="text-[#171717]">{siteConfig.contact.email}</strong>.
          We usually reply within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-[#F26A32] underline hover:text-[#dc5822]"
        >
          Send another inquiry or reset form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Service Selection Chips */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-3">
          1. What can we help you build? (Select all that apply)
        </label>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((srv) => {
            const isSelected = selectedServices.includes(srv);
            return (
              <button
                type="button"
                key={srv}
                onClick={() => toggleService(srv)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                  isSelected
                    ? "bg-[#F26A32] text-white border-[#F26A32] shadow-xs"
                    : "bg-white text-[#737373] border-[#E5E5E5] hover:text-[#171717] hover:border-[#171717]"
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Name and Email Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-2">
            2. Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Morgan"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#E5E5E5] text-sm text-[#171717] placeholder-[#A3A3A3] focus:outline-none focus:border-[#F26A32] focus:ring-1 focus:ring-[#F26A32] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-2">
            3. Your Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#E5E5E5] text-sm text-[#171717] placeholder-[#A3A3A3] focus:outline-none focus:border-[#F26A32] focus:ring-1 focus:ring-[#F26A32] transition-colors"
          />
        </div>
      </div>

      {/* Project Description Field */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] font-sora mb-2">
          4. Tell us about your idea or project scope
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you building? What is your target timeline or key problem?"
          className="w-full px-4 py-3 rounded-xl bg-white border border-[#E5E5E5] text-sm text-[#171717] placeholder-[#A3A3A3] focus:outline-none focus:border-[#F26A32] focus:ring-1 focus:ring-[#F26A32] transition-colors resize-none"
        />
      </div>

      {errorMsg && <p className="text-xs text-red-500 font-semibold">{errorMsg}</p>}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-4 rounded-xl bg-[#171717] text-white font-semibold text-sm hover:bg-[#F26A32] transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
      >
        <span>Send Project Inquiry</span>
        <Send className="w-4 h-4" />
      </button>

      <p className="text-center text-[11px] text-[#737373]">
        Prefer direct email? Reach us directly at{" "}
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="font-bold text-[#171717] underline hover:text-[#F26A32]"
        >
          {siteConfig.contact.email}
        </a>
      </p>
    </form>
  );
}
