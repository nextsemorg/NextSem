"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Layers,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Terminal,
  Briefcase,
  Sparkles,
  ChevronDown
} from "lucide-react";

export default function EcosystemDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 border border-slate-700 hover:border-amber-500/50 text-slate-200 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
        title="Nextsem Ecosystem Portals"
        aria-expanded={isOpen}
      >
        <Sparkles size={13} className="text-amber-400" />
        <span className="font-extrabold text-amber-300">Portals</span>
        <ChevronDown size={11} className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#17181c] border border-slate-700 shadow-2xl p-3 z-50 animate-fadeIn text-left">
          <div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              Nextsem Universe Portals
            </span>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-1.5 py-0.5 rounded">
              Official Hubs
            </span>
          </div>

          <div className="space-y-1.5 mt-2">
            {/* 1. StudyGuide NCERT & NIOS */}
            <a
              href="https://nextsem-ncert-2403.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/80 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <BookOpen size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white group-hover:text-amber-300 transition-colors">
                    StudyGuide NCERT &amp; NIOS
                  </span>
                  <ExternalLink size={11} className="text-slate-500" />
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Classes 1–12 Books, Notes &amp; Bilingual Solutions
                </p>
              </div>
            </a>

            {/* 2. CS-Guide & BCA Hub */}
            <Link
              href="/bca"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/80 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                <GraduationCap size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white group-hover:text-blue-300 transition-colors">
                    CS-Guide &amp; BCA Hub
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  IGNOU BCA 1st Sem, C Simulator &amp; Exam Papers
                </p>
              </div>
            </Link>

            {/* 3. 50-Day Coding Lab */}
            <Link
              href="/bca/practical"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/80 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                <Terminal size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white group-hover:text-emerald-300 transition-colors">
                    50-Day Practical Coding Lab
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Live GitHub Push Verification &amp; Full-Stack Tracks
                </p>
              </div>
            </Link>

            {/* 4. Tech Jobs */}
            <Link
              href="/jobs"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/80 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                <Briefcase size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white group-hover:text-rose-300 transition-colors">
                    Tech Jobs &amp; Internships
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Curated Off-Campus Drives &amp; Govt Notifications
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-800 text-center">
            <Link
              href="/#ecosystem"
              onClick={() => setIsOpen(false)}
              className="text-[10px] font-bold text-[#04AA6D] hover:underline"
            >
              View Full Ecosystem Matrix &amp; Mobile Apps ❯
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

