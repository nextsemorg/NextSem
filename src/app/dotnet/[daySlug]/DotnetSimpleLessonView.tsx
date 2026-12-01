"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, Copy, Check, Terminal, 
  Code2, BookOpen, ExternalLink, Lightbulb, CheckCircle2,
  Cpu, Layers, Globe, ShieldCheck, Sparkles, HelpCircle,
  PlayCircle, FileCode, CheckSquare, Zap, Bug
} from "lucide-react";
import DotnetHeader from "@/components/DotnetHeader";
import Footer from "@/components/Footer";
import WindowsIcon from "@/components/WindowsIcon";
import { DotnetLesson, DOTNET_LESSONS } from "@/data/dotnetPracticalData";
import { safeInstantCopy } from "@/lib/clipboard";

interface Props {
  lesson: DotnetLesson;
}

export default function DotnetSimpleLessonView({ lesson }: Props) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedBugFix, setCopiedBugFix] = useState(false);
  
  // Default active tab based on day
  const [activeStep, setActiveStep] = useState<"overview" | "cli" | "code" | "practice">("overview");

  const prevLesson = DOTNET_LESSONS.find(l => l.day === lesson.day - 1);
  const nextLesson = DOTNET_LESSONS.find(l => l.day === lesson.day + 1);
  const dayNumStr = lesson.day < 10 ? `0${lesson.day}` : `${lesson.day}`;

  const copyText = async (text: string, type: "cli" | "code" | "bug") => {
    await safeInstantCopy(text);
    if (type === "cli") {
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2000);
    } else if (type === "code") {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedBugFix(true);
      setTimeout(() => setCopiedBugFix(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#17181c] text-white flex flex-col antialiased selection:bg-purple-600 selection:text-white">
      {/* GOOGLE FONTS */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" 
        rel="stylesheet" 
      />

      <style jsx global>{`
        body {
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          background-color: #17181c;
        }
        h1, h2, h3, .heading-font {
          font-family: 'Outfit', sans-serif;
        }
        code, pre, .mono-font {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      {/* GLOBAL NEXTSEM DOTNET HEADER */}
      <DotnetHeader subtitle="dotnet lessons by NextSem" />

      {/* TOP COMPACT NAVIGATION SUB-BAR */}
      <div className="border-b border-white/5 bg-[#141519] px-4 sm:px-8 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link 
            href="/dotnet/" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Days</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-bold">
            {prevLesson && (
              <Link
                href={`/dotnet/${prevLesson.slug}`}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] transition-colors"
              >
                ← Day {prevLesson.day}
              </Link>
            )}
            <span className="text-purple-400 px-2.5 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 font-black tracking-wide">
              DAY {dayNumStr} OF 50
            </span>
            {nextLesson && (
              <Link
                href={`/dotnet/${nextLesson.slug}`}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] transition-colors"
              >
                Day {nextLesson.day} →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-6">

        {/* TITLE & METADATA */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {lesson.category}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              Estimated Time: {lesson.estimatedTime} • Sprint {lesson.sprint}
            </span>
            {lesson.difficulty && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/5">
                {lesson.difficulty}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {lesson.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {lesson.concept.overview}
          </p>
        </div>

        {/* GUIDED STEP TABS */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveStep("overview")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-1.5 ${
              activeStep === "overview"
                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                : "bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>1. Core Concept</span>
          </button>

          <button
            onClick={() => setActiveStep("cli")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-1.5 ${
              activeStep === "cli"
                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                : "bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>2. Terminal &amp; CLI</span>
          </button>

          <button
            onClick={() => setActiveStep("code")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-1.5 ${
              activeStep === "code"
                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                : "bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>3. Code Implementation</span>
          </button>

          <button
            onClick={() => setActiveStep("practice")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-1.5 ${
              activeStep === "practice"
                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                : "bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>4. Lab Tasks &amp; Worksheet</span>
          </button>
        </div>

        {/* ── STEP 1: CORE CONCEPT ── */}
        {activeStep === "overview" && (
          <div className="space-y-6">

            {/* DAY 1 SPECIFIC DEEP DIVE (WHAT IS .NET?) IN ENGLISH */}
            {lesson.day === 1 ? (
              <>
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-purple-400">
                    <Sparkles className="w-5 h-5" />
                    <h2 className="text-xl font-extrabold text-white">What is .NET? (Clear Conceptual Definition)</h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                    Many beginners mistakenly think that <strong>.NET is a programming language</strong> — <em>it is not!</em>
                  </p>
                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm text-purple-200 leading-relaxed font-medium">
                    👉 <strong>.NET is an open-source, cross-platform Developer Framework and Runtime Engine</strong> engineered by Microsoft. On top of this unified platform, you write applications using modern languages such as <strong>C#</strong>, <strong>F#</strong>, or <strong>VB.NET</strong>.
                  </div>

                  {/* 4 Pillars of .NET */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                        <Globe className="w-4 h-4" />
                        <span>High-Throughput Web APIs</span>
                      </div>
                      <div className="text-xs text-slate-400">ASP.NET Core powers ultra-fast microservices and enterprise backend portals.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4" />
                        <span>Cross-Platform Native Apps</span>
                      </div>
                      <div className="text-xs text-slate-400">A single codebase targets Windows, macOS, Linux, iOS, and Android.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Layers className="w-4 h-4" />
                        <span>Cloud-Native &amp; Containers</span>
                      </div>
                      <div className="text-xs text-slate-400">Optimized Docker containers for Kubernetes and multi-cloud architectures.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                        <Code2 className="w-4 h-4" />
                        <span>Game Development Engine</span>
                      </div>
                      <div className="text-xs text-slate-400">Unity 3D / 2D, the world&apos;s leading game engine, runs natively on C#.</div>
                    </div>
                  </div>
                </div>

                {/* C# VS .NET DIFFERENCE */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 space-y-4">
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-cyan-400" />
                    <span>Difference Between C# and .NET</span>
                  </h2>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-400">
                          <th className="py-2.5 px-3">Aspect</th>
                          <th className="py-2.5 px-3">C# (C-Sharp)</th>
                          <th className="py-2.5 px-3">.NET Platform</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        <tr>
                          <td className="py-3 px-3 font-bold text-white">What is it?</td>
                          <td className="py-3 px-3 text-cyan-300 font-semibold">The Programming Language (the syntax you write).</td>
                          <td className="py-3 px-3 text-purple-300 font-semibold">The Framework &amp; Runtime Engine (what compiles &amp; runs the code).</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3 font-bold text-white">Automotive Analogy 🚗</td>
                          <td className="py-3 px-3">Steering Wheel, Dashboard, and Controls (Driver interface).</td>
                          <td className="py-3 px-3">Formula-1 V8 Engine, Transmission, and Chassis (Raw horsepower).</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3 font-bold text-white">Core Responsibility</td>
                          <td className="py-3 px-3">Keywords, Type safety, Pattern matching, Async/await.</td>
                          <td className="py-3 px-3">Memory management, Garbage Collection, Security, Base Class Library.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* CLR / IL / JIT ARCHITECTURE */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 space-y-4">
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-emerald-400" />
                    <span>How .NET Executes Your Code (Under The Hood)</span>
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    When you run a C# application, execution proceeds through three distinct phases:
                  </p>

                  <div className="space-y-3 pt-1">
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <div>
                        <div className="text-sm font-bold text-white">C# Source Code ➔ Roslyn Compiler</div>
                        <div className="text-xs text-slate-400 mt-0.5">Your source code is validated and compiled into platform-independent bytecode called <strong>IL (Common Intermediate Language)</strong>.</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <div>
                        <div className="text-sm font-bold text-white">Common Language Runtime (CLR)</div>
                        <div className="text-xs text-slate-400 mt-0.5">The virtual execution host managing automatic <strong>Garbage Collection</strong>, thread scheduling, type safety verification, and exception safety.</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <div>
                        <div className="text-sm font-bold text-white">Just-In-Time (JIT) Compilation</div>
                        <div className="text-xs text-slate-400 mt-0.5">The JIT compiler translates IL instructions directly into native machine code optimized for your exact CPU architecture (x64, ARM64).</div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* DYNAMIC LESSON OVERVIEW FOR DAY 2 TO DAY 50 (ENGLISH ONLY) */
              <>
                {/* Analogy & Intuition Box */}
                {lesson.concept.analogy && (
                  <div className="rounded-2xl bg-gradient-to-r from-purple-900/20 via-indigo-900/20 to-transparent border border-purple-500/20 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider">
                      <Lightbulb className="w-4 h-4 text-amber-400" />
                      <span>Conceptual Intuition</span>
                    </div>
                    <p className="text-sm sm:text-base text-purple-100 font-medium leading-relaxed">
                      &quot;{lesson.concept.analogy}&quot;
                    </p>
                  </div>
                )}

                {/* Key Architectural Takeaways */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 space-y-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span>Key Architectural Principles</span>
                  </h2>
                  <ul className="space-y-3">
                    {lesson.concept.keyPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learning Objectives Checklist */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 space-y-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <CheckSquare className="w-5 h-5 text-cyan-400" />
                    <span>Learning Objectives Covered Today</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lesson.objectives.map((obj, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 font-medium flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-purple-500/20 text-purple-300 font-bold flex items-center justify-center shrink-0 mono-font text-[11px]">
                          {idx + 1}
                        </span>
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* NEXT STEP BUTTON */}
            <div className="pt-2 flex justify-between items-center">
              <span className="text-xs text-slate-400 font-medium">Concept mastered? Proceed to the CLI lab setup.</span>
              <button
                onClick={() => setActiveStep("cli")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md shadow-purple-600/30 transition-all"
              >
                <span>Step 2: CLI Commands ➔</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ── STEP 2: TERMINAL & CLI SETUP ── */}
        {activeStep === "cli" && (
          <div className="space-y-6">
            
            {/* Terminal Command Card */}
            {lesson.practicalLab?.cliCommand && (
              <div className="rounded-2xl bg-black/60 border border-white/10 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span>Run in VS Code Integrated Terminal (Windows 11):</span>
                  </div>
                  <button
                    onClick={() => copyText(lesson.practicalLab.cliCommand, "cli")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold text-slate-200 transition-colors"
                  >
                    {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCli ? "Copied!" : "Copy Command"}</span>
                  </button>
                </div>
                <div className="bg-[#0c0d10] rounded-xl p-3.5 mono-font text-sm text-purple-300 font-semibold overflow-x-auto border border-white/5 whitespace-pre">
                  {lesson.practicalLab.cliCommand}
                </div>
              </div>
            )}

            {/* Target Workspace Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Project Folder</span>
                <div className="text-sm font-bold text-white mono-font flex items-center gap-2">
                  <span className="text-cyan-400">📁</span>
                  <span>{lesson.practicalLab?.targetFolder || "dotnet-lab"}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Primary Source File</span>
                <div className="text-sm font-bold text-white mono-font flex items-center gap-2">
                  <span className="text-purple-400">📄</span>
                  <span>{lesson.practicalLab?.primaryFile || "Program.cs"}</span>
                </div>
              </div>
            </div>

            {/* CLI Explanation Guide */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5 space-y-3">
              <h3 className="text-base font-bold text-white">Command Execution Breakdown</h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold mono-font">1.</span>
                  <div>
                    <strong className="text-cyan-400 mono-font">dotnet new:</strong> Initializes a brand new C# solution or project template with clean modern defaults.
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold mono-font">2.</span>
                  <div>
                    <strong className="text-cyan-400 mono-font">cd &lt;folder&gt;:</strong> Navigates your terminal session into the newly scaffolded project directory.
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold mono-font">3.</span>
                  <div>
                    <strong className="text-cyan-400 mono-font">code .:</strong> Seamlessly launches the project inside Visual Studio Code with the C# Dev Kit extension active.
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="pt-2 flex justify-between items-center">
              <button
                onClick={() => setActiveStep("overview")}
                className="text-xs font-bold text-slate-400 hover:text-white"
              >
                ← Back to Core Concept
              </button>
              <button
                onClick={() => setActiveStep("code")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md shadow-purple-600/30 transition-all"
              >
                <span>Step 3: View Code Implementation ➔</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: CODE IMPLEMENTATION ── */}
        {activeStep === "code" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-white">
                  {lesson.teacherDemo.title}
                </h2>
                <p className="text-xs text-slate-400 max-w-xl">
                  {lesson.teacherDemo.explanation}
                </p>
              </div>

              <button
                onClick={() => copyText(lesson.teacherDemo.code, "code")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold text-slate-200 transition-colors shrink-0"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? "Copied Code!" : "Copy Code"}</span>
              </button>
            </div>

            {/* Clean Code Viewer */}
            <div className="rounded-2xl bg-[#0e0f13] border border-white/10 overflow-hidden shadow-xl">
              <div className="bg-[#14151a] px-4 py-2.5 border-b border-white/5 flex items-center justify-between text-xs mono-font text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 inline-block" />
                  <span className="ml-2 font-semibold text-slate-300">Program.cs</span>
                </div>
                <span>C# 12 • .NET 9</span>
              </div>
              <pre className="p-4 sm:p-5 text-xs sm:text-sm mono-font text-slate-200 overflow-x-auto leading-relaxed">
                <code>{lesson.teacherDemo.code}</code>
              </pre>
            </div>

            {/* Debugging Challenge (if available) */}
            {lesson.debuggingChallenge && (
              <div className="rounded-2xl bg-amber-500/[0.03] border border-amber-500/20 p-5 space-y-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <Bug className="w-5 h-5" />
                  <h3 className="text-base font-extrabold text-white">
                    Performance / Debug Challenge: {lesson.debuggingChallenge.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {lesson.debuggingChallenge.bugExplanation}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mono-font">
                  <div className="p-3.5 rounded-xl bg-black/50 border border-red-500/20 space-y-1.5 overflow-x-auto">
                    <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider">⚠️ Buggy Pattern</span>
                    <pre className="text-slate-300 text-[11px] leading-relaxed">
                      <code>{lesson.debuggingChallenge.buggyCode}</code>
                    </pre>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/50 border border-emerald-500/20 space-y-1.5 overflow-x-auto">
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">✅ Production Fix</span>
                    <pre className="text-slate-200 text-[11px] leading-relaxed">
                      <code>{lesson.debuggingChallenge.fixedCode}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="pt-2 flex justify-between items-center">
              <button
                onClick={() => setActiveStep("cli")}
                className="text-xs font-bold text-slate-400 hover:text-white"
              >
                ← Back to CLI Setup
              </button>
              <button
                onClick={() => setActiveStep("practice")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md shadow-purple-600/30 transition-all"
              >
                <span>Step 4: Practice Lab &amp; Worksheet ➔</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 4: PRACTICE LAB & WORKSHEET ── */}
        {activeStep === "practice" && (
          <div className="space-y-6">
            
            {/* Practical Lab Challenge */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5 space-y-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-emerald-400" />
                  <span>Hands-on Lab: {lesson.practicalLab.labTitle}</span>
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {lesson.practicalLab.labDescription}
                </p>
              </div>

              {lesson.practicalLab.tasks && lesson.practicalLab.tasks.length > 0 && (
                <div className="space-y-3 pt-2">
                  {lesson.practicalLab.tasks.map((task, idx) => (
                    <div 
                      key={task.id}
                      className="p-4 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-md bg-purple-600/30 border border-purple-500/40 text-purple-300 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 mono-font">
                        {idx + 1}
                      </span>
                      <div className="space-y-1 flex-1">
                        <div className="text-sm font-bold text-white">{task.title}</div>
                        <div className="text-xs text-slate-300 leading-relaxed">{task.instruction}</div>
                        {task.hint && (
                          <div className="text-[11px] text-amber-300/80 font-medium pt-1">
                            💡 Hint: {task.hint}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Printable Laser Worksheet Card */}
            <div className="rounded-2xl bg-gradient-to-br from-purple-900/30 to-indigo-900/20 border border-purple-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  <span>Printable Laser Worksheet (Day {dayNumStr})</span>
                </div>
                <p className="text-xs text-slate-400 max-w-md">
                  Clean A4 laser printer-friendly edition with structured fill-in-the-blanks, true/false, and code tracing exercises.
                </p>
              </div>

              <Link
                href={`/worksheets/dotnet/day${dayNumStr}.html`}
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs transition-all shadow-md shrink-0"
              >
                <span>Open Worksheet</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Next Day Navigation */}
            {nextLesson && (
              <div className="pt-4 flex justify-end">
                <Link
                  href={`/dotnet/${nextLesson.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <span>Go to Day {nextLesson.day}: {nextLesson.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        )}

      </main>

      {/* GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}
