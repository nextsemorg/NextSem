"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import SeamlessHeroSearch from "@/components/SeamlessHeroSearch";
import LiveFullStackJobsWidget from "@/components/LiveFullStackJobsWidget";
import BcaStoriesTray from "@/components/bca/BcaStoriesTray";
import WindowsIcon from "@/components/WindowsIcon";
import {
  NextSemSparkleIcon,
  NextSemEmeraldSparkleIcon,
  NextSemMarkIcon,
  NextSemTerminalIcon,
  NextSemCodeIcon,
  NextSemDatabaseIcon,
  NextSemCloudIcon,
} from "@/components/icons/NextSemIconPack";

// Core 4 Full-Stack Curriculum Pillars with Custom NextSem Crafted Icons
const FULLSTACK_CURRICULUM = [
  {
    phase: "Phase 1",
    title: "Web Core & Git Workflows",
    icon: <NextSemTerminalIcon size={24} />,
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    url: "/webdeveloper/day-1",
    topics: ["HTML5 Semantic Architecture", "Modern CSS3 & Bento Layouts", "Windows 11 VS Code & Git CLI", "Automated GitHub Verification"],
  },
  {
    phase: "Phase 2",
    title: "Modern JavaScript & React 19",
    icon: <NextSemCodeIcon size={24} />,
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    url: "/javascript",
    topics: ["ES6+, Async/Await & Fetch API", "DOM Engines & Web APIs", "React 19 Hooks & Server Components", "Client State Management"],
  },
  {
    phase: "Phase 3",
    title: "Backend APIs & Databases",
    icon: <NextSemDatabaseIcon size={24} />,
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    url: "/nodejs",
    topics: ["Node.js Event Loop & V8", "Express.js RESTful API Endpoints", "PostgreSQL & MongoDB Relational Models", "JWT Authentication & Security"],
  },
  {
    phase: "Phase 4",
    title: "Cloud Deploy & Live Projects",
    icon: <NextSemCloudIcon size={24} />,
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    url: "/webdeveloper",
    topics: ["Next.js SSR & Full-Stack Apps", "Docker Containers & Cloud Hosting", "Production Portfolio Building", "Curated Hiring & Off-Campus Drives"],
  },
];

export default function SimpleHeroClient() {
  return (
    <div className="flex-1 flex flex-col w-full bg-[#070b14] text-slate-100 font-sans selection:bg-emerald-500/30">

      {/* ── 1. HERO SECTION: 100% PURE FULL-STACK WEB DEVELOPMENT ── */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0a0f1d] via-[#070b14] to-[#070b14]">
        {/* Ambient Subtle Cyber Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[200px] bg-teal-500/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">

          {/* Seamless Search Bar */}
          <div className="w-full max-w-2xl mx-auto space-y-3">
            <SeamlessHeroSearch />

            {/* Custom Brand Emblem Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300 font-medium shadow-lg shadow-black/40">
                <NextSemMarkIcon size={20} glow={true} />
                <span className="font-semibold text-emerald-400 uppercase tracking-wider text-[11px]">NextSem Academy</span>
                <span className="text-slate-500">•</span>
                <span>Full-Stack Web Development Curriculum</span>
                <NextSemEmeraldSparkleIcon size={14} className="animate-pulse" />
              </div>
            </div>
          </div>

          {/* Clean Main Headline */}
          <div className="space-y-3 max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
              Become a Production-Ready{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                Full Stack Web Developer.
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto font-normal">
              Learn modern web engineering from first principles to deployment. Master HTML5, CSS3, JavaScript ES6+, React 19, Node.js REST APIs, and automated Git workflows — verified line-by-line on your{" "}
              <span className="text-white font-medium inline-flex items-center">
                <WindowsIcon className="w-4 h-4 text-cyan-400" /> Windows 11 PC.
              </span>
            </p>
          </div>

          {/* Quick Value Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs text-slate-400 pt-1">
            <div className="flex items-center gap-2 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl">
              <NextSemEmeraldSparkleIcon size={14} />
              <span className="text-slate-200 font-medium">Step-by-Step Hands-On Labs</span>
            </div>
            <div className="flex items-center gap-2 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl">
              <NextSemEmeraldSparkleIcon size={14} />
              <span className="text-slate-200 font-medium">React 19 &amp; Node.js Full Stack</span>
            </div>
            <div className="flex items-center gap-2 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl">
              <NextSemEmeraldSparkleIcon size={14} />
              <span className="text-slate-200 font-medium">100% Free &amp; Open Access</span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <Link
              href="/webdeveloper/day-1"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Start Day 1 Lab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sitemap"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-semibold text-sm sm:text-base border border-white/10 transition-all"
            >
              <span>Explore All Topics</span>
            </Link>
          </div>

          {/* Verified Community Activity Feed */}
          <div className="pt-8 w-full text-left">
            <BcaStoriesTray />
          </div>

        </div>
      </section>

      {/* ── 2. FULL STACK CURRICULUM ROADMAP (4 CLEAR PILLARS) ── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono">
            <NextSemEmeraldSparkleIcon size={13} />
            <span>Full-Stack Curriculum Roadmap</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Everything You Need to Become Job-Ready
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A cohesive 4-phase journey designed to build production web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {FULLSTACK_CURRICULUM.map((col, idx) => (
            <Link
              key={idx}
              href={col.url}
              className="p-6 rounded-2xl bg-[#0b1120] hover:bg-[#10192e] border border-white/10 hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between group shadow-xl shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-emerald-500/30 transition-colors">
                      {col.icon}
                    </div>
                    <div>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${col.badgeColor}`}>
                        {col.phase}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mt-0.5">
                        {col.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-white/5">
                  {col.topics.map((t, tIdx) => (
                    <li key={tIdx} className="text-xs text-slate-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-emerald-400 font-semibold group-hover:underline">
                <span>Start Learning {col.phase}</span>
                <span>&rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 3. LIVE FULL STACK WEB DEVELOPER JOBS WIDGET ── */}
      <section className="border-t border-white/10 bg-[#0a0f1d]/50">
        <LiveFullStackJobsWidget />
      </section>

      {/* ── 4. CLEAN START CTA ── */}
      <section className="py-14 px-4 bg-gradient-to-b from-[#0a0f1d] to-[#070b14] border-t border-white/10 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
            <NextSemMarkIcon size={28} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Start Your Full Stack Journey Now
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            No credit card, no sign-up barrier. Start Day 1 workstation setup right from your browser or mobile phone.
          </p>
          <div className="pt-2">
            <Link
              href="/webdeveloper/day-1"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-xl shadow-emerald-500/20 transition-all hover:scale-105"
            >
              <span>Launch Day 1 Setup Lab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
