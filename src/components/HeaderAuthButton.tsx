"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { auth, signInWithGoogle, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { LogIn, LogOut, User as UserIcon, Sparkles } from "lucide-react";
import { getNextPracticalDayUrl } from "@/data/bcaPracticalData";

export default function HeaderAuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      setImgError(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    try {
      // Trigger in-app native smooth auth modal so student can choose Google, Email or Guest without popup blocking
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open_google_auth"));
      }
    } catch (error: any) {
      console.error("Sign-in open error:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign-out error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[44px] h-11 w-24 rounded-full bg-slate-200 dark:bg-slate-800/80 animate-pulse border border-slate-300 dark:border-slate-700/60" />
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/profile"
          className="flex items-center gap-2 min-h-[44px] px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-xs font-semibold text-[#0f172a] dark:bg-slate-800/90 dark:hover:bg-slate-700/90 dark:border-slate-700/80 dark:text-white transition-all cursor-pointer shadow-sm hover:border-emerald-500/40"
          title={`Signed in as ${user.displayName || user.email}`}
        >
          {user.photoURL && !imgError ? (
            <img
              src={user.photoURL}
              alt={user.displayName || "User"}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onError={() => setImgError(true)}
              className="w-5 h-5 rounded-full object-cover border border-emerald-500/60"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#04AA6D] border border-emerald-500/40 flex items-center justify-center text-[10px] font-bold">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : <UserIcon size={12} />}
            </div>
          )}
          <span className="text-[#0f172a] dark:text-slate-200 max-w-[110px] truncate">
            {user.displayName?.split(" ")[0] || "Profile"}
          </span>
        </Link>

        <button
          onClick={handleSignOut}
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 text-slate-600 border border-slate-300 dark:bg-slate-800/60 dark:hover:bg-rose-500/20 dark:hover:text-rose-400 dark:text-slate-400 dark:border-slate-700/60 transition-colors cursor-pointer"
          title="Sign Out"
          aria-label="Sign Out"
        >
          <LogOut size={15} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleSignIn}
      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-300 hover:border-emerald-500/60 text-[#0f172a] dark:bg-slate-800/90 dark:hover:bg-slate-700/90 dark:border-slate-700 dark:hover:border-emerald-500/60 dark:text-white text-xs font-extrabold shadow-sm transition-all group cursor-pointer whitespace-nowrap"
      title="Login"
      aria-label="Login"
    >
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        />
      </svg>
      <span>Login</span>
    </button>
  );
}

