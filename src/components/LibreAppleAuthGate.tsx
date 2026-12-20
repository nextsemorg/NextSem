"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithGoogle } from "@/lib/firebase";

export default function LibreAppleAuthGate({
  redirectTo = "/libre/vba",
  title = "Learn Complete VBA from NextSem",
  subtitle = "Save your work & continue anytime.",
}: {
  redirectTo?: string;
  title?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await signInWithGoogle();
      if (res && "user" in res && res.user) {
        router.replace(redirectTo);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Google Sign-In cancelled or blocked.";
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#030712] text-white flex items-center justify-center px-4 py-12">
      {/* Apple-style Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.7) 0%, rgba(56,189,248,0.45) 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[320px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.65) 0%, rgba(59,130,246,0.35) 55%, transparent 80%)",
        }}
      />

      {/* Frosted Glass Card */}
      <div className="relative z-10 w-full max-w-2xl rounded-[32px] border border-white/15 bg-white/[0.04] backdrop-blur-2xl shadow-[0_30px_120px_-20px_rgba(16,185,129,0.28)] px-6 py-12 sm:px-12 sm:py-16 text-center">
        {/* Large Official GitHub Logo + NextSem Pill */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/[0.07] border border-white/15 flex items-center justify-center shadow-lg">
            {/* Official GitHub Octocat Mark */}
            <svg
              viewBox="0 0 24 24"
              className="w-12 h-12 sm:w-14 sm:h-14 fill-white"
              aria-label="GitHub"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </div>
        </div>

        {/* Minimal Flashy Tagline */}
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
          {title}
        </h1>

        <p className="mt-4 text-base sm:text-xl font-medium text-slate-300 tracking-tight">
          {subtitle}{" "}
          <span className="text-emerald-400 font-semibold">Push to GitHub.</span>
        </p>

        {/* Large Apple-Style Google Sign-In CTA */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="group relative inline-flex items-center justify-center gap-4 min-h-[64px] px-8 sm:px-10 rounded-full bg-white text-slate-950 font-bold text-lg sm:text-xl tracking-tight shadow-[0_0_50px_rgba(255,255,255,0.28)] hover:shadow-[0_0_65px_rgba(52,211,153,0.45)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 cursor-pointer disabled:opacity-60"
          >
            {/* Large 4-Color Official Google G Logo */}
            <svg
              viewBox="0 0 24 24"
              className="w-8 h-8 shrink-0"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>{loading ? "Signing in..." : "Sign in with Google"}</span>
          </button>

          {error && (
            <p className="text-sm text-rose-400 font-semibold max-w-md">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
