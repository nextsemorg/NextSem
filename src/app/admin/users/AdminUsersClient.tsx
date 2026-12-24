"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { ArrowLeft, Download, ExternalLink, RefreshCw, Search, ShieldCheck, Users } from "lucide-react";

const ADMIN_EMAIL = "nextsem.academy@gmail.com";

function UserAvatar({
  photoURL,
  githubAvatarUrl,
  githubUsername,
  displayName,
  sizeClass = "w-9 h-9",
}: {
  photoURL: string;
  githubAvatarUrl: string;
  githubUsername: string;
  displayName: string;
  sizeClass?: string;
}) {
  const candidates = [
    photoURL,
    githubAvatarUrl,
    githubUsername ? `https://github.com/${githubUsername}.png?size=80` : "",
  ].filter(Boolean);
  const [idx, setIdx] = useState(0);
  const activeSrc = candidates[idx];

  if (!activeSrc) {
    return (
      <div className={`${sizeClass} rounded-full bg-emerald-500/20 text-emerald-300 font-black flex items-center justify-center shrink-0`}>
        {displayName.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setIdx((prev) => prev + 1)}
      className={`${sizeClass} rounded-full object-cover border border-slate-700 shrink-0`}
    />
  );
}

interface UserProgressDoc {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  githubUsername: string;
  githubAvatarUrl: string;
  githubPagesUrl: string;
  vbaCompleted: number[];
  vbaPushedCount: number;
  htmlCompleted: number[];
  htmlPushedCount: number;
  htmlLatestUrl: string;
  practicalCompleted: string[];
  followersCount: number;
  followingCount: number;
  updatedAt: string;
}

export default function AdminUsersClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [rows, setRows] = useState<UserProgressDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "github" | "vba" | "html">("all");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const snap = await getDocs(collection(db, "users_progress"));
      const list: UserProgressDoc[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        const vbaComp = Array.isArray(data.vbaCompletedLessons)
          ? (data.vbaCompletedLessons as number[])
          : Array.isArray(data.libreCompletedLessons)
          ? (data.libreCompletedLessons as number[])
          : [];
        const vbaPushedObj =
          data.vbaPushedUrls && typeof data.vbaPushedUrls === "object"
            ? (data.vbaPushedUrls as Record<string, unknown>)
            : {};
        const bcaPractical =
          data.bca_practical && typeof data.bca_practical === "object"
            ? (data.bca_practical as Record<string, unknown>)
            : {};
        const bcaDays = Array.isArray(bcaPractical.completedDays)
          ? (bcaPractical.completedDays as number[])
          : [];
        const bcaHtmlDays = bcaDays.filter((d) => typeof d === "number" && d >= 1 && d <= 10);
        const bcaUrls =
          bcaPractical.githubRepoUrls && typeof bcaPractical.githubRepoUrls === "object"
            ? (bcaPractical.githubRepoUrls as Record<string, string>)
            : {};
        const bcaHtmlUrls: Record<string, string> = {};
        for (const [k, v] of Object.entries(bcaUrls)) {
          const n = Number(k);
          if (n >= 1 && n <= 10 && typeof v === "string" && v) {
            bcaHtmlUrls[String(n)] = v;
          }
        }

        const htmlLegacy = Array.isArray(data.htmlCompletedLessons)
          ? (data.htmlCompletedLessons as number[])
          : [];
        const htmlInter = Array.isArray(data.htmlInteractiveCompleted)
          ? (data.htmlInteractiveCompleted as number[])
          : [];
        const htmlComp = Array.from(new Set([...htmlLegacy, ...htmlInter, ...bcaHtmlDays])).sort((a, b) => a - b);
        const htmlPushedObj: Record<string, string> = {
          ...bcaHtmlUrls,
          ...(data.htmlInteractivePushed && typeof data.htmlInteractivePushed === "object"
            ? (data.htmlInteractivePushed as Record<string, string>)
            : {}),
        };
        const htmlPushedKeys = Object.keys(htmlPushedObj)
          .map((k) => Number(k))
          .filter((n) => !Number.isNaN(n))
          .sort((a, b) => a - b);
        const htmlLatestUrl =
          htmlPushedKeys.length > 0
            ? String(htmlPushedObj[String(htmlPushedKeys[htmlPushedKeys.length - 1])] || "")
            : "";
        const topPracComp = Array.isArray(data.completedDays)
          ? (data.completedDays as (string | number)[]).map(String)
          : [];
        const pracComp = Array.from(new Set([...topPracComp, ...bcaDays.map(String)]));
        const followers = Array.isArray(data.followers) ? data.followers.length : 0;
        const following = Array.isArray(data.following) ? data.following.length : 0;
        const ghUser = String(data.githubUsername || bcaPractical.githubUsername || "");

        return {
          uid: d.id,
          displayName: String(data.displayName || data.name || ghUser || "Learner"),
          email: String(data.email || ""),
          photoURL: String(data.photoURL || data.githubAvatarUrl || ""),
          githubUsername: ghUser,
          githubAvatarUrl: String(data.githubAvatarUrl || ""),
          githubPagesUrl: String(
            data.githubPagesUrl || (ghUser ? `https://github.com/${ghUser}` : "")
          ),
          vbaCompleted: vbaComp,
          vbaPushedCount: Object.keys(vbaPushedObj).length,
          htmlCompleted: htmlComp,
          htmlPushedCount: htmlPushedKeys.length,
          htmlLatestUrl,
          practicalCompleted: pracComp,
          followersCount: followers,
          followingCount: following,
          updatedAt: String(data.updatedAt || ""),
        };
      });
      list.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
      setRows(list);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load users_progress from Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && user?.email?.toLowerCase() === ADMIN_EMAIL) {
      loadUsers();
    }
  }, [authReady, user]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === "github" && !r.githubUsername) return false;
      if (filter === "vba" && r.vbaCompleted.length === 0 && r.vbaPushedCount === 0) return false;
      if (filter === "html" && r.htmlCompleted.length === 0 && r.htmlPushedCount === 0) return false;
      if (!q) return true;
      return (
        r.displayName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.githubUsername.toLowerCase().includes(q) ||
        r.uid.toLowerCase().includes(q)
      );
    });
  }, [rows, search, filter]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Sign-in failed.");
    }
  };

  const exportCsv = () => {
    const header = "UID,Name,Email,GitHub,PagesURL,VBA_Completed,VBA_Pushed,HTML_Completed,HTML_Pushed,Practical_Days,UpdatedAt";
    const lines = filtered.map((r) =>
      [
        r.uid,
        r.displayName,
        r.email,
        r.githubUsername,
        r.githubPagesUrl,
        r.vbaCompleted.length,
        r.vbaPushedCount,
        r.htmlCompleted.length,
        r.htmlPushedCount,
        r.practicalCompleted.length,
        r.updatedAt,
      ]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nextsem-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#070b14] text-slate-200 flex items-center justify-center p-6">
        <div className="text-sm font-bold animate-pulse">Checking admin session...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-slate-800 bg-[#0d1424] p-8 text-center space-y-5 shadow-2xl">
          <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto" />
          <h1 className="text-2xl font-black">NextSem Admin Users Dashboard</h1>
          <p className="text-sm text-slate-400">
            Sign in with <strong className="text-emerald-300">{ADMIN_EMAIL}</strong> to view all logged-in users and their progress.
          </p>
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm cursor-pointer"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-rose-500/40 bg-[#140d14] p-8 text-center space-y-4">
          <h1 className="text-xl font-black text-rose-400">Admin Access Only</h1>
          <p className="text-sm text-slate-300">
            Signed in as <strong>{user.email}</strong>. This dashboard is restricted to <strong>{ADMIN_EMAIL}</strong>.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/" className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold">
              Go Home
            </Link>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="px-4 py-2 rounded-xl bg-rose-500 text-slate-950 text-xs font-black cursor-pointer"
            >
              Switch Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const ghCount = rows.filter((r) => Boolean(r.githubUsername)).length;
  const vbaCount = rows.filter((r) => r.vbaCompleted.length > 0 || r.vbaPushedCount > 0).length;
  const pracCount = rows.filter((r) => r.practicalCompleted.length > 0).length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#070b14] text-slate-100 px-3 sm:px-6 lg:px-8 py-5">
      <div className="w-full max-w-[1440px] mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <Link
              href="/libre/vba"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to VBA</span>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-black flex items-center gap-2">
                <Users className="w-6 h-6 text-emerald-400" />
                <span>NextSem Logged-In Users Dashboard</span>
              </h1>
              <p className="text-xs text-slate-400">
                Admin: <span className="text-emerald-400 font-bold">{user.email}</span> • Live Firestore (`users_progress`)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadUsers}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-4">
            <div className="text-[11px] font-bold uppercase text-slate-400">Total Users</div>
            <div className="text-2xl font-black text-white mt-1">{rows.length}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-4">
            <div className="text-[11px] font-bold uppercase text-slate-400">GitHub Connected</div>
            <div className="text-2xl font-black text-sky-400 mt-1">{ghCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-4">
            <div className="text-[11px] font-bold uppercase text-slate-400">VBA Learners</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">{vbaCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-4">
            <div className="text-[11px] font-bold uppercase text-slate-400">Practical Track</div>
            <div className="text-2xl font-black text-amber-400 mt-1">{pracCount}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, GitHub username, UID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0d1424] border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "github", "vba", "html"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase cursor-pointer ${
                  filter === f
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-500/40 bg-rose-950/30 p-4 text-sm font-bold text-rose-300">
            {error}
          </div>
        )}

        {/* Resizable Card View for Mobile & Narrow Windows (< lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:hidden">
          {filtered.map((r) => (
            <div key={r.uid} className="rounded-2xl border border-slate-800 bg-[#0d1424] p-4 space-y-3 min-w-0">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <UserAvatar
                    photoURL={r.photoURL}
                    githubAvatarUrl={r.githubAvatarUrl}
                    githubUsername={r.githubUsername}
                    displayName={r.displayName}
                    sizeClass="w-9 h-9"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{r.displayName}</div>
                    <div className="text-xs text-slate-400 truncate">{r.email || "—"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-[11px] whitespace-nowrap">
                    VBA {r.vbaCompleted.length}/20 ({r.vbaPushedCount})
                  </span>
                  <span className="px-2 py-1 rounded-full bg-sky-500/15 text-sky-300 font-bold text-[11px] whitespace-nowrap">
                    HTML {r.htmlCompleted.length}/10 ({r.htmlPushedCount})
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-slate-800/70">
                <div>
                  {r.githubUsername ? (
                    <a
                      href={r.githubPagesUrl || `https://github.com/${r.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-bold text-sky-300 hover:underline"
                    >
                      <span>@{r.githubUsername}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-500">GitHub: —</span>
                  )}
                </div>
                <div className="text-slate-400">
                  {r.updatedAt ? new Date(r.updatedAt).toLocaleString("en-IN") : "—"}
                </div>
              </div>
            </div>
          ))}
          {!loading && filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-slate-800 bg-[#0d1424] py-10 text-center text-slate-500">
              No matching users found.
            </div>
          )}
        </div>

        {/* Full Table View for Wide Desktop (lg+) */}
        <div className="hidden lg:block rounded-2xl border border-slate-800 bg-[#0d1424] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">Student</th>
                  <th className="py-3 px-3">Email</th>
                  <th className="py-3 px-3">GitHub</th>
                  <th className="py-3 px-3">VBA</th>
                  <th className="py-3 px-3">HTML / Prac</th>
                  <th className="py-3 px-3">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map((r) => (
                  <tr key={r.uid} className="hover:bg-slate-900/50">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <UserAvatar
                          photoURL={r.photoURL}
                          githubAvatarUrl={r.githubAvatarUrl}
                          githubUsername={r.githubUsername}
                          displayName={r.displayName}
                          sizeClass="w-8 h-8"
                        />
                        <div>
                          <div className="font-bold text-white whitespace-nowrap">{r.displayName}</div>
                          <div className="text-[10px] font-mono text-slate-500">{r.uid.slice(0, 12)}…</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{r.email || "—"}</td>
                    <td className="py-3 px-3">
                      {r.githubUsername ? (
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                          <span className="font-mono font-bold text-sky-300">@{r.githubUsername}</span>
                          {r.githubPagesUrl && (
                            <a
                              href={r.githubPagesUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-400 hover:text-emerald-300"
                              title="Open GitHub Pages"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-xs whitespace-nowrap">
                        {r.vbaCompleted.length}/20 ({r.vbaPushedCount} pushed)
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-300 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 font-bold text-xs">
                          {r.htmlCompleted.length}/10 ({r.htmlPushedCount} pushed)
                        </span>
                        {r.githubUsername && r.htmlPushedCount > 0 && (
                          <a
                            href={
                              r.htmlLatestUrl ||
                              `https://github.com/${r.githubUsername}/${r.githubUsername}.github.io/tree/main/html-track`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-0.5 font-semibold"
                            title="Open HTML GitHub Pages"
                          >
                            <span>Repo</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <span className="text-slate-400">• Prac: <strong>{r.practicalCompleted.length}d</strong></span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-400 whitespace-nowrap">
                      {r.updatedAt ? new Date(r.updatedAt).toLocaleString("en-IN") : "—"}
                    </td>
                  </tr>
                ))}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-500">
                      No matching users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
