"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Laptop, Check, Sparkles, ChevronRight, Copy, HelpCircle } from "lucide-react";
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
    shortcut: "Win + R ➔ type 'cmd' ➔ Enter (or Ctrl + ~ inside VS Code)",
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
    name: "Linux (Ubuntu / Mint / Fedora)",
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
  selectedOS?: SupportedOS | null;
  onSelectOS: (os: SupportedOS) => void;
}

export default function StudentOSSelectorCard({ day, selectedOS, onSelectOS }: OSSelectorProps) {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const currentOS = selectedOS ? OS_DATA[selectedOS] : null;

  return (
    <div className={`rounded-3xl border-2 transition-all p-5 sm:p-7 text-white shadow-2xl ${
      !selectedOS
        ? "bg-gradient-to-br from-amber-950/40 via-[#181920] to-[#111216] border-amber-500/70 shadow-amber-950/30 ring-4 ring-amber-500/20"
        : "bg-gradient-to-br from-slate-900/95 via-[#0d111a] to-slate-950 border-emerald-500/50 shadow-emerald-950/20"
    }`}>
      {/* Header Prompt */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold uppercase ${
              !selectedOS
                ? "bg-amber-500 text-black font-black"
                : "bg-emerald-500/20 text-[#04AA6D] border border-emerald-500/40"
            }`}>
              {!selectedOS ? "Action Required: Step 0" : "Step 0: Completed"}
            </span>
            <span className="text-xs text-slate-400">Day {day} Developer Environment</span>
          </div>

          {selectedOS && (
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1 font-bold">
              <Check size={14} className="stroke-[3]" />
              <span>{currentOS?.name} Configured</span>
            </span>
          )}
        </div>

        <div>
          <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Which Operating System (OS) are you using?</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Select your workstation OS so all terminal commands, package managers, and shortcuts match your machine.
          </p>
        </div>

        {/* 3 Large, Highly Clickable OS Choice Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {([
            { id: "windows", name: "Windows 11 / 10", sub: "CMD / PowerShell", icon: "🪟" },
            { id: "mac", name: "macOS", sub: "Terminal (zsh)", icon: "🍎" },
            { id: "linux", name: "Linux Mint / Ubuntu", sub: "Bash Terminal", icon: "🐧" }
          ] as const).map((item) => {
            const isChosen = selectedOS === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOS(item.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer relative overflow-hidden group ${
                  isChosen
                    ? "border-emerald-400 bg-[#162920] shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-500/40"
                    : "border-slate-800 bg-slate-950 hover:border-slate-700 hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  {isChosen && (
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold">
                      <Check size={14} className="stroke-[3]" />
                    </div>
                  )}
                </div>
                <div className="mt-3">
                  <div className="text-sm font-extrabold text-white group-hover:text-emerald-400 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* When OS is selected, reveal the essential OS-specific beginner walkthrough */}
      {currentOS && (
        <div className="mt-6 pt-5 border-t border-slate-800/80 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Terminal Shortcut Card */}
            <div className="p-4 rounded-2xl bg-black/60 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Terminal size={14} />
                <span>1. How to launch Terminal on {currentOS.name}:</span>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">
                {currentOS.firstStep}
              </p>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300">
                <strong>Keyboard Shortcut: </strong>{currentOS.shortcut}
              </div>
            </div>

            {/* Basic Developer Commands Card */}
            <div className="p-4 rounded-2xl bg-black/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Laptop size={14} />
                  <span>2. Core CLI Commands ({currentOS.name}):</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Shell: {currentOS.terminalName}</span>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
                  <span className="text-slate-400">Create Directory:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-emerald-400 font-bold">{currentOS.commands.makeFolder}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentOS.commands.makeFolder, "mk")}
                      className="text-slate-400 hover:text-white"
                      title="Copy"
                    >
                      {copiedCmd === "mk" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
                  <span className="text-slate-400">Navigate Inside:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-emerald-400 font-bold">{currentOS.commands.enterFolder}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentOS.commands.enterFolder, "cd")}
                      className="text-slate-400 hover:text-white"
                      title="Copy"
                    >
                      {copiedCmd === "cd" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
                  <span className="text-slate-400">Launch in VS Code:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-cyan-400 font-bold">{currentOS.commands.openVsCode}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentOS.commands.openVsCode, "code")}
                      className="text-slate-400 hover:text-white"
                      title="Copy"
                    >
                      {copiedCmd === "code" ? <Check size={12} className="text-cyan-400" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
