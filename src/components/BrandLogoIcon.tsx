import React from "react";

interface BrandLogoIconProps {
  className?: string;
  size?: number;
  roundedClass?: string;
}

/**
 * Official Unified Nextsem NS Brand Icon
 * Adapts cleanly to both Light Mode (white pill, green N, dark S) and Dark Mode (dark navy pill, green N, white S).
 */
export function BrandLogoIcon({
  className = "w-8 h-8",
  size,
  roundedClass = "rounded-lg",
}: BrandLogoIconProps) {
  const sizeStyle = size ? { width: Math.round(size * 1.25), height: size } : undefined;
  return (
    <div
      className={`relative bg-white dark:bg-[#0c1328] border border-[#04AA6D]/60 dark:border-[#04AA6D]/50 flex items-center justify-center px-1 shadow-xs dark:shadow-[0_0_10px_rgba(4,170,109,0.3)] select-none shrink-0 ${roundedClass} ${className}`}
      style={sizeStyle}
    >
      <svg viewBox="0 0 160 110" className="w-full h-[68%] overflow-visible text-[#0f172a] dark:text-white">
        <path
          d="M 15 95 V 15 L 65 95 V 15"
          fill="none"
          stroke="#04AA6D"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 145 32 C 145 15, 95 15, 95 38 C 95 60, 145 60, 145 82 C 145 95, 95 95, 95 82"
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default BrandLogoIcon;
