"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Terminal, Laptop, Upload, CheckCircle2, Circle, Copy, 
  Check, ArrowRight, ShieldCheck, Sparkles, Image as ImageIcon, 
  FileCode2, AlertCircle, RefreshCw, Eye, Download, Lock
} from "lucide-react";

interface StepGuide {
  id: number;
  title: string;
  commandWin: string;
  commandLinux: string;
  descWin: string;
  descLinux: string;
  expectedOutput: string;
}

const DAY1_STEPS: StepGuide[] = [
  {
    id: 1,
    title: "Step 1: Check Node.js and npm Installation",
    commandWin: "node -v\nnpm -v",
    commandLinux: "node -v\nnpm -v",
    descWin: "Windows Terminal (PowerShell 7) open karke command run karein. Node.js LTS version (e.g. v20.x ya v22.x) aur npm version dikhna chahiye.",
    descLinux: "Linux Mint terminal kholein. Agar installed nahi hai toh `sudo apt update && sudo apt install nodejs npm -y` se install karein.",
    expectedOutput: "v22.11.0 (or v20.x)\n10.8.2 (or latest)"
  },
  {
    id: 2,
    title: "Step 2: Check Git Version & Configure Identity",
    commandWin: "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your.email@example.com\"",
    commandLinux: "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your.email@example.com\"",
    descWin: "Apna exact name aur GitHub registered email ID configure karein taaki aapke commits GitHub par aapke profile avatar se link ho sakein.",
    descLinux: "Same command Linux Mint terminal me chalayein. Identity globally save ho jayegi `~/.gitconfig` me.",
    expectedOutput: "git version 2.47.1.windows.1 (or Linux git 2.43+)"
  },
  {
    id: 3,
    title: "Step 3: Create Project Folder & Initialize Git",
    commandWin: "mkdir nextsem-fullstack-lab\ncd nextsem-fullstack-lab\ngit init",
    commandLinux: "mkdir nextsem-fullstack-lab\ncd nextsem-fullstack-lab\ngit init",
    descWin: "Ek clean project workspace create karein aur use Git tracking ke liye initialize karein. Notice `.git` hidden directory create hoti hai.",
    descLinux: "Linux Mint terminal me same commands run karein.",
    expectedOutput: "Initialized empty Git repository in C:/Users/Manoj/nextsem-fullstack-lab/.git/"
  },
  {
    id: 4,
    title: "Step 4: Create README.md & First Git Commit",
    commandWin: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    commandLinux: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    descWin: "Pehla Markdown documentation file banayein, staging area me stage karein (`git add`), aur pehla standard semantic commit record karein.",
    descLinux: "Linux Mint me exact commit message record karein.",
    expectedOutput: "[main (root-commit) 7a8b9c] feat: Day 1 workspace setup and initial commit\n 1 file changed, 1 insertion(+)"
  },
  {
    id: 5,
    title: "Step 5: Link GitHub Remote Repository & Push",
    commandWin: "git branch -M main\ngit remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit push -u origin main",
    commandLinux: "git branch -M main\ngit remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit push -u origin main",
    descWin: "GitHub.com par login karke naya repository banayein (`nextsem-fullstack-lab`), uska HTTPS remote add karein aur main branch push karein.",
    descLinux: "Linux Mint se token ya SSH use karke push verify karein.",
    expectedOutput: "Branch 'main' set up to track remote branch 'main' from 'origin'."
  }
];

export default function Day1LabWorkbenchClient() {
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [activeOsTab, setActiveOsTab] = useState<"win" | "linux">("win");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  // Screenshot preview store in localStorage for persistence
  const [screenshots, setScreenshots] = useState<Record<string, { win?: string; linux?: string }>>({});
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("nextsem_day1_screenshots");
    if (saved) {
      try {
        setScreenshots(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const activeStep = DAY1_STEPS.find(s => s.id === activeStepId) || DAY1_STEPS[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, stepId: number, os: "win" | "linux") => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      const updated = {
        ...screenshots,
        [`step_${stepId}`]: {
          ...screenshots[`step_${stepId}`],
          [os]: base64
        }
      };
      setScreenshots(updated);
      localStorage.setItem("nextsem_day1_screenshots", JSON.stringify(updated));
      setUploadSuccess(`Step ${stepId} (${os.toUpperCase()}) screenshot saved successfully!`);
      setTimeout(() => setUploadSuccess(null), 3000);
    };
    reader.readAsDataURL(file);
  };

  const clearScreenshot = (stepId: number, os: "win" | "linux") => {
    const updated = {
      ...screenshots,
      [`step_${stepId}`]: {
        ...screenshots[`step_${stepId}`],
        [os]: undefined
      }
    };
    setScreenshots(updated);
    localStorage.setItem("nextsem_day1_screenshots", JSON.stringify(updated));
  };

  const currentStepScreenshots = screenshots[`step_${activeStep.id}`] || {};

  return (
    <div className="min-h-screen bg-[#0d0e12] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Private Confidential Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
              <Lock size={18} />
            </div>
            <div>
              <div className="text-xs font-mono font-black text-amber-400 uppercase tracking-wider">
                Private Authoring Workbench • Day 1 Lesson Pipeline
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Yeh private GUI hai jahan aap step-by-step commands follow karke Windows 11 aur Linux Mint ke live screenshots upload karenge. Jab sab verify ho jayega, hum ise public Lesson 1 me publish karenge.
              </div>
            </div>
          </div>
          <Link
            href="/admin/curriculum-blueprint"
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors shrink-0"
          >
            ← Blueprint
          </Link>
        </div>

        {/* Top Step Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {DAY1_STEPS.map((s) => {
            const isSelected = s.id === activeStepId;
            const hasWin = !!screenshots[`step_${s.id}`]?.win;
            const hasLinux = !!screenshots[`step_${s.id}`]?.linux;
            const isFullyUploaded = hasWin && hasLinux;

            return (
              <button
                key={s.id}
                onClick={() => setActiveStepId(s.id)}
                className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#04AA6D]/20 border-[#04AA6D] text-white shadow-[0_0_20px_rgba(4,170,109,0.3)] scale-[1.02]"
                    : "bg-[#17181c] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Step {s.id}</span>
                  {isFullyUploaded ? (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 size={12} /> Ready
                    </span>
                  ) : hasWin || hasLinux ? (
                    <span className="text-[10px] text-amber-400 font-bold">1/2</span>
                  ) : (
                    <span className="text-[10px] text-slate-600 font-bold">Empty</span>
                  )}
                </div>
                <div className="text-xs font-bold text-slate-200 line-clamp-1 mt-1">
                  {s.title.split(": ")[1]}
                </div>
              </button>
            );
          })}
        </div>

        {uploadSuccess && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 size={16} />
            <span>{uploadSuccess}</span>
          </div>
        )}

        {/* Active Step Command Execution Studio */}
        <div className="p-6 rounded-3xl bg-[#17181c] border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="text-xs font-mono uppercase text-emerald-400 font-extrabold tracking-wider">
                Step {activeStep.id} of {DAY1_STEPS.length}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                {activeStep.title}
              </h2>
            </div>

            {/* OS Selector Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-2xl shrink-0">
              <button
                onClick={() => setActiveOsTab("win")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeOsTab === "win"
                    ? "bg-sky-500/20 text-sky-400 border border-sky-500/40 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>🪟 Windows 11</span>
                {currentStepScreenshots.win && <CheckCircle2 size={12} className="text-emerald-400" />}
              </button>
              <button
                onClick={() => setActiveOsTab("linux")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeOsTab === "linux"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>🐧 Linux Mint / Ubuntu</span>
                {currentStepScreenshots.linux && <CheckCircle2 size={12} className="text-emerald-400" />}
              </button>
            </div>
          </div>

          {/* Command to Execute with One-Click Copy */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center gap-2">
                <Terminal size={14} className={activeOsTab === "win" ? "text-sky-400" : "text-emerald-400"} />
                <span>Command to Run in your {activeOsTab === "win" ? "Windows 11 Terminal" : "Linux Mint Terminal"}</span>
              </span>
              <button
                onClick={() => handleCopy(activeOsTab === "win" ? activeStep.commandWin : activeStep.commandLinux)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-slate-200 transition-colors cursor-pointer"
              >
                {copiedCmd ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedCmd ? "Copied!" : "Copy Command"}</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#0c1328] border border-slate-800 font-mono text-xs text-emerald-300 whitespace-pre leading-relaxed select-all">
              {activeOsTab === "win" ? activeStep.commandWin : activeStep.commandLinux}
            </div>

            <p className="text-xs text-slate-400 pt-1">
              💡 {activeOsTab === "win" ? activeStep.descWin : activeStep.descLinux}
            </p>
          </div>

          {/* Expected Output Reference */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-1.5">
            <div className="text-[11px] font-mono font-bold uppercase text-slate-400">
              Expected Terminal Output:
            </div>
            <pre className="font-mono text-xs text-slate-300 whitespace-pre">
              {activeStep.expectedOutput}
            </pre>
          </div>

          {/* Dual Screenshot Upload & Preview Section */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <ImageIcon size={16} className="text-emerald-400" />
                  <span>Upload Verified Screenshot for {activeOsTab === "win" ? "Windows 11" : "Linux Mint"}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Run command in your system, press <code className="text-amber-300 font-mono bg-slate-900 px-1 rounded">Win + Shift + S</code>, save and upload here.
                </p>
              </div>

              {/* Upload Input Button */}
              <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs cursor-pointer shadow-md transition-all active:scale-95">
                <Upload size={14} />
                <span>Upload {activeOsTab.toUpperCase()} Screenshot</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, activeStep.id, activeOsTab)}
                  className="hidden"
                />
              </label>
            </div>

            {/* Display Uploaded Screenshot or Empty State */}
            {activeOsTab === "win" ? (
              currentStepScreenshots.win ? (
                <div className="space-y-2">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-sky-500/50 bg-black shadow-2xl group">
                    <img
                      src={currentStepScreenshots.win}
                      alt={`Step ${activeStep.id} Windows 11 Screenshot`}
                      className="w-full h-auto object-contain max-h-[480px]"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/80 text-sky-400 border border-sky-500/40 backdrop-blur-md">
                        🪟 Windows 11 Verified
                      </span>
                      <button
                        onClick={() => clearScreenshot(activeStep.id, "win")}
                        className="p-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-2xl border-2 border-dashed border-slate-800 text-center space-y-2 bg-slate-900/30">
                  <ImageIcon size={32} className="mx-auto text-slate-600" />
                  <div className="text-xs font-bold text-slate-400">
                    No Windows 11 screenshot uploaded yet for Step {activeStep.id}.
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Run the command above in Windows Terminal, capture with <kbd className="font-mono bg-slate-800 px-1 py-0.5 rounded text-slate-300">Win+Shift+S</kbd>, and click Upload.
                  </div>
                </div>
              )
            ) : (
              currentStepScreenshots.linux ? (
                <div className="space-y-2">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/50 bg-black shadow-2xl group">
                    <img
                      src={currentStepScreenshots.linux}
                      alt={`Step ${activeStep.id} Linux Mint Screenshot`}
                      className="w-full h-auto object-contain max-h-[480px]"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/80 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                        🐧 Linux Mint Verified
                      </span>
                      <button
                        onClick={() => clearScreenshot(activeStep.id, "linux")}
                        className="p-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-2xl border-2 border-dashed border-slate-800 text-center space-y-2 bg-slate-900/30">
                  <ImageIcon size={32} className="mx-auto text-slate-600" />
                  <div className="text-xs font-bold text-slate-400">
                    No Linux Mint screenshot uploaded yet for Step {activeStep.id}.
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Run the command in Linux Mint terminal / WSL2 and upload here.
                  </div>
                </div>
              )
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setActiveStepId(Math.max(1, activeStep.id - 1))}
              disabled={activeStep.id === 1}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-white transition-colors cursor-pointer"
            >
              ← Previous Step
            </button>

            <div className="text-xs font-mono text-slate-400">
              Step {activeStep.id} / {DAY1_STEPS.length}
            </div>

            <button
              onClick={() => setActiveStepId(Math.min(DAY1_STEPS.length, activeStep.id + 1))}
              disabled={activeStep.id === DAY1_STEPS.length}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Next Step →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

