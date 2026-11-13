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
      // Trigger in-app native smooth auth prompt without opening separate window
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open_google_auth"));
      }
      const res = await signInWithGoogle();
      if (res && res.user && typeof window !== "undefined") {
        const email = res.user.email || "";
        let completed: number[] = [];
        try {
          const userDoc = await getDoc(doc(db, "users_progress", res.user.uid));
          if (userDoc.exists()) {
            completed = userDoc.data()?.bca_practical?.completedDays || [];
          }
        } catch {}
        if (completed.length === 0 && email) {
          try {
            const saved = localStorage.getItem(`nextsem_practical_completed_${email}`);
            if (saved) completed = JSON.parse(saved);
          } catch {}
        }
        const targetUrl = getNextPracticalDayUrl(completed);
        window.location.href = targetUrl;
      }
    } catch (error: any) {
      if (error?.code !== "auth/popup-closed-by-user") {
        console.error("Sign-in error:", error);
      }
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
      <div className="h-8 w-24 rounded-full bg-slate-800/80 animate-pulse border border-slate-700/60" />
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/profile"
          className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700/80 text-xs font-semibold text-white transition-all cursor-pointer shadow-sm hover:border-emerald-500/40"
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
          <span className="text-slate-200 max-w-[110px] truncate">
            {user.displayName?.split(" ")[0] || "Profile"}
          </span>
        </Link>

        <button
          onClick={handleSignOut}
          className="p-1.5 rounded-full bg-slate-800/60 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 transition-colors cursor-pointer border border-slate-700/60"
          title="Sign Out"
        >
          <LogOut size={13} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleSignIn}
      className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 hover:border-emerald-500/60 text-white text-xs font-extrabold shadow-sm transition-all group cursor-pointer whitespace-nowrap"
      title="Sign in with Google"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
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
      <span className="hidden sm:inline">Sign in with Google</span>
      <span className="sm:hidden">Sign In</span>
    </button>
  );
}

