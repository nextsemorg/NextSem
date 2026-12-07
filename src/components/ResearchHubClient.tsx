"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Database,
  ExternalLink,
  Home,
  Layers
} from "lucide-react";
import { RESEARCH_ITEMS, ResearchArchitectureItem } from "@/data/rolePathwaysData";

const CATEGORIES: Array<"All" | ResearchArchitectureItem["category"]> = [
  "All",
  "Systems & C++",
  ".NET Architecture",
  "Web Standards",
  "Open Datasets & Tools"
];

export default function ResearchHubClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ResearchArchitectureItem["category"]
  >("All");

  const filteredItems =
    selectedCategory === "All"
      ? RESEARCH_ITEMS
      : RESEARCH_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="flex-1 flex flex-col w-full bg-slate-50 dark:bg-[#17181c] text-slate-900 dark:text-white font-sans">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#141519] px-4 sm:px-6 py-2.5"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-800 dark:text-slate-100 font-bold">
            Research &amp; CS Systems Hub
          </span>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="py-10 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#1d1f26] dark:to-[#17181c]">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#04AA6D]/10 border border-[#04AA6D]/30 text-xs font-bold text-[#04AA6D]">
            <Cpu className="w-3.5 h-3.5" />
            <span>Researcher Pathway • Systems, Architecture &amp; Open Data</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            CS Systems, .NET / C++ Architecture &amp; Open Datasets
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            Explore runtime internals, C++20 memory &amp; STL guides, .NET 9 Clean Architecture labs, official language specifications, and open computer science benchmark datasets.
          </p>

          {/* Category Filter Pills (44px touch targets) */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#04AA6D] text-white shadow-md shadow-[#04AA6D]/25"
                      : "bg-white dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.1] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture, Specs & Open Datasets Grid */}
      <section className="py-10 px-4 sm:px-6 max-w-6xl mx-auto w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const Icon =
              item.category === "Open Datasets & Tools"
                ? Database
                : item.category === ".NET Architecture"
                ? Layers
                : Cpu;

            return (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 hover:border-[#04AA6D]/70 transition-all flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.category}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 text-[11px] font-mono border border-slate-200 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-white/10">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
                    >
                      <span>Open External Resource</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
                    >
                      <span>Explore Track &amp; Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
