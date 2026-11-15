"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import manifestData from "@/data/adminDocsManifest.json";
import {
  Search,
  BookOpen,
  FileText,
  ChevronRight,
  Folder,
  Layers,
  Sparkles,
  Zap,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  Menu,
  X,
  ExternalLink,
  Code2,
  Terminal,
  Compass,
} from "lucide-react";

interface DocManifestItem {
  id: string;
  filename: string;
  title: string;
  relPath: string;
  category: string;
  categoryName: string;
  categoryOrder: number;
  categoryIcon: string;
  sizeKb: string;
  lineCount: number;
  wordCount: number;
  summary: string;
}

export default function AdminDocsViewerClient() {
  const [selectedId, setSelectedId] = useState<string>("doc_0");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [docContent, setDocContent] = useState<string>("");
  const [loadingContent, setLoadingContent] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Categories list
  const categories = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number; icon: string; order: number }>();
    manifestData.forEach((item: DocManifestItem) => {
      if (!map.has(item.category)) {
        map.set(item.category, {
          id: item.category,
          name: item.categoryName,
          count: 0,
          icon: item.categoryIcon,
          order: item.categoryOrder,
        });
      }
      map.get(item.category)!.count += 1;
    });
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, []);

  // Filtered docs list
  const filteredDocs = useMemo(() => {
    return (manifestData as DocManifestItem[]).filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.filename.toLowerCase().includes(q) ||
        item.relPath.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const activeDoc = useMemo(() => {
    return (manifestData as DocManifestItem[]).find((d) => d.id === selectedId) || (manifestData[0] as DocManifestItem);
  }, [selectedId]);

  // Load document content dynamically when selectedId changes
  useEffect(() => {
    let isMounted = true;
    setLoadingContent(true);
    fetch(`/admin-docs/${activeDoc.id}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setDocContent(data.content || "");
          setLoadingContent(false);
        }
      })
      .catch((err) => {
        console.error("Error loading doc chunk:", err);
        if (isMounted) {
          setDocContent("⚠️ Failed to load document content. Please try refreshing.");
          setLoadingContent(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [activeDoc.id]);

  const handleCopy = () => {
    if (!docContent) return;
    navigator.clipboard.writeText(docContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30">
      {/* Top Header Bar */}
      <header className="h-16 border-b border-white/10 bg-[#0a0f1d]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-black text-lg shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              NS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base tracking-tight">Admin Knowledge Hub</span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  Documentation Hub
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                All .md files & logs unified in readable clean layout
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/curriculum-blueprint"
            className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            Curriculum Blueprint
          </Link>

          <Link
            href="/admin/day1-workbench"
            className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            Day 1 Workbench
          </Link>

          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg border border-emerald-500/30 transition-colors"
          >
            <span>Back to Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Document Navigation */}
        <aside
          className={`fixed md:static inset-y-0 left-0 top-16 md:top-0 w-80 lg:w-96 bg-[#0a0f1d] border-r border-white/10 flex flex-col z-30 transition-transform duration-300 ease-in-out ${
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          {/* Search Bar */}
          <div className="p-3 border-b border-white/10 bg-[#0d1424]">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 130+ docs, ideas, logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Category Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pt-2.5 pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`text-[11px] whitespace-nowrap px-2.5 py-1 rounded-lg border transition-all ${
                  selectedCategory === "all"
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-medium"
                    : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                }`}
              >
                All ({manifestData.length})
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`text-[11px] whitespace-nowrap px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 ${
                    selectedCategory === c.id
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-medium"
                      : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <span>{c.icon}</span>
                  <span>{c.name.split(" ")[1] || c.name}</span>
                  <span className="text-[10px] text-slate-400 opacity-70">({c.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Docs Scrollable List */}
          <div className="flex-1 overflow-y-auto divide-y divide-white/5 scrollbar-thin scrollbar-thumb-white/10">
            {filteredDocs.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-xs">No matching documentation files found.</p>
              </div>
            ) : (
              filteredDocs.map((item) => {
                const isSelected = item.id === activeDoc.id;
                const isPrimary = item.category === "primary" || item.category === "automation";
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedId(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full text-left p-3.5 transition-all flex items-start gap-3 relative ${
                      isSelected
                        ? "bg-emerald-500/10 border-l-4 border-emerald-400 text-white"
                        : "hover:bg-white/[0.03] text-slate-300 border-l-4 border-transparent"
                    }`}
                  >
                    <div
                      className={`mt-0.5 p-1.5 rounded-lg border shrink-0 ${
                        isPrimary
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                          : isSelected
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-white/5 text-slate-400 border-white/10"
                      }`}
                    >
                      {item.category === "primary" ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : item.category === "automation" ? (
                        <Zap className="w-3.5 h-3.5" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span
                          className={`text-xs font-semibold truncate ${
                            isSelected ? "text-emerald-300" : isPrimary ? "text-amber-200" : "text-slate-200"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-1 mb-1.5">{item.summary}</p>

                      <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span className="font-mono">{item.sizeKb} KB</span>
                        <span>•</span>
                        <span>{item.lineCount} lines</span>
                        <span>•</span>
                        <span className="truncate opacity-75">{item.relPath}</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Pane: Document Viewer */}
        <main className="flex-1 flex flex-col bg-[#070b14] overflow-hidden">
          {/* Document Header */}
          <div className="px-6 py-4 border-b border-white/10 bg-[#0a0f1d]/50 flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <span className="text-emerald-400">{activeDoc.categoryIcon}</span>
                <span className="font-medium">{activeDoc.categoryName}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="font-mono text-slate-300">{activeDoc.filename}</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                {activeDoc.title}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
                title="Copy entire markdown file"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy Raw"}</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs font-mono text-slate-400">
                <span>{activeDoc.sizeKb} KB</span>
                <span>|</span>
                <span>{activeDoc.lineCount} Lines</span>
                <span>|</span>
                <span>{activeDoc.wordCount} Words</span>
              </div>
            </div>
          </div>

          {/* Document Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
              {loadingContent ? (
                <div className="py-20 flex flex-col items-center justify-center text-slate-400">
                  <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-sm">Loading document...</p>
                </div>
              ) : (
                <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
                  {/* File Metadata Card */}
                  <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-emerald-400" />
                      <span className="font-mono text-slate-300">{activeDoc.relPath}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>Category: <strong className="text-slate-200">{activeDoc.categoryName}</strong></span>
                    </div>
                  </div>

                  {/* Rendered Markdown Formatted Output */}
                  <div className="space-y-4 font-mono text-[13px] leading-relaxed text-slate-200 overflow-x-auto whitespace-pre-wrap selection:bg-emerald-500/30">
                    {docContent}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

