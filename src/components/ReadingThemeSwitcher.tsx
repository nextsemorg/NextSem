"use client";

import React, { useEffect, useState } from "react";
import { Coffee, Moon, Sun } from "lucide-react";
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

export default function ReadingThemeSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mode, setMode] = useState<ReadingTheme>("coffee");

  useEffect(() => {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("nextsem_libre_writer_theme")) as ReadingTheme | null;
      if (saved === "light" || saved === "dark" || saved === "coffee") {
        setMode(saved);
        document.documentElement.classList.toggle("coffee-theme", saved === "coffee");
        setTheme(saved === "light" ? "light" : "dark");
      } else if (resolvedTheme === "light" || resolvedTheme === "dark") {
        setMode(resolvedTheme);
      }
    } catch {
      // ignore storage errors
    }
  }, [resolvedTheme, setTheme]);

  const selectMode = (next: ReadingTheme) => {
    setMode(next);
    applyReadingTheme(next, setTheme);
  };

  if (compact) {
    const order: ReadingTheme[] = ["light", "dark", "coffee"];
    const nextMode = order[(order.indexOf(mode) + 1) % order.length];
    return (
      <button
        type="button"
        onClick={() => selectMode(nextMode)}
        title={`Theme: ${mode.toUpperCase()} (click for ${nextMode})`}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-xl border border-slate-700/80 bg-slate-900/90 text-xs font-bold text-slate-200 hover:border-amber-400/60 transition cursor-pointer"
      >
        {mode === "light" && <Sun className="w-4 h-4 text-amber-400" />}
        {mode === "dark" && <Moon className="w-4 h-4 text-sky-400" />}
        {mode === "coffee" && <Coffee className="w-4 h-4 text-[#e09f5a]" />}
        <span className="hidden sm:inline capitalize">{mode}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Reading theme"
      className="inline-flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-[#0d1424] p-1 gap-1"
    >
      {(
        [
          { id: "light", label: "Light", Icon: Sun },
          { id: "dark", label: "Dark", Icon: Moon },
          { id: "coffee", label: "Coffee", Icon: Coffee },
        ] as const
      ).map(({ id, label, Icon }) => {
        const active = mode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => selectMode(id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              active
                ? id === "coffee"
                  ? "bg-[#e09f5a] text-[#17110d]"
                  : "bg-emerald-500 text-slate-950"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
