"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, BookOpen, Terminal, Sparkles, ExternalLink } from "lucide-react";
import searchIndex from "@/data/searchIndex.json";

interface SearchItem {
  id?: string;
  title: string;
  url?: string;
  href?: string;
  path?: string;
  description?: string;
  desc?: string;
  category?: string;
  type?: string;
}

export default function SeamlessHeroSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside to collapse dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter items directly in-place
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const items = (searchIndex as any[]) || [];
    return items
      .filter((item) => {
        const title = (item.title || "").toLowerCase();
        const desc = (item.description || item.desc || "").toLowerCase();
        const cat = (item.category || item.type || "").toLowerCase();
        return title.includes(q) || desc.includes(q) || cat.includes(q);
      })
      .slice(0, 8);
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto z-30">
      {/* Seamless Search Input (No Popups!) */}
      <div className="relative flex items-center w-full rounded-2xl bg-white dark:bg-[#14151a]/95 border border-slate-300 dark:border-slate-700/80 hover:border-emerald-500/70 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all shadow-lg dark:shadow-xl">
        <div className="pl-4 text-[#04AA6D] dark:text-emerald-400 shrink-0">
          <Search className="w-4 h-4" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search Full Stack tracks, HTML, CSS, React, Jobs..."
          className="w-full py-3 sm:py-3.5 pl-3 pr-12 sm:pr-20 bg-transparent text-base sm:text-sm text-[#0f172a] dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="p-1.5 mr-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0f172a] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <div className="pr-3 hidden sm:flex items-center pointer-events-none shrink-0">
            <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 px-2 py-0.5 rounded-lg select-none">
              Press /
            </span>
          </div>
        )}
      </div>

      {/* In-Place Seamless Dropdown Results */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#17181c] border border-slate-200 dark:border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800 max-h-96 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <div className="px-4 py-2 bg-slate-50 dark:bg-[#111216] flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
            <span>Matching Lessons &amp; Topics</span>
            <span className="text-[#04AA6D] dark:text-emerald-400 font-mono">{results.length} found</span>
          </div>

          {results.length > 0 ? (
            results.map((item, idx) => {
              const targetUrl = item.url || item.href || item.path || "/course";
              return (
                <Link
                  key={idx}
                  href={targetUrl}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between p-3.5 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group cursor-pointer"
                >
                  <div className="space-y-0.5 text-left pr-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold text-[#0f172a] dark:text-white group-hover:text-[#04AA6D] dark:group-hover:text-emerald-400 transition-colors">
                        {item.title}
                      </span>
                      {(item.category || item.type) && (
                        <span className="text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700">
                          {item.category || item.type}
                        </span>
                      )}
                    </div>
                    {(item.description || item.desc) && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        {item.description || item.desc}
                      </p>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#04AA6D] dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              );
            })
          ) : (
            <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-xs space-y-2">
              <p>No direct lesson found for "{query}".</p>
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                <span className="text-[11px] text-slate-500">Quick explore:</span>
                {["HTML", "CSS", "React", "Jobs"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setQuery(tag);
                      inputRef.current?.focus();
                    }}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-semibold transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

