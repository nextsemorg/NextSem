import React from "react";

interface NextSemIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  glow?: boolean;
}

/**
 * NextSem Official Radiant Emerald Sparkle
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

/**
 * NextSem Official Custom Sparkle Star (Gold)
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
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill="url(#ns-sparkle-gold)"
      />
      <path
        d="M19 4C19.2 5.5 20.5 6.8 22 7C20.5 7.2 19.2 8.5 19 10C18.8 8.5 17.5 7.2 16 7C17.5 6.8 18.8 5.5 19 4Z"
        fill="#FEF08A"
      />
      <circle cx="5.5" cy="18.5" r="1.5" fill="#FDE047" />
    </svg>
  );
};

/**
 * NextSem Official NS Logo Emblem Mark
 * Dual stroke: N in glowing emerald, S in crisp white.
 */
export const NextSemMarkIcon: React.FC<NextSemIconProps> = ({
  size = 24,
  className = "",
  glow = true,
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${glow ? "filter drop-shadow-[0_0_10px_rgba(4,170,109,0.5)]" : ""} ${className}`}
      {...props}
    >
      <defs>
        <linearGradient id="nsCardGradCustom" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0c1328" />
          <stop offset="100%" stopColor="#060c18" />
        </linearGradient>
        <linearGradient id="nsGreenGradCustom" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#04AA6D" />
          <stop offset="100%" stopColor="#028051" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="152" height="152" rx="36" fill="url(#nsCardGradCustom)" stroke="#04AA6D" strokeWidth="6" />
      <path
        d="M 28 120 V 40 L 72 120 V 40"
        fill="none"
        stroke="url(#nsGreenGradCustom)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 132 54 C 132 38, 92 38, 92 58 C 92 80, 132 80, 132 102 C 132 120, 92 120, 92 104"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * NextSem Official Terminal Prompt Icon
 */
export const NextSemTerminalIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect x="2" y="3" width="20" height="18" rx="4" fill="#0d1424" stroke="#04AA6D" strokeWidth="1.5" />
      <path d="M6 8L10 12L6 16" stroke="#04AA6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 16H17" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

/**
 * NextSem Official Code Bracket Icon (< / >)
 */
export const NextSemCodeIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect x="2" y="3" width="20" height="18" rx="4" fill="#0d1424" stroke="#38BDF8" strokeWidth="1.5" />
      <path d="M8 9L5 12L8 15" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 9L19 12L16 15" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8L11 16" stroke="#04AA6D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

/**
 * NextSem Official Database Stack Icon
 */
export const NextSemDatabaseIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" fill="#1e1035" stroke="#C084FC" strokeWidth="1.5" />
      <path d="M3 5V12C3 13.66 7.03 15 12 15C16.97 15 21 13.66 21 12V5" stroke="#C084FC" strokeWidth="1.5" />
      <path d="M3 12V19C3 20.66 7.03 22 12 22C16.97 22 21 20.66 21 19V12" stroke="#A855F7" strokeWidth="1.5" />
    </svg>
  );
};

/**
 * NextSem Official Cloud Deploy / Globe Icon
 */
export const NextSemCloudIcon: React.FC<NextSemIconProps> = ({
  size = 20,
  className = "",
  ...props
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M17.5 19H6.5C4.01 19 2 16.99 2 14.5C2 12.15 3.8 10.22 6.1 10.03C6.6 6.64 9.5 4 13 4C16.87 4 20 7.13 20 11C21.16 11.4 22 12.6 22 14C22 15.66 20.66 17 19 17"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 11V18M12 11L9 14M12 11L15 14" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
