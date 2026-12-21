"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { collection, limit, onSnapshot, query } from "firebase/firestore";
import {
  ChevronDown,
  ChevronUp,
  CloudCheck,
  ExternalLink,
  Flame,
  Globe,
  Home,
  LogIn,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { auth, db, signInWithGoogle } from "@/lib/firebase";
import { useStudentProgress } from "@/context/StudentProgressContext";
import { useProgress } from "@/context/ProgressContext";
import ReadingThemeSwitcher from "@/components/ReadingThemeSwitcher";
import { loadSavedGitHubPages, type GitHubPagesRecord } from "@/lib/libreWriterGitHub";
import { INITIAL_COMMUNITY_STORIES, getAvatarGradient, formatTimeAgo } from "@/data/bcaStoriesData";

interface LiveStudentItem {
  id: string;
  name: string;
  avatarUrl?: string;
  pagesUrl: string;
  badge: string;
  timeLabel: string;
}

const QUICK_TRACKS = [
  { label: "Practical", href: "/practical" },
  { label: "VBA", href: "/libre/vba" },
  { label: "HTML", href: "/html" },
  { label: "CSS", href: "/css" },
  { label: "JS", href: "/javascript" },
  { label: "React", href: "/react" },
  { label: "Git", href: "/git" },
  { label: "CLI", href: "/cli" },
];

const MORE_TRACKS = [
  { label: "LibreOffice Writer", href: "/libre/writer" },
  { label: "Node.js", href: "/node" },
  { label: "C Programming", href: "/c" },
  { label: "C++ Programming", href: "/cpp" },
  { label: "C# / .NET", href: "/dotnet" },
  { label: "Projects", href: "/projects" },
  { label: "Roadmap", href: "/full-stack-web-development-roadmap" },
  { label: "Playground", href: "/playground" },
];

export default function LoggedInUnifiedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const [user, setUser] = useState<User | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);
  const [showTray, setShowTray] = useState(true);
  const [trayHovered, setTrayHovered] = useState(false);
  const trayScrollRef = useRef<HTMLDivElement>(null);
  const [pagesRecord, setPagesRecord] = useState<GitHubPagesRecord | null>(null);
  const [liveStudents, setLiveStudents] = useState<LiveStudentItem[]>([]);

  const { completedDays, githubUsername } = useStudentProgress();
  const { totalCompleted: trackCompleted } = useProgress();

  const skipShell =
    pathname.startsWith("/a4") ||
    pathname.startsWith("/admin/screenshot") ||
    pathname.startsWith("/lesson-preview");

  useEffect(() => {
    setPagesRecord(loadSavedGitHubPages());
    try {
      const pref = localStorage.getItem("nextsem_unified_tray_open");
      if (pref === "false") {
        setShowTray(false);
      } else {
        // Show once briefly (~3.5s) then auto-collapse so it doesn't clutter the top
        const timer = window.setTimeout(() => {
          setShowTray(false);
        }, 3500);
        const unsub = onAuthStateChanged(auth, (u) => {
          setUser(u);
        });
        return () => {
          window.clearTimeout(timer);
          unsub();
        };
      }
    } catch {
      // ignore
    }

    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const isLibreRoute = pathname.startsWith("/libre");
    const q = query(collection(db, "users_progress"), limit(30));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items: LiveStudentItem[] = [];
        const seen = new Set<string>();

        if (!isLibreRoute && pagesRecord?.pagesUrl) {
          seen.add(pagesRecord.username.toLowerCase());
          items.push({
            id: `self-${pagesRecord.username}`,
            name: pagesRecord.username,
            pagesUrl: pagesRecord.pagesUrl,
            badge: `L${Math.max(1, Object.keys(pagesRecord.lessons || {}).length)}`,
            timeLabel: "Active now",
          });
        }

        snap.forEach((docSnap) => {
          const d = docSnap.data() as {
            displayName?: string;
            githubUsername?: string;
            githubAvatarUrl?: string;
            githubPagesUrl?: string;
            vbaLessonsCount?: number;
            libreWriterLessonsCount?: number;
            completedDays?: number[];
            updatedAt?: string;
          };
          if (isLibreRoute) {
            const vbaDone = d.vbaLessonsCount || 0;
            if (vbaDone <= 0) return;
          }
          const uname = d.githubUsername;
          const url =
            (uname ? `https://${uname.toLowerCase().replace(/_/g, "-")}.github.io/home/` : "") ||
            d.githubPagesUrl ||
            "";
          if (uname && url && !seen.has(uname.toLowerCase())) {
            seen.add(uname.toLowerCase());
            const badge = isLibreRoute
              ? `V${d.vbaLessonsCount || 1}`
              : d.libreWriterLessonsCount
                ? `L${d.libreWriterLessonsCount}`
                : `D${d.completedDays?.length || 1}`;
            items.push({
              id: docSnap.id,
              name: d.displayName?.split(" ")[0] || uname,
              avatarUrl: d.githubAvatarUrl,
              pagesUrl: url,
              badge,
              timeLabel: d.updatedAt ? formatTimeAgo(d.updatedAt) : "Active",
            });
          }
        });

        // Merge baseline community stories only on non-Libre practical routes
        if (!isLibreRoute) {
          INITIAL_COMMUNITY_STORIES.forEach((s) => {
            const key = s.userName.toLowerCase();
            if (!seen.has(key) && s.githubPagesUrl) {
              seen.add(key);
              items.push({
                id: s.id,
                name: s.userName.split(" ")[0],
                avatarUrl: s.userAvatar || undefined,
                pagesUrl: s.githubPagesUrl,
                badge: `D${s.latestDay || 1}`,
                timeLabel: s.lastActive || "Active",
              });
            }
          });
        }

        setLiveStudents(items);
      },
      () => {
        if (isLibreRoute) {
          setLiveStudents([]);
          return;
        }
        const fallback = INITIAL_COMMUNITY_STORIES.filter((s) => s.githubPagesUrl).map((s) => ({
          id: s.id,
          name: s.userName.split(" ")[0],
          avatarUrl: s.userAvatar || undefined,
          pagesUrl: s.githubPagesUrl as string,
          badge: `D${s.latestDay || 1}`,
          timeLabel: s.lastActive || "Active",
        }));
        setLiveStudents(fallback);
      }
    );
    return () => unsub();
  }, [pagesRecord, pathname]);

  useEffect(() => {
    const el = trayScrollRef.current;
    if (!el || !showTray) return;
    let animId: number;
    let forward = true;
    const step = () => {
      if (!trayHovered && el) {
        const max = el.scrollWidth - el.clientWidth;
        if (max > 10) {
          if (forward) {
            el.scrollLeft += 0.55;
            if (el.scrollLeft >= max - 2) forward = false;
          } else {
            el.scrollLeft -= 0.55;
            if (el.scrollLeft <= 2) forward = true;
          }
        }
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [trayHovered, showTray, liveStudents.length]);

  if (skipShell) {
    return <>{children}</>;
  }

  const handleGuestSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch {
      // ignore cancelled popup
    } finally {
      setSigningIn(false);
    }
  };

  const totalCompleted = completedDays.length + trackCompleted;

  const personalPagesUrl =
    pagesRecord?.pagesUrl ||
    (githubUsername
      ? `https://${githubUsername.toLowerCase().replace(/_/g, "-")}.github.io/libre-writer/`
      : undefined);

  const toggleTray = () => {
    setShowTray((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("nextsem_unified_tray_open", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="nextsem-unified-shell min-h-screen flex flex-col">
      {/* Unified Logged-In Sticky Bar (Practical + LibreWriter Combined) */}
      <div className="no-print sticky top-0 z-50 border-b border-[var(--theme-border)] bg-[var(--theme-surface)]/95 backdrop-blur-md">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Left: Home + Track Pills */}
          <div className="flex items-center gap-2 min-w-0 flex-1 pr-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)] text-xs sm:text-sm font-black shrink-0 hover:opacity-90"
            >
              <Home className="w-4 h-4 text-[var(--theme-accent)]" />
              <span>NextSem</span>
            </Link>

            <nav aria-label="Quick tracks" className="hidden md:flex items-center gap-1.5">
              {QUICK_TRACKS.map((t) => {
                const active = pathname === t.href || pathname.startsWith(`${t.href}/`);
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                      active
                        ? "bg-[var(--theme-accent)] text-[#17110d]"
                        : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]"
                    }`}
                  >
                    {t.label}
                  </Link>
                );
              })}

              {/* More Tracks Dropdown */}
              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    MORE_TRACKS.some((t) => pathname === t.href || pathname.startsWith(`${t.href}/`))
                      ? "bg-[var(--theme-accent)] text-[#17110d]"
                      : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]"
                  }`}
                >
                  <span>More</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {moreOpen && (
                  <div className="absolute left-0 top-10 z-50 w-48 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-bg)] shadow-2xl p-1.5 flex flex-col gap-0.5">
                    {MORE_TRACKS.map((t) => {
                      const active = pathname === t.href || pathname.startsWith(`${t.href}/`);
                      return (
                        <Link
                          key={t.href}
                          href={t.href}
                          onClick={() => setMoreOpen(false)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                            active
                              ? "bg-[var(--theme-accent)] text-[#17110d]"
                              : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]"
                          }`}
                        >
                          {t.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right: Cloud Status, Public Pages, Theme Switcher, Profile, Sign Out */}
          <div className="ml-auto flex items-center gap-2 shrink-0">
            {user ? (
              <>
                <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-xs font-bold text-emerald-400">
                  <CloudCheck className="w-3.5 h-3.5" />
                  <span>{totalCompleted} Done</span>
                </span>

                {personalPagesUrl && (
                  <a
                    href={personalPagesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)] text-xs font-bold text-[var(--theme-accent)] hover:opacity-90"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">My Pages</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </>
            ) : null}

            <div className="hidden sm:block">
              <ReadingThemeSwitcher />
            </div>
            <div className="sm:hidden">
              <ReadingThemeSwitcher compact />
            </div>

            {user ? (
              <>
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)] text-xs font-bold hover:opacity-90"
                >
                  {user.photoURL && !avatarError ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Profile"}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-4 h-4 text-[var(--theme-accent)]" />
                  )}
                  <span className="hidden sm:inline max-w-[110px] truncate">
                    {user.displayName?.split(" ")[0] || "Profile"}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => void signOut(auth)}
                  title="Sign out"
                  className="p-1.5 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-card)] text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                {!pathname?.startsWith("/libre/writer") &&
                  !pathname?.startsWith("/libre/vba") &&
                  !pathname?.startsWith("/html") &&
                  !pathname?.startsWith("/practical") && (
                  <button
                    type="button"
                    onClick={() => void handleGuestSignIn()}
                    disabled={signingIn}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--theme-accent)] text-[#17110d] text-xs font-black hover:opacity-90 transition cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>{signingIn ? "Signing in..." : "Sign In"}</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Student Stories & Updates tray is strictly shown on logged-in /practical/ landing page only */}
      </div>

      {/* Main Page Content */}
      <div className="flex-1 w-full">{children}</div>
    </div>
  );
}
