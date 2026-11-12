"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, Check, X, ShieldCheck } from "lucide-react";
import { useStudentProgress } from "@/context/StudentProgressContext";

export default function CookieBanner() {
  const { user } = useStudentProgress();
  const [showBanner, setShowBanner] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const consent = localStorage.getItem("nextsem_cookie_consent");
      if (consent) return; // User already accepted/declined

      // Check if user has active saved progress or has logged in
      const hasSavedProgress = 
        Boolean(localStorage.getItem("nextsem_student_progress")) ||
        Boolean(localStorage.getItem("user_progress")) ||
        Boolean(localStorage.getItem("bca_practical_progress")) ||
        Boolean(user);

      // Sirf tab trigger karein jab progress save ho rahi ho ya user logged in ho
      if (hasSavedProgress) {
        const timer = setTimeout(() => setShowBanner(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      console.warn("Cookie consent check notice:", e);
    }
  }, [user]);

  const handleAcceptAll = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("nextsem_cookie_consent", "accepted");
        localStorage.setItem("cookie_consent", "true");
      } catch (e) {
        console.error(e);
      }
    }
    setShowBanner(false);
  };

  const handleDismiss = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("nextsem_cookie_consent", "essential");
        localStorage.setItem("cookie_consent", "essential");
      } catch (e) {
        console.error(e);
      }
    }
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[99999] pointer-events-auto font-sans max-w-sm sm:max-w-md w-full px-3 sm:px-0">
      {/* Compact, non-intrusive card */}
      <div className="bg-[#0f1117]/95 backdrop-blur-xl border border-emerald-500/40 rounded-2xl p-4 shadow-2xl text-white space-y-3 animate-in slide-in-from-bottom-5 duration-300">
        
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-[#04AA6D] shrink-0">
              <Cookie size={15} />
            </div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
                Save Progress &amp; Cookies
              </h4>
              <span className="bg-emerald-500/20 text-[#04AA6D] border border-emerald-500/40 text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full">
                GDPR
              </span>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            title="Dismiss"
          >
            <X size={15} />
          </button>
        </div>

        {/* Short & crisp message */}
        <p className="text-[11px] text-slate-300 leading-relaxed">
          We use local storage &amp; cookies to save your <strong className="text-white">learning streak</strong>, verify GitHub CLI tasks, and keep you logged in.
        </p>

        {/* Bottom row: Privacy Link + Compact Buttons */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
          <Link 
            href="/privacy" 
            className="text-[10px] text-emerald-400 hover:underline flex items-center gap-1 font-medium"
          >
            <ShieldCheck size={11} />
            <span>Privacy</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleDismiss}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-750 text-slate-400 hover:text-white text-[10px] font-semibold transition-all cursor-pointer"
            >
              Essential
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[10px] transition-all flex items-center gap-1 shadow-sm cursor-pointer active:scale-95"
            >
              <Check size={12} className="stroke-[3]" />
              <span>Allow &amp; Save</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
