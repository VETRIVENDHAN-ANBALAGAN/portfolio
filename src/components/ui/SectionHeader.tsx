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
      <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#FFF2EC] border border-[#F26A32]/20 text-[#F26A32] text-xs font-semibold tracking-wider uppercase font-sora">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F26A32]" />
        {kicker}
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
