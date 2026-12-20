"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export type ReadingTheme = "light" | "dark" | "coffee";

const STORAGE_KEY = "nextsem_reading_theme";

export function applyReadingTheme(mode: ReadingTheme, setNextTheme: (t: string) => void) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("coffee-theme", mode === "coffee");
  }
  setNextTheme(mode === "light" ? "light" : "dark");
  try {
    localStorage.setItem(STORAGE_KEY, mode);
    localStorage.setItem("nextsem_libre_writer_theme", mode);
  } catch {
    // ignore storage errors
  }
}

const ORDER: ReadingTheme[] = ["dark", "coffee"];

export default function ReadingThemeSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { setTheme } = useTheme();
  const [mode, setMode] = useState<ReadingTheme>("coffee");

  useEffect(() => {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("nextsem_libre_writer_theme")) as ReadingTheme | null;
      if (saved === "dark" || saved === "coffee") {
        setMode(saved);
        document.documentElement.classList.toggle("coffee-theme", saved === "coffee");
        setTheme("dark");
      } else {
        setMode("coffee");
        document.documentElement.classList.add("coffee-theme");
        setTheme("dark");
      }
    } catch {
      // ignore storage errors
    }
  }, [setTheme]);

  const cycleMode = () => {
    const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
    setMode(next);
    applyReadingTheme(next, setTheme);
  };

  // Visual config per theme: Light (DAY), Dark (NIGHT), Coffee (COFFEE)
  const trackStyle =
    mode === "light"
      ? "bg-gradient-to-r from-sky-400 to-sky-500 border-sky-300 text-white"
      : mode === "dark"
        ? "bg-[#384052] border-[#4f5970] text-[#fbbf24]"
        : "bg-[#2c1d14] border-[#5c3d28] text-[#f5c284]";

  const knobPos =
    mode === "coffee"
      ? "translate-x-0"
      : compact
        ? "translate-x-[42px]"
        : "translate-x-[54px]";

  const labelText =
    mode === "light" ? "DAY" : mode === "dark" ? "NIGHT" : "COFFEE";

  const nextLabel = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];

  return (
    <button
      type="button"
      onClick={cycleMode}
      role="switch"
      aria-checked={mode !== "light"}
      aria-label={`Theme: ${labelText}. Click to switch to ${nextLabel}`}
      title={`Theme: ${labelText} (Click for ${nextLabel.toUpperCase()})`}
      className={`relative inline-flex items-center rounded-full border-2 shadow-inner transition-colors duration-300 cursor-pointer select-none ${trackStyle} ${
        compact ? "w-[78px] h-[34px] px-1" : "w-[96px] h-[40px] px-1"
      }`}
    >
      {/* Text Label positioned opposite the knob */}
      <span
        className={`w-full font-black tracking-wider transition-all duration-300 ${
          compact ? "text-[9px]" : "text-[10.5px]"
        } ${mode === "coffee" ? "text-right pr-2" : "text-left pl-2"}`}
      >
        {labelText}
      </span>

      {/* Sliding Knob */}
      <span
        className={`absolute left-1 top-1/2 -translate-y-1/2 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 ease-out ${knobPos} ${
          compact ? "w-[26px] h-[26px]" : "w-[30px] h-[30px]"
        } ${
          mode === "light"
            ? "bg-amber-300 border-2 border-amber-100"
            : mode === "dark"
              ? "bg-[#f8f5e6] border-2 border-[#4f5970]"
              : "bg-[#e09f5a] border-2 border-[#f3d3ad]"
        }`}
      >
        {mode === "light" && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-700 fill-amber-500">
            <circle cx="12" cy="12" r="5" />
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
            />
          </svg>
        )}
        {mode === "dark" && (
          /* Cratered Full Moon matching reference */
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <circle cx="9" cy="8" r="2.1" fill="#d8d1be" />
            <circle cx="15.5" cy="11" r="1.4" fill="#d8d1be" />
            <circle cx="11" cy="15.5" r="2.4" fill="#d8d1be" />
            <circle cx="16" cy="16.5" r="1.1" fill="#d8d1be" />
            <circle cx="14.5" cy="6.5" r="1" fill="#d8d1be" />
          </svg>
        )}
        {mode === "coffee" && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2c1d14]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
            <line x1="6" x2="6" y1="2" y2="4" />
            <line x1="10" x2="10" y1="2" y2="4" />
            <line x1="14" x2="14" y1="2" y2="4" />
          </svg>
        )}
      </span>
    </button>
  );
}
