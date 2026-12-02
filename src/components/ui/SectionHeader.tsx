import React from "react";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"
      } ${className}`}
    >
      <div
        className={`flex items-center gap-3 mb-4 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="w-6 h-px bg-[#F26A32]" />
        <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#F26A32] font-sora">
          {kicker}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#171717] font-sora leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#737373] leading-relaxed font-inter">
          {subtitle}
        </p>
      )}
    </div>
  );
}
