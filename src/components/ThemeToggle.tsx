"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  const toggleTheme = () => {
    setTheme(isLight ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 text-xs font-bold transition-colors cursor-pointer shrink-0"
    >
      {mounted ? (
        isLight ? (
          <>
            <Moon className="w-4 h-4 text-[#04AA6D]" />
            <span className="hidden md:inline">Dark</span>
          </>
        ) : (
          <>
            <Sun className="w-4 h-4 text-[#04AA6D]" />
            <span className="hidden md:inline">Light</span>
          </>
        )
      ) : (
        <Sun className="w-4 h-4 text-[#04AA6D]" />
      )}
    </button>
  );
}

export default ThemeToggle;
