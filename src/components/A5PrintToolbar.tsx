"use client";

import React, { useEffect, useState } from "react";
import { Printer, BookOpen, Eye } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const ADMIN_EMAIL = "nextsem.academy@gmail.com";

interface A5PrintToolbarProps {
  title: string;
  subtitle?: string;
  notebookMode: boolean;
  onToggleNotebookMode: () => void;
}

export default function A5PrintToolbar({
  title,
  subtitle = "A4 Spiral Notebook (210 × 297 mm • 16 mm left binding gutter)",
  notebookMode,
  onToggleNotebookMode,
}: A5PrintToolbarProps) {
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsOwner(user?.email?.toLowerCase() === ADMIN_EMAIL);
    });
    return () => unsub();
  }, []);

  if (!isOwner) return null;

  return (
    <>
      <div className="no-print rounded-2xl bg-white dark:bg-[#0c1328] border border-emerald-500/40 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black text-slate-950 dark:text-white truncate">
              {title} — A4 Spiral Notebook Edition
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
              {subtitle} &bull; Full A4 Spiral Print (210 × 297 mm)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleNotebookMode}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              notebookMode
                ? "bg-amber-500 border-amber-400 text-slate-950"
                : "bg-slate-100 dark:bg-[#060c18] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{notebookMode ? "Exit A4 Preview" : "A4 Notebook Preview"}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors cursor-pointer shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print A4 Spiral PDF</span>
          </button>
        </div>
      </div>

      <div className="hidden print-only border-b-2 border-slate-900 pb-2 mb-4">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-600">
          <span>NextSem Academy • Computer Basics &amp; Windows 11</span>
          <span>A4 Spiral Notebook • nextsem.online</span>
        </div>
        <h1 className="text-lg font-black text-slate-950 mt-1">{title}</h1>
      </div>
    </>
  );
}
