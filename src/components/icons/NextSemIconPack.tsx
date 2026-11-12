import React from "react";

interface NextSemIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  glow?: boolean;
}

/**
 * NextSem Official Custom Sparkle / Star Icon
 * High-definition 4-point radiant star with micro-sparkle accent and cyber glow
 */
export const NextSemSparkleIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  glow = true,
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${glow ? "filter drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" : ""} ${className}`}
      {...props}
    >
      <defs>
        <linearGradient id="ns-sparkle-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Primary 4-Point Radiant Sparkle Star */}
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill="url(#ns-sparkle-gold)"
      />
      {/* Top-Right Secondary Star Accent */}
      <path
        d="M19 4C19.2 5.5 20.5 6.8 22 7C20.5 7.2 19.2 8.5 19 10C18.8 8.5 17.5 7.2 16 7C17.5 6.8 18.8 5.5 19 4Z"
        fill="#FEF08A"
      />
      {/* Bottom-Left Micro Shimmer Glow Dot */}
      <circle cx="5.5" cy="18.5" r="1.5" fill="#FDE047" />
    </svg>
  );
};

/**
 * NextSem Official Radiant Emerald Sparkle (for brand green theme)
 */
export const NextSemEmeraldSparkleIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  glow = true,
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${glow ? "filter drop-shadow-[0_0_8px_rgba(4,170,109,0.7)]" : ""} ${className}`}
      {...props}
    >
      <defs>
        <linearGradient id="ns-sparkle-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#04AA6D" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill="url(#ns-sparkle-emerald)"
      />
      <path
        d="M19 4C19.2 5.5 20.5 6.8 22 7C20.5 7.2 19.2 8.5 19 10C18.8 8.5 17.5 7.2 16 7C17.5 6.8 18.8 5.5 19 4Z"
        fill="#A7F3D0"
      />
      <circle cx="5.5" cy="18.5" r="1.5" fill="#6EE7B7" />
    </svg>
  );
};

