"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Play,
  Terminal,
  Sparkles
} from "lucide-react";
import SeamlessHeroSearch from "@/components/SeamlessHeroSearch";
import WindowsIcon from "@/components/WindowsIcon";

interface CompleteTrack {
  id: string;
  name: string;
  shortName: string;
  lessonsCount: string;
  tagline: string;
  href: string;
  hubHref: string;
  sampleTitle: string;
  sampleCode: string;
  sampleOutput: string;
}

const COMPLETE_TRACKS: CompleteTrack[] = [
  {
    id: "html",
    name: "HTML5",
    shortName: "HTML",
    lessonsCount: "104 Lessons",
    tagline: "The language for building web pages from scratch.",
    href: "/html/html-introduction-what-is-html/",
    hubHref: "/html/",
    sampleTitle: "HTML Example",
    sampleCode: `<!DOCTYPE html>
<html>
<body>
  <h1>Hello NextSem!</h1>
  <p>Zero login. Pure learning.</p>
</body>
</html>`,
    sampleOutput: "Hello NextSem! — Zero login. Pure learning."
  },
  {
    id: "css",
    name: "CSS3",
    shortName: "CSS",
    lessonsCount: "30 Lessons",
    tagline: "The language for styling responsive dark & modern UIs.",
    href: "/css/css-introduction-syntax-selectors/",
    hubHref: "/css/",
    sampleTitle: "CSS Example",
    sampleCode: `body {
  background-color: #17181c;
  color: #ffffff;
}
.btn {
  background: #04AA6D;
}`,
    sampleOutput: "Styled dark #17181c canvas with #04AA6D button."
  },
  {
    id: "js",
    name: "JavaScript",
    shortName: "JavaScript",
    lessonsCount: "24 Lessons",
    tagline: "The language for programming interactive web apps.",
    href: "/javascript/javascript-introduction-v8-engine-console/",
    hubHref: "/javascript/",
    sampleTitle: "JavaScript Example",
    sampleCode: `const greet = (name) => \`Welcome, \${name}!\`;
console.log(greet("Developer"));`,
    sampleOutput: "Welcome, Developer!"
  },
  {
    id: "cs",
    name: "C# (C-Sharp)",
    shortName: "C#",
    lessonsCount: "49 Lessons",
    tagline: "Modern C# 12 & .NET 8+ step-by-step from basics to LINQ.",
    href: "/cs/cs-intro/",
    hubHref: "/cs/",
    sampleTitle: "C# Example",
    sampleCode: `Console.WriteLine("Hello World!");
int[] nums = [10, 20, 30];
Console.WriteLine($"Sum: {nums.Sum()}");`,
    sampleOutput: "Hello World!\nSum: 60"
  },
  {
    id: "react",
    name: "React 19",
    shortName: "React",
    lessonsCount: "18 Lessons",
    tagline: "Build fast component-driven UIs with modern React hooks.",
    href: "/react/react-introduction-jsx-virtual-dom-setup/",
    hubHref: "/react/",
    sampleTitle: "React Example",
    sampleCode: `export default function Welcome() {
  return <h1>Hello React 19!</h1>;
}`,
    sampleOutput: "Rendered <h1>Hello React 19!</h1>"
  },
  {
    id: "node",
    name: "Node.js",
    shortName: "Node.js",
    lessonsCount: "18 Lessons",
    tagline: "Build fast JavaScript servers, APIs, and backend tools.",
    href: "/node/nodejs-introduction-event-loop-npm-modules/",
    hubHref: "/node/",
    sampleTitle: "Node.js Example",
    sampleCode: `import http from "node:http";
http.createServer((req, res) => {
  res.end("NextSem API Ready");
}).listen(3000);`,
    sampleOutput: "Server listening on http://localhost:3000"
  },
  {
    id: "cpp",
    name: "C++",
    shortName: "C++",
    lessonsCount: "21 Lessons",
    tagline: "High-performance systems programming, pointers & STL.",
    href: "/cpp/learn-cpp-introduction-and-windows-setup/",
    hubHref: "/cpp/",
    sampleTitle: "C++ Example",
    sampleCode: `#include <iostream>
int main() {
  std::cout << "Hello C++!" << std::endl;
  return 0;
}`,
    sampleOutput: "Hello C++!"
  },
  {
    id: "cli",
    name: "Windows CLI & CMD",
    shortName: "CLI",
    lessonsCount: "100 Lessons",
    tagline: "Master Windows 11 Command Prompt & developer automation.",
    href: "/cli/introduction-to-command-line-interface-cli-basics/",
    hubHref: "/cli/",
    sampleTitle: "CLI Example",
    sampleCode: `mkdir my-app
cd my-app
dir`,
    sampleOutput: "Directory of C:\\Users\\Dev\\my-app"
  },
  {
    id: "git",
    name: "Git & GitHub",
    shortName: "Git",
    lessonsCount: "15 Lessons",
    tagline: "Version control, branching, commits & GitHub workflows.",
    href: "/git/download-install-git-windows-11-setup/",
    hubHref: "/git/",
    sampleTitle: "Git Example",
    sampleCode: `git init
git add .
git commit -m "feat: first commit"`,
    sampleOutput: "[main (root-commit)] feat: first commit"
  },
  {
    id: "dotnet",
    name: ".NET 9 Practical Labs",
    shortName: ".NET Labs",
    lessonsCount: "18 Labs",
    tagline: "Hands-on EF Core, Minimal APIs, Blazor & Clean Architecture.",
    href: "/dotnet/",
    hubHref: "/dotnet/",
    sampleTitle: ".NET Minimal API",
    sampleCode: `var app = WebApplication.Create();
app.MapGet("/ping", () => "Pong!");
app.Run();`,
    sampleOutput: "GET /ping -> 200 OK: Pong!"
  }
];

export default function SimpleHeroClient() {
  const [selectedId, setSelectedId] = useState<string>("html");
  const [showSampleOutput, setShowSampleOutput] = useState<boolean>(false);

  const selectedTrack =
    COMPLETE_TRACKS.find((t) => t.id === selectedId) ?? COMPLETE_TRACKS[0];

  return (
    <div className="flex-1 flex flex-col w-full bg-[#17181c] text-white font-sans">
      {/* 1. CLEAN NO-LOGIN HERO ASKING WHAT USER WANTS TO LEARN */}
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-12 px-4 sm:px-6 border-b border-white/10 bg-gradient-to-b from-[#1d1f26] to-[#17181c]">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#04AA6D]/10 border border-[#04AA6D]/30 text-xs font-bold text-[#04AA6D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free • No Login Required • Instant Lessons</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            What do you want to{" "}
            <span className="text-[#04AA6D]">learn today?</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Choose any complete course below and start learning immediately — clean step-by-step lessons, live{" "}
            <strong className="text-white">Try it Yourself »</strong> examples, and{" "}
            <span className="inline-flex items-center gap-1 text-white font-semibold">
              <WindowsIcon className="w-3.5 h-3.5 text-[#04AA6D]" /> Windows 11
            </span>{" "}
            ready code. No account or sign-in needed.
          </p>

          {/* Quick Pill Picker */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {COMPLETE_TRACKS.map((track) => {
              const active = track.id === selectedTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(track.id);
                    setShowSampleOutput(false);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#04AA6D] text-white shadow-lg shadow-[#04AA6D]/25"
                      : "bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/10"
                  }`}
                >
                  {track.shortName}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-2">
            <SeamlessHeroSearch />
          </div>
        </div>
      </section>

      {/* 2. W3SCHOOLS-STYLE INTERACTIVE PREVIEW FOR SELECTED SUBJECT */}
      <section className="py-10 px-4 sm:px-6 border-b border-white/10 bg-[#141519]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
            <span className="inline-block px-3 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-extrabold uppercase tracking-wider">
              {selectedTrack.lessonsCount} • Complete Track
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {selectedTrack.name}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              {selectedTrack.tagline}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href={selectedTrack.href}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
              >
                <span>Start Learning {selectedTrack.shortName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={selectedTrack.hubHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 font-bold text-sm border border-white/10 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#04AA6D]" />
                <span>All Topics</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#1f2128] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#04AA6D]" />
                <span>{selectedTrack.sampleTitle}</span>
              </h3>
              <span className="text-xs font-semibold text-slate-400">No login required</span>
            </div>

            <pre className="p-4 rounded-lg bg-[#111318] border-l-4 border-[#04AA6D] text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{selectedTrack.sampleCode}</code>
            </pre>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowSampleOutput((s) => !s)}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>{showSampleOutput ? "Hide Output" : "Try it Yourself »"}</span>
              </button>
              <Link
                href={selectedTrack.href}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
              >
                <span>Open Lesson 1</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {showSampleOutput && (
              <div className="p-3 rounded-lg bg-black/60 border border-white/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-[#04AA6D]" />
                  <span>Output</span>
                </div>
                <pre className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-pre-wrap">
                  {selectedTrack.sampleOutput}
                </pre>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. ALL COMPLETE TRACKS DIRECTORY */}
      <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              All Complete Courses
            </h2>
            <p className="text-sm text-slate-300">
              Every subject below has complete lessons ready to read right now — zero login walls.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMPLETE_TRACKS.map((track) => (
            <Link
              key={track.id}
              href={track.href}
              className="group p-5 rounded-xl bg-[#1f2128] border border-white/10 hover:border-[#04AA6D]/70 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-[#04AA6D] transition-colors">
                    {track.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{track.lessonsCount}</span>
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {track.tagline}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#04AA6D]">
                <span>Learn {track.shortName}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
