"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Compass,
  ArrowUpRight,
  ChevronRight,
  FolderTree,
} from "lucide-react";
import topicsData from "@/data/allTopicsDirectory.json";
import ThemeToggle from "@/components/ThemeToggle";

interface TopicItem {
  id: string;
  url: string;
  title: string;
  category: string;
  categoryName: string;
  categoryIcon: string;
  categoryOrder: number;
}

export default function UserSitemap() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Compile categories with counts
  const categories = useMemo(() => {
    const map = new Map<string, { id: string; name: string; icon: string; count: number; order: number }>();
    (topicsData as TopicItem[]).forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, {
          id: item.category,
          name: item.categoryName,
          icon: item.categoryIcon,
          count: 0,
          order: item.categoryOrder,
        });
      }
      map.get(item.category)!.count += 1;
    });
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, []);

  // Filter topics based on search & category
  const filteredTopics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return (topicsData as TopicItem[]).filter((item) => {
      const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="w-full min-h-screen bg-[#070b14] text-white flex flex-col justify-between font-sans selection:bg-[#04AA6D]/30 relative">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 relative z-10 flex-1">
        {/* Breadcrumb / Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium">All Published Topics & Directory</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {topicsData.length} Live Published Pages Indexed
            </span>
            <ThemeToggle />
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-emerald-300 font-mono">
            <FolderTree className="w-3.5 h-3.5 text-emerald-400" />
            <span>Complete NextSem Public Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Explore All Published Topics
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Every interactive lab, tutorial, terminal exercise, and syllabus module published on NextSem — direct, searchable, and one click away.
          </p>
        </div>

        {/* Controls: Search + Filter Tabs */}
        <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-4 sm:p-5 mb-8 shadow-xl shadow-black/40 space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across 820+ topics, e.g. 'flexbox', 'git', 'react', 'day-1', 'loops'..."
              className="w-full pl-12 pr-4 py-3.5 bg-black/50 border border-white/15 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-white/10 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none pt-1">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`text-xs px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === "all"
                  ? "bg-emerald-500 text-black border-emerald-400 font-bold shadow-lg shadow-emerald-500/20"
                  : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>🌐 All Topics</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedCategory === "all" ? "bg-black/20 text-black" : "bg-white/10 text-slate-400"}`}>
                {topicsData.length}
              </span>
            </button>

            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === c.id
                    ? "bg-emerald-500 text-black border-emerald-400 font-bold shadow-lg shadow-emerald-500/20"
                    : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{c.icon}</span>
                <span>{c.name.split(" ")[0]}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedCategory === c.id ? "bg-black/20 text-black" : "bg-white/10 text-slate-400"}`}>
                  {c.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-4 px-1">
          <span>Showing <strong className="text-white">{filteredTopics.length}</strong> topics</span>
          {selectedCategory !== "all" && (
            <span className="text-emerald-400">
              Filter: {categories.find((c) => c.id === selectedCategory)?.name}
            </span>
          )}
        </div>

        {/* Topics Grid */}
        {filteredTopics.length === 0 ? (
          <div className="p-16 bg-[#0b1120] border border-dashed border-white/10 rounded-2xl text-center space-y-3">
            <Compass className="w-10 h-10 mx-auto text-slate-600" />
            <h3 className="text-base font-bold text-white">No topics matched your search</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              We couldn&apos;t find any pages matching &quot;{searchQuery}&quot;. Try searching for &apos;html&apos;, &apos;css&apos;, &apos;day-1&apos;, or reset filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-2 text-xs font-semibold text-emerald-400 hover:underline"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredTopics.map((topic) => (
              <Link
                key={topic.id}
                href={topic.url}
                className="group p-4 bg-[#0b1120] hover:bg-[#10192e] border border-white/10 hover:border-emerald-500/40 rounded-xl transition-all duration-200 flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/90 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <span>{topic.categoryIcon}</span>
                      <span className="truncate max-w-[150px]">{topic.categoryName.split(" ")[0]}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white line-clamp-2 leading-snug">
                    {topic.title}
                  </h3>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 group-hover:text-slate-400">
                  <span className="truncate max-w-[200px]">{topic.url}</span>
                  <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans">
                    Open &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* Footer Note */}
      <footer className="w-full py-8 text-center text-xs text-slate-500 border-t border-white/10 bg-[#0a0f1d] mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 NextSem Academy • Master Public Topics Directory ({topicsData.length} Pages)</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <Link href="/admin" className="hover:text-emerald-400 transition-colors">Admin Docs Hub</Link>
            <Link href="/sitemap.xml" className="hover:text-emerald-400 transition-colors">Sitemap XML</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
