"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Laptop, Check, Sparkles, ChevronRight, Copy } from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";

export type SupportedOS = "windows" | "mac" | "linux";

interface OSInfo {
  name: string;
  icon: string;
  terminalName: string;
  shortcut: string;
  firstStep: string;
  commands: {
    checkDir: string;
    makeFolder: string;
    enterFolder: string;
    openVsCode: string;
  };
}

export const OS_DATA: Record<SupportedOS, OSInfo> = {
  windows: {
    name: "Windows 11 / 10",
    icon: "🪟",
    terminalName: "Command Prompt (CMD) / PowerShell",
    shortcut: "Win + R ➔ type 'cmd' ➔ Enter (ya VS Code me Ctrl + ~)",
    firstStep: "Press Windows key, search 'Command Prompt' or 'PowerShell', press Enter.",
    commands: {
      checkDir: "cd",
      makeFolder: "mkdir my-web-project",
      enterFolder: "cd my-web-project",
      openVsCode: "code ."
    }
  },
  mac: {
    name: "macOS",
    icon: "🍎",
    terminalName: "Terminal (zsh)",
    shortcut: "Cmd + Space ➔ type 'Terminal' ➔ Enter",
    firstStep: "Press Command + Space to open Spotlight, type 'Terminal', press Enter.",
    commands: {
      checkDir: "pwd",
      makeFolder: "mkdir my-web-project",
      enterFolder: "cd my-web-project",
      openVsCode: "code ."
    }
  },
  linux: {
    name: "Linux (Ubuntu / Fedora / Arch)",
    icon: "🐧",
    terminalName: "Bash Terminal",
    shortcut: "Ctrl + Alt + T",
    firstStep: "Press Ctrl + Alt + T to open your bash terminal emulator.",
    commands: {
      checkDir: "pwd",
      makeFolder: "mkdir my-web-project",
      enterFolder: "cd my-web-project",
      openVsCode: "code ."
    }
  }
};

interface OSSelectorProps {
  day: number;
  onSelectOS?: (os: SupportedOS) => void;
}

export default function StudentOSSelectorCard({ day, onSelectOS }: OSSelectorProps) {
  const [selectedOS, setSelectedOS] = useState<SupportedOS>("windows");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nextsem_student_os") as SupportedOS;
      if (saved && OS_DATA[saved]) {
        setSelectedOS(saved);
      } else if (typeof navigator !== "undefined") {
        const ua = navigator.userAgent.toLowerCase();
        if (ua.includes("mac")) setSelectedOS("mac");
        else if (ua.includes("linux")) setSelectedOS("linux");
        else setSelectedOS("windows");
      }
    } catch {}
  }, []);

  const handleSelect = (os: SupportedOS) => {
    setSelectedOS(os);
    try {
      localStorage.setItem("nextsem_student_os", os);
    } catch {}
    if (onSelectOS) onSelectOS(os);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const currentOS = OS_DATA[selectedOS];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#0d111a] to-slate-950 border-2 border-emerald-500/40 p-4 sm:p-6 mb-8 text-white shadow-xl">
      {/* Header Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-[#04AA6D] border border-emerald-500/40 text-[10px] font-mono font-bold uppercase">
              Step 0: System Onboarding
            </span>
            <span className="text-xs text-slate-400">Tailored for Day {day}</span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-white mt-1">
            Which Operating System (OS) are you using?
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Select your OS so instructions, terminal commands, and keyboard shortcuts match your PC exactly.
          </p>
        </div>

        {/* 3 OS Selector Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800 self-start sm:self-auto shrink-0">
          {(["windows", "mac", "linux"] as SupportedOS[]).map((osKey) => {
            const os = OS_DATA[osKey];
            const isSelected = selectedOS === osKey;
            return (
              <button
                key={osKey}
                type="button"
                onClick={() => handleSelect(osKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-950"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <span>{os.icon}</span>
                <span>{osKey === "windows" ? "Windows" : osKey === "mac" ? "macOS" : "Linux"}</span>
                {isSelected && <Check size={12} className="stroke-[3]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* OS Basics & Essential Terminal Operations Walkthrough */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Left: How to open Terminal on this OS */}
        <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Terminal size={14} />
            <span>1. How to Open Terminal on {currentOS.name}</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            {currentOS.firstStep}
          </p>
          <div className="p-2 rounded-lg bg-black/60 border border-slate-800 font-mono text-[11px] text-amber-300">
            <strong>Shortcut: </strong>{currentOS.shortcut}
          </div>
        </div>

        {/* Right: 4 Fundamental Developer Terminal Commands */}
        <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Laptop size={14} />
              <span>2. Essential Commands on {currentOS.name}</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Run in {currentOS.terminalName}</span>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between p-1.5 rounded bg-black/70 border border-slate-800/80 font-mono text-[11px]">
              <span className="text-slate-400">1. Create folder:</span>
              <div className="flex items-center gap-2">
                <code className="text-emerald-400">{currentOS.commands.makeFolder}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(currentOS.commands.makeFolder, "mk")}
                  className="text-slate-500 hover:text-white"
                  title="Copy"
                >
                  {copiedCmd === "mk" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-black/70 border border-slate-800/80 font-mono text-[11px]">
              <span className="text-slate-400">2. Enter folder:</span>
              <div className="flex items-center gap-2">
                <code className="text-emerald-400">{currentOS.commands.enterFolder}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(currentOS.commands.enterFolder, "cd")}
                  className="text-slate-500 hover:text-white"
                  title="Copy"
                >
                  {copiedCmd === "cd" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-black/70 border border-slate-800/80 font-mono text-[11px]">
              <span className="text-slate-400">3. Launch in VS Code:</span>
              <div className="flex items-center gap-2">
                <code className="text-cyan-400">{currentOS.commands.openVsCode}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(currentOS.commands.openVsCode, "code")}
                  className="text-slate-500 hover:text-white"
                  title="Copy"
                >
                  {copiedCmd === "code" ? <Check size={11} className="text-cyan-400" /> : <Copy size={11} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

