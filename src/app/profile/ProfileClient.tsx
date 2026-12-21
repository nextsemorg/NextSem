"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  auth, signInWithGoogle, db 
} from "@/lib/firebase";
import { signOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useProgress } from "@/context/ProgressContext";
import { useStudentProgress } from "@/context/StudentProgressContext";
import { usePWA } from "@/hooks/usePWA";
import { LANGUAGES, changeLanguage } from "@/components/TranslateWidget";
import ResumeLessonBanner from "@/components/ResumeLessonBanner";
import MilestoneBadge from "@/components/MilestoneBadge";
import ShareButton from "@/components/ShareButton";
import { getLastLessonCloud, getLastLessonLocal, isMilestoneAwarded, saveMilestoneAwarded, LastLesson } from "@/lib/userProgressSync";
import { loadSavedGitHubPages, type GitHubPagesRecord } from "@/lib/libreWriterGitHub";

import { 
  Terminal, Code, Palette, BookOpen, CheckCircle2, Circle, 
  ArrowRight, ArrowLeft, LogOut, LogIn, ShieldAlert, Download, 
  Languages, Sparkles, Award, CloudCheck, RefreshCw, User, Flame, Lock,
  Target, TrendingUp, Search, X, Globe, ExternalLink
} from "lucide-react";
import searchIndex from "@/data/searchIndex.json";
import { cliLessons } from "@/data/cliLessonsData";
import { htmlLessons } from "@/data/htmlLessonsData";
import { gitLessons } from "@/data/gitLessonsData";
import { cssLessons } from "@/data/cssLessonsData";
import { jsLessons } from "@/data/jsLessonsData";
import { reactLessons } from "@/data/reactLessonsData";
import { nodeLessons } from "@/data/nodeLessonsData";
import { cppLessons } from "@/data/cppLessonsData";

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  photo: string | null;
  uid: string;
}

export default function ProfileClient() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [githubPages, setGithubPages] = useState<GitHubPagesRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const { completedChapters, totalCompleted, completedAssignments } = useProgress();
  const { completedDays, githubUsername } = useStudentProgress();
  const { isInstallable, installApp } = usePWA();

  // Interactive Tracks Progress States (VBA, HTML5, LibreWriter)
  const [vbaDone, setVbaDone] = useState<number[]>([]);
  const [vbaPushedCount, setVbaPushedCount] = useState<number>(0);
  const [htmlDone, setHtmlDone] = useState<number[]>([]);
  const [htmlPushedCount, setHtmlPushedCount] = useState<number>(0);
  const [htmlPortfolioUrl, setHtmlPortfolioUrl] = useState<string | null>(null);
  const [writerCount, setWriterCount] = useState<number>(0);

  // CMD Progress States
  const [terminalStep, setTerminalStep] = useState(0);
  const [terminalCertified, setTerminalCertified] = useState(false);
  // Resume lesson & milestone states
  const [lastLesson, setLastLesson] = useState<LastLesson | null>(null);
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "in_progress" | "completed" | "not_started">("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  // Global Ctrl+K / Cmd+K & Escape shortcut for Search Modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Sync auth & progress on mount
  useEffect(() => {
    setGithubPages(loadSavedGitHubPages());
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const initials = firebaseUser.displayName
          ? firebaseUser.displayName.split(" ").map((n) => n[0]).join("").substring(0, 2)
          : "NS";
        
        const profileObj: UserProfile = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || "Nextsem Full Stack Student",
          email: firebaseUser.email || "",
          avatar: initials.toUpperCase(),
          photo: firebaseUser.photoURL,
        };
        setUser(profileObj);

        // Load last lesson (local first, then cloud)
        const localLast = getLastLessonLocal(firebaseUser.email);
        if (localLast) setLastLesson(localLast);
        getLastLessonCloud(firebaseUser.email || "").then((cloudLast) => {
          if (cloudLast) setLastLesson(cloudLast);
        });

        // Sync local terminal progress with cloud
        const email = firebaseUser.email || "";
        const localStep = parseInt(localStorage.getItem(`nextsem_terminal_step_${email}`) || "0", 10);
        const localCertified = localStorage.getItem(`nextsem_terminal_certified_${email}`) === "true";
        setTerminalStep(localStep);
        setTerminalCertified(localCertified);

        // Load local interactive track progress
        try {
          const vRaw = localStorage.getItem(`nextsem_vba_completed_${email}`);
          if (vRaw) setVbaDone(JSON.parse(vRaw));
          const vpRaw = localStorage.getItem(`nextsem_vba_pushed_${email}`);
          if (vpRaw) setVbaPushedCount(Object.keys(JSON.parse(vpRaw)).length);
          const hRaw = localStorage.getItem("nextsem_html_completed");
          if (hRaw) setHtmlDone(JSON.parse(hRaw));
          const hpRaw = localStorage.getItem("nextsem_html_pushed");
          if (hpRaw) setHtmlPushedCount(Object.keys(JSON.parse(hpRaw)).length);
          const hpUrl = localStorage.getItem("nextsem_html_portfolio_url");
          if (hpUrl) setHtmlPortfolioUrl(hpUrl);
        } catch {
          // ignore
        }

        try {
          const userDocRef = doc(db, "users_progress", firebaseUser.uid);
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            const dbData = docSnap.data();
            if (dbData.updatedAt) setLastSyncedAt(String(dbData.updatedAt));
            if (Array.isArray(dbData.vbaCompletedLessons)) {
              setVbaDone((prev) => Array.from(new Set([...prev, ...dbData.vbaCompletedLessons])).sort((a, b) => a - b));
            }
            if (dbData.vbaPushedUrls && typeof dbData.vbaPushedUrls === "object") {
              setVbaPushedCount((prev) => Math.max(prev, Object.keys(dbData.vbaPushedUrls).length));
            }
            if (Array.isArray(dbData.htmlInteractiveCompleted)) {
              setHtmlDone((prev) => Array.from(new Set([...prev, ...dbData.htmlInteractiveCompleted])).sort((a, b) => a - b));
            }
            if (dbData.htmlInteractivePushed && typeof dbData.htmlInteractivePushed === "object") {
              setHtmlPushedCount((prev) => Math.max(prev, Object.keys(dbData.htmlInteractivePushed).length));
            }
            if (dbData.htmlInteractivePortfolioUrl) {
              setHtmlPortfolioUrl(String(dbData.htmlInteractivePortfolioUrl));
            }
            if (typeof dbData.libreWriterLessonsCount === "number") {
              setWriterCount(dbData.libreWriterLessonsCount);
            }
            if (dbData.githubPagesUrl) {
              setGithubPages((prev) => ({
                username: String(dbData.githubUsername || prev?.username || "student"),
                repoName: prev?.repoName || `${dbData.githubUsername || "student"}.github.io`,
                pagesUrl: String(dbData.githubPagesUrl),
                repoUrl: String(dbData.githubLibreWriterRepoUrl || prev?.repoUrl || ""),
                updatedAt: String(dbData.updatedAt || new Date().toISOString()),
                lessons: prev?.lessons || {},
              }));
            }
            const dbStep = dbData.stepIdx || 0;
            const dbCertified = dbData.courseCertified || false;
            if (dbStep > localStep || (dbStep === localStep && dbCertified)) {
              setTerminalStep(dbStep);
              setTerminalCertified(dbCertified);
              localStorage.setItem(`nextsem_terminal_step_${email}`, dbStep.toString());
              localStorage.setItem(`nextsem_terminal_certified_${email}`, dbCertified.toString());
            }
          } else {
            // Save initial local progress to cloud
            await setDoc(userDocRef, {
              email,
              stepIdx: localStep,
              courseCertified: localCertified,
              updatedAt: new Date().toISOString(),
            }, { merge: true });
          }
        } catch (e) {
          console.error("Cloud progress sync error:", e);
        }
      } else {
        setUser(null);
        // Load guest terminal step from guest localStorage
        const guestStep = parseInt(localStorage.getItem("nextsem_terminal_step_guest") || "0", 10);
        const guestCertified = localStorage.getItem("nextsem_terminal_certified_guest") === "true";
        setTerminalStep(guestStep);
        setTerminalCertified(guestCertified);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setSyncing(true);
      await signInWithGoogle();
    } catch (err) {
      console.error("Sign-In Error: ", err);
    } finally {
      setSyncing(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("nextsem_user");
      window.dispatchEvent(new Event("nextsem_auth_changed"));
      setUser(null);
    } catch (err) {
      console.error("Sign-Out Error: ", err);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account? All progress and certificates will be removed permanently."
    );
    if (!confirmed) return;

    try {
      const firebaseUser = auth.currentUser;
      if (firebaseUser) {
        await firebaseUser.delete();
        localStorage.removeItem("nextsem_user");
        window.dispatchEvent(new Event("nextsem_auth_changed"));
        setUser(null);
        router.push("/");
      }
    } catch (err: unknown) {
      const error = err as { code?: string };
      if (error.code === "auth/requires-recent-login") {
        alert("For security, please sign out, sign in again, and then retry account deletion.");
      } else {
        alert("Failed to delete account. Please check your connection and try again.");
      }
    }
  };

  // Module Progress Calculations
  const completedCliCount = cliLessons.filter(l => completedChapters[l.slug] || completedChapters[l.id]).length;
  const completedHtmlCount = htmlLessons.filter(l => completedChapters[l.slug] || completedChapters[l.id]).length;
  const completedGitCount = gitLessons.filter(l => completedChapters[l.slug] || completedChapters[l.id]).length;

  const cliPercent = Math.round((completedCliCount / cliLessons.length) * 100) || (terminalCertified ? 100 : Math.round((terminalStep / 10) * 100));
  const htmlPercent = Math.round((completedHtmlCount / htmlLessons.length) * 100);
  const gitPercent = Math.round((completedGitCount / gitLessons.length) * 100);
  const isHtmlCompleted = htmlLessons.length > 0 && completedHtmlCount >= htmlLessons.length;

  const isHtmlLessonDone = (l: { slug: string; id?: string | number }) =>
    Boolean(completedChapters[l.slug] || (l.id !== undefined ? completedChapters[String(l.id)] : false));

  const nextHtmlLesson = htmlLessons.find((l) => !isHtmlLessonDone(l)) || null;
  const lastCompletedHtmlLesson = [...htmlLessons].reverse().find((l) => isHtmlLessonDone(l)) || null;
  const currentHtmlUrl =
    lastLesson?.subject === "html" && lastLesson.slug
      ? `/html/${lastLesson.slug}`
      : lastCompletedHtmlLesson
      ? `/html/${lastCompletedHtmlLesson.slug}`
      : htmlLessons[0]
      ? `/html/${htmlLessons[0].slug}`
      : "/html";
  const currentHtmlTitle =
    lastLesson?.subject === "html" && lastLesson.title
      ? lastLesson.title
      : lastCompletedHtmlLesson
      ? lastCompletedHtmlLesson.title
      : htmlLessons[0]?.title || "HTML5 Introduction";

  const countCompleted = (items: ReadonlyArray<{ slug: string; id?: string | number }>) =>
    items.filter((l) => completedChapters[l.slug] || (l.id !== undefined ? completedChapters[String(l.id)] : false)).length;

  const allUserTracks = [
    { id: "html", name: "HTML5 Web Dev", href: "/html", completed: completedHtmlCount, total: htmlLessons.length, percent: htmlPercent },
    { id: "cli", name: "Windows CLI / CMD", href: "/cli", completed: completedCliCount, total: cliLessons.length, percent: cliPercent },
    { id: "css", name: "CSS3 Styling & Layout", href: "/css", completed: countCompleted(cssLessons), total: cssLessons.length },
    { id: "js", name: "JavaScript Essentials", href: "/javascript", completed: countCompleted(jsLessons), total: jsLessons.length },
    { id: "git", name: "Git & GitHub", href: "/git", completed: completedGitCount, total: gitLessons.length, percent: gitPercent },
    { id: "react", name: "React Frontend", href: "/react", completed: countCompleted(reactLessons), total: reactLessons.length },
    { id: "node", name: "Node.js Backend", href: "/node", completed: countCompleted(nodeLessons), total: nodeLessons.length },
    { id: "cpp", name: "C++ Programming", href: "/cpp", completed: countCompleted(cppLessons), total: cppLessons.length },
  ];

  const visibleTracks = isHtmlCompleted ? allUserTracks : allUserTracks.filter((t) => t.id === "html");

  const userTrackStatuses = visibleTracks
    .map((track) => {
      const pct = track.percent !== undefined ? track.percent : track.total > 0 ? Math.round((track.completed / track.total) * 100) : 0;
      const status: "completed" | "in_progress" | "not_started" =
        pct >= 100 ? "completed" : pct > 0 || track.completed > 0 ? "in_progress" : "not_started";
      return { ...track, percent: pct, status };
    })
    .sort((a, b) => b.percent - a.percent);

  const statusCounts = {
    completed: userTrackStatuses.filter((t) => t.status === "completed").length,
    in_progress: userTrackStatuses.filter((t) => t.status === "in_progress").length,
    not_started: userTrackStatuses.filter((t) => t.status === "not_started").length,
  };
  const filteredTrackStatuses =
    statusFilter === "all" ? userTrackStatuses : userTrackStatuses.filter((t) => t.status === statusFilter);

  const TARGET_TOTAL = 300; // 100 lessons per subject × 3 subjects
  const overallPercent = TARGET_TOTAL > 0 ? Math.min(100, Math.round((totalCompleted / TARGET_TOTAL) * 100)) : 0;

  // Milestone check on totalCompleted change
  React.useEffect(() => {
    const MILESTONES = [10, 25, 50, 100];
    const userEmail = user?.email || null;
    for (const m of MILESTONES) {
      if (totalCompleted >= m && !isMilestoneAwarded(userEmail, m)) {
        setActiveMilestone(m);
        saveMilestoneAwarded(userEmail, m);
        break;
      }
    }
  }, [totalCompleted, user?.email]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060c18] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-cyan-500/40 border-t-cyan-400 animate-spin" />
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Loading Developer Account...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 pb-28 selection:bg-emerald-500/30">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#090d22]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 px-3 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-2 shadow-sm dark:shadow-lg">
        <Link 
          href="/" 
          className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors group min-h-[38px] px-1.5"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform text-cyan-400 shrink-0" />
          <span>Home</span>
        </Link>
        
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#09101f] border border-[#04AA6D]/40 flex items-center justify-center text-[#04AA6D] font-black text-[11px] shrink-0">
            NS
          </div>
          <span className="hidden sm:inline text-xs font-extrabold tracking-wider uppercase text-slate-200 truncate">
            Developer Account
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-cyan-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 px-3 py-2 min-h-[38px] rounded-xl transition-colors cursor-pointer"
          >
            <Search size={14} className="text-cyan-400 shrink-0" />
            <span>Search</span>
            <kbd className="hidden md:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 border border-slate-700 rounded">
              Ctrl+K
            </kbd>
          </button>

          {user ? (
            <button 
              onClick={handleSignOut} 
              className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-rose-400 transition-colors cursor-pointer min-h-[38px] px-2"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          ) : (
            <button
              onClick={handleGoogleSignIn}
              className="flex items-center gap-1.5 text-xs font-extrabold text-slate-950 bg-amber-400 hover:bg-amber-300 px-3 py-2 min-h-[38px] rounded-xl transition-all cursor-pointer shadow-md"
            >
              <LogIn size={14} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </header>

      {/* Top Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-5 sm:pt-16 px-3 sm:px-4">
          <div className="w-full max-w-xl rounded-2xl bg-[#0b1224] border border-slate-700 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2.5 px-3.5 sm:px-4 py-3 border-b border-slate-800">
              <Search size={18} className="text-cyan-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons, HTML, CSS, CLI, Git..."
                className="w-full bg-transparent text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer shrink-0"
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[65vh] overflow-y-auto divide-y divide-slate-800/70">
              {(searchIndex as Array<{ id: string; title: string; phase?: string; url?: string }>)
                .filter((item) => {
                  const q = searchQuery.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    item.title.toLowerCase().includes(q) ||
                    (item.phase || "").toLowerCase().includes(q)
                  );
                })
                .slice(0, 12)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={item.url || "/"}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-slate-800/60 active:bg-slate-800 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white leading-snug">{item.title}</div>
                      {item.phase && <div className="text-xs text-slate-400 mt-0.5 truncate">{item.phase}</div>}
                    </div>
                    <ArrowRight size={16} className="text-cyan-400 shrink-0" />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Milestone Badge Modal */}
      {activeMilestone && (
        <MilestoneBadge
          milestone={activeMilestone}
          onClose={() => setActiveMilestone(null)}
        />
      )}

      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8 space-y-6">

        {/* ── 0. MULTI-LANGUAGE INTERACTIVE PROGRESS DASHBOARD ── */}
        <section className="bg-white dark:bg-[#090d16] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-500">
                Your Progress By Language
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                Student Learning Dashboard
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {htmlPortfolioUrl && (
                <a
                  href={htmlPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-xs font-bold text-emerald-400 hover:bg-emerald-500/25"
                >
                  <span>HTML5 Portfolio</span>
                  <ExternalLink size={11} />
                </a>
              )}
              {githubUsername && (
                <a
                  href={`https://${githubUsername.toLowerCase()}.github.io/home/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-slate-950 text-xs font-black hover:bg-emerald-400"
                >
                  <span>Unified /home</span>
                  <ExternalLink size={11} />
                </a>
              )}
              {githubUsername && (
                <a
                  href={`https://${githubUsername.toLowerCase()}.github.io/libre-vba/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-xs font-bold text-sky-400 hover:bg-sky-500/25"
                >
                  <span>VBA Portfolio</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              {
                name: "HTML5 Interactive",
                done: htmlDone.length,
                total: 10,
                extra: htmlPushedCount > 0 ? `${htmlPushedCount} Pushed` : "Live Win11 IDE",
                href: "/html",
                bar: "bg-emerald-500",
              },
              {
                name: "LibreOffice VBA",
                done: vbaDone.length,
                total: 20,
                extra: vbaPushedCount > 0 ? `${vbaPushedCount} Pushed` : "StarBasic IDE",
                href: "/libre/vba",
                bar: "bg-sky-500",
              },
              {
                name: "LibreOffice Writer",
                done: Math.max(writerCount, Object.keys(githubPages?.lessons || {}).length),
                total: 10,
                extra: "GUI Macros",
                href: "/libre/writer",
                bar: "bg-amber-500",
              },
              {
                name: "50-Day Practicals",
                done: completedDays.length,
                total: 50,
                extra: "GitHub Verified",
                href: "/practical",
                bar: "bg-violet-500",
              },
              {
                name: "CSS3",
                done: cssLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length,
                total: cssLessons.length,
                extra: "Styling & Grid",
                href: "/css",
                bar: "bg-pink-500",
              },
              {
                name: "JavaScript (ES6+)",
                done: jsLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length,
                total: jsLessons.length,
                extra: "DOM & Async",
                href: "/javascript",
                bar: "bg-yellow-500",
              },
              {
                name: "React",
                done: reactLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length,
                total: reactLessons.length,
                extra: "UI Components",
                href: "/react",
                bar: "bg-cyan-500",
              },
              {
                name: "Node.js",
                done: nodeLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length,
                total: nodeLessons.length,
                extra: "Backend APIs",
                href: "/node",
                bar: "bg-lime-500",
              },
              {
                name: "Windows CLI & Git",
                done:
                  cliLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length +
                  gitLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length,
                total: cliLessons.length + gitLessons.length,
                extra: `${cppLessons.filter((l) => completedChapters[l.slug] || completedChapters[l.id]).length}/${cppLessons.length} C++`,
                href: "/cli",
                bar: "bg-orange-500",
              },
            ].map((item) => {
              const pct = item.total > 0 ? Math.min(100, Math.round((item.done / item.total) * 100)) : 0;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-white/[0.02] hover:border-emerald-500/50 p-4 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-black text-sm text-slate-900 dark:text-white group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                      {item.done}/{item.total}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full ${item.bar} transition-all duration-500`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                    <span>{item.extra} • {pct}%</span>
                    <span className="text-emerald-500 font-bold">Continue →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── 1. ENTERPRISE ACCOUNT & EXECUTIVE KPI HEADER ── */}
        <section className="bg-white dark:bg-[#090d16] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center gap-4 min-w-0">
              {user?.photo ? (
                <img
                  src={user.photo}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl border border-slate-300 dark:border-slate-700 object-cover shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold text-lg shrink-0">
                  {user?.avatar || "NS"}
                </div>
              )}

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
                    {user?.name || "Guest Developer"}
                  </h1>
                  {user ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                      <CloudCheck size={12} />
                      {lastSyncedAt
                        ? `Cloud Synced (${new Date(lastSyncedAt).toLocaleDateString()})`
                        : "Cloud Synced"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded-md">
                      <ShieldAlert size={12} />
                      Local Session
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate font-mono">
                  {user?.email || "Device storage • Sign in for cloud sync"}
                </p>
                {githubPages?.pagesUrl && (
                  <div className="flex flex-wrap items-center gap-2 pt-1.5">
                    <a
                      href={githubPages.pagesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                    >
                      <Globe size={12} />
                      <span>Public GitHub Page</span>
                      <ExternalLink size={11} />
                    </a>
                    {githubPages.repoUrl && (
                      <a
                        href={githubPages.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:underline"
                      >
                        <span>libre-writer/</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <ShareButton
                title="I'm learning web development on Nextsem!"
                text={`I've completed ${totalCompleted} lessons on Nextsem Academy.`}
                url="https://nextsem.online/curriculum"
              />
              {!user && (
                <button
                  onClick={handleGoogleSignIn}
                  disabled={syncing}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold text-xs transition-colors cursor-pointer"
                >
                  {syncing ? <RefreshCw size={14} className="animate-spin" /> : <LogIn size={14} />}
                  <span>Sync with Google</span>
                </button>
              )}
            </div>
          </div>

          {/* Executive KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-slate-100/80 dark:bg-[#0d1320] border border-slate-200 dark:border-slate-800/90 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Lessons Completed</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">{totalCompleted}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Active track milestones</div>
            </div>

            <div className="bg-slate-100/80 dark:bg-[#0d1320] border border-slate-200 dark:border-slate-800/90 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">HTML5 Mastery</div>
              <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">{htmlPercent}%</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{completedHtmlCount} of {htmlLessons.length} lessons</div>
            </div>

            <div className="bg-slate-100/80 dark:bg-[#0d1320] border border-slate-200 dark:border-slate-800/90 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Curriculum Unlock</div>
              <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1.5">
                {isHtmlCompleted ? "All Tracks Open" : "HTML5 Stage"}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {isHtmlCompleted ? "8 tracks unlocked" : "Complete HTML5 to unlock"}
              </div>
            </div>

            <div className="bg-slate-100/80 dark:bg-[#0d1320] border border-slate-200 dark:border-slate-800/90 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Credentials</div>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
                {terminalCertified || isHtmlCompleted ? (terminalCertified && isHtmlCompleted ? "2" : "1") : "0"}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Verified certificates</div>
            </div>
          </div>

          {lastLesson && (
            <div className="pt-1">
              <ResumeLessonBanner lastLesson={lastLesson} />
            </div>
          )}
        </section>

        {/* ── 2B. PER-USER PROGRESS-WISE STATUS BOARD ── */}
        <section className="bg-white dark:bg-[#090e1f] border border-slate-200 dark:border-slate-800/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 shadow-sm dark:shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3.5">
            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="leading-snug">Progress-Wise Status — {user?.name || "Guest Learner"}</span>
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {user?.email || "Device cache"} &bull; {statusCounts.completed} Completed &bull; {statusCounts.in_progress} In Progress &bull; {statusCounts.not_started} Not Started
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {(
                [
                  { key: "all", label: `All (${userTrackStatuses.length})` },
                  { key: "in_progress", label: `In Progress (${statusCounts.in_progress})` },
                  { key: "completed", label: `Completed (${statusCounts.completed})` },
                  { key: "not_started", label: `Not Started (${statusCounts.not_started})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-xs font-bold border transition cursor-pointer text-center min-h-[38px] sm:min-h-0 ${
                    statusFilter === tab.key
                      ? "bg-emerald-500/20 border-emerald-500 dark:border-emerald-400 text-emerald-800 dark:text-emerald-300"
                      : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  Current HTML5 Lesson
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                  isHtmlCompleted
                    ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/40"
                    : "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/40"
                }`}>
                  {isHtmlCompleted ? `HTML Completed (${completedHtmlCount}/${htmlLessons.length})` : `${completedHtmlCount}/${htmlLessons.length} Done`}
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{currentHtmlTitle}</div>
              <Link
                href={currentHtmlUrl}
                className="block text-xs font-mono text-emerald-700 dark:text-emerald-300 hover:underline break-all underline underline-offset-2"
              >
                https://nextsem.online{currentHtmlUrl}
              </Link>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
                {isHtmlCompleted ? "Next Unlocked Track" : "Upcoming HTML5 Lesson"}
              </div>
              {nextHtmlLesson ? (
                <>
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{nextHtmlLesson.title}</div>
                  <div className="flex flex-wrap items-center gap-3 pt-0.5">
                    <Link
                      href={`/html/${nextHtmlLesson.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline break-all"
                    >
                      <span>Start: /html/{nextHtmlLesson.slug}</span>
                      <ArrowRight size={13} className="shrink-0" />
                    </Link>
                    <Link
                      href="/html/quiz"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 rounded-md"
                    >
                      <span>HTML5 Quiz ({htmlLessons.filter((l) => completedAssignments[l.slug] || (l.id !== undefined ? completedAssignments[String(l.id)] : false)).length} tasks)</span>
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300 leading-snug">
                    All {htmlLessons.length} HTML5 lessons completed! Other tutorials are now unlocked.
                  </div>
                  <Link
                    href="/css"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300 hover:underline"
                  >
                    <span>Continue to CSS3 Styling</span>
                    <ArrowRight size={13} />
                  </Link>
                </>
              )}
            </div>
          </div>

          {!isHtmlCompleted && (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
              <Lock size={16} className="text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                Other tutorials (CSS3, JavaScript, React, Node.js, Git, CLI, C++) will appear here once you complete <strong>HTML5 ({completedHtmlCount}/{htmlLessons.length})</strong>.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredTrackStatuses.length === 0 ? (
              <div className="col-span-full py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                No tracks in this status bucket yet.
              </div>
            ) : (
              filteredTrackStatuses.map((track) => {
                const badge =
                  track.status === "completed"
                    ? { label: "Completed", cls: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/40", bar: "from-emerald-500 to-teal-400" }
                    : track.status === "in_progress"
                    ? { label: "In Progress", cls: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/40", bar: "from-cyan-500 to-blue-500" }
                    : { label: "Not Started", cls: "bg-slate-200 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700", bar: "from-slate-500 to-slate-400" };
                return (
                  <div key={track.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">{track.name}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border shrink-0 ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </div>
                      <span className="text-xs sm:text-sm font-mono font-bold text-slate-700 dark:text-slate-200 shrink-0">
                        {track.completed}/{track.total} ({track.percent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-[#101d36] h-2.5 rounded-full overflow-hidden border border-slate-300 dark:border-slate-800">
                      <div
                        className={`bg-gradient-to-r ${badge.bar} h-full rounded-full transition-all duration-500`}
                        style={{ width: `${track.percent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-end pt-0.5">
                      <Link
                        href={track.href}
                        className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-800 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-3.5 py-2 rounded-xl transition-colors w-full sm:w-auto"
                      >
                        <span>
                          {track.status === "completed" ? "Review Track" : track.status === "in_progress" ? "Continue Learning" : "Start Track"}
                        </span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ── 3. FULL STACK SKILLS MATRIX (GATED UNTIL HTML5 COMPLETED) ── */}
        {isHtmlCompleted && (
        <div className="space-y-8">
          <div className="flex items-center justify-between px-1 border-b border-slate-800/80 pb-3">
            <h2 className="text-base font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
              <Award size={18} className="text-cyan-400" />
              <span>Full Stack Skills Matrix (All Phases)</span>
            </h2>
            <span className="text-xs text-cyan-400 font-bold bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
              5 Phases Total
            </span>
          </div>

          {/* ── PHASE 1: WEB FOUNDATIONS ── */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#04AA6D] flex items-center gap-2">
                <span>Phase 1 — Web Foundations</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Steps 1.1 - 1.5</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* 🪟 Windows CLI Command Prompt Card */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Windows CLI / CMD</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      {cliPercent}% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {completedCliCount || terminalStep}/{cliLessons.length || 15}
                  </span>
                </div>

                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full transition-all duration-500 shadow-[0_0_8px_#00d2ff]"
                    style={{ width: `${cliPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {terminalCertified ? "🏆 CLI Certified" : `Completed ${terminalStep} of 10 steps`}
                  </span>
                  <Link
                    href="/cli"
                    className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Start Lesson</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 📄 HTML5 Web Foundations Card */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">HTML5 Web Dev</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      {htmlPercent}% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {completedHtmlCount}/{htmlLessons.length}
                  </span>
                </div>

                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full transition-all duration-500 shadow-[0_0_8px_#00d2ff]"
                    style={{ width: `${htmlPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {completedHtmlCount} of {htmlLessons.length} lessons done
                  </span>
                  <Link
                    href="/html"
                    className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Explore HTML</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 🎨 CSS3 & Responsive Design Card */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">CSS3 & Styling</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    0/50
                  </span>
                </div>

                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Phase 1 Step 1.3
                  </span>
                  <Link
                    href="/"
                    className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Curriculum</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 🐙 Git & GitHub Version Control Card */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Git Version Control</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      {gitPercent}% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {completedGitCount}/{gitLessons.length}
                  </span>
                </div>

                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full transition-all duration-500 shadow-[0_0_8px_#00d2ff]"
                    style={{ width: `${gitPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {completedGitCount} of {gitLessons.length} commands done
                  </span>
                  <Link
                    href="/git"
                    className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Open Git</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── PHASE 2: FRONTEND ENGINEERING ── */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#04AA6D] flex items-center gap-2">
                <span>Phase 2 — Frontend Engineering</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Steps 2.1 - 2.4</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* ⚛️ React.js */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">React.js & Hooks</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/60</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">JSX, Components & State</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Explore React</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 🧩 Next.js App Router */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Next.js App Router</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/40</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">SSR, SSG & Server Components</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Explore Next.js</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── PHASE 3: BACKEND & DATABASES ── */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#04AA6D] flex items-center gap-2">
                <span>Phase 3 — Backend & Databases</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Steps 3.1 - 3.4</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* 🟢 Node.js & Express */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Node.js & Express</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/45</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">REST API Architecture</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Explore Node</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 🍃 MongoDB & SQL */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">MongoDB & SQL</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/35</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">Schemas & Querying</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Explore Databases</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── PHASE 4: FULL STACK PROJECTS ── */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#04AA6D] flex items-center gap-2">
                <span>Phase 4 — Full Stack Production Projects</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Steps 4.1 - 4.5</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* 🛒 E-Commerce & Apps */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Production Apps</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/20</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">Full Stack SaaS & E-Commerce</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>View Projects</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* ☁️ Cloud Deployment */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Cloud Deployment</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/15</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">Vercel, Docker & CI/CD</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Explore Cloud</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── PHASE 5: CAREER & SYSTEM DESIGN ── */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#04AA6D] flex items-center gap-2">
                <span>Phase 5 — Career & System Design</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold">Steps 5.1 - 5.2</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* 🗣️ System Design */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">System Design</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/10</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">Scalability & Architecture</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>System Design</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* 💼 Interview Prep */}
              <div className="p-4 bg-[#090e1f] border border-slate-800/90 rounded-2xl space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-black text-[#04AA6D]">Interview Coding Prep</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16294a] text-[#4ea8ff] font-extrabold text-[11px] border border-[#2b518c]/60">
                      0% done
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">0/25</span>
                </div>
                <div className="w-full bg-[#101d36] h-2 rounded-full overflow-hidden border border-slate-800/80">
                  <div className="bg-gradient-to-r from-cyan-400 to-[#00f2fe] h-full rounded-full w-0" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-medium">Live Coding & Behavioral</span>
                  <Link href="/" className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    <span>Interview Prep</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
        )}



        {/* ── 5. DANGER ZONE ── */}
        {user && (
          <div className="bg-[#0c1328] border border-rose-950/60 rounded-3xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Account Danger Zone</h3>
            <p className="text-xs text-slate-400 font-medium">
              Permanently delete your account and clear all saved cloud progress. This action cannot be reversed.
            </p>
            <button
              onClick={handleDeleteAccount}
              className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Delete My Account
            </button>
          </div>
        )}

      </div>

      {/* 1-Tap Sticky Mobile Continue Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#090d16]/95 backdrop-blur-xl border-t border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
            {nextHtmlLesson ? "Next HTML5 Lesson" : "Next Track Ready"}
          </div>
          <div className="text-xs font-bold text-white truncate">
            {nextHtmlLesson ? nextHtmlLesson.title : "CSS3 Styling & Layout"}
          </div>
        </div>
        <Link
          href={nextHtmlLesson ? `/html/${nextHtmlLesson.slug}` : "/css"}
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
        >
          <span>Continue</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
