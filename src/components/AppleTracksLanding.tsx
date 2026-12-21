"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Braces,
  Code2,
  Cpu,
  FileCode2,
  GitBranch,
  Globe,
  Heart,
  Layers,
  Palette,
  Send,
  Server,
  Terminal,
  Zap,
} from "lucide-react";

type AnimKind = "slideLeft" | "slideRight" | "zoomPop" | "tiltRise" | "floatUp" | "flipSoft";
type ShapeKind = "split" | "squircle" | "pill" | "orbital" | "glass";

type TrackCard = {
  id: string;
  stage: number;
  badge: string;
  title: string;
  tagline: string;
  href: string;
  accent: string;
  glow: string;
  bgTint: string;
  anim: AnimKind;
  shape: ShapeKind;
  icon: React.ReactNode;
  features: string[];
  previewCode: string;
};

const STAGES = [
  {
    id: 1,
    pill: "STEP 1 • COMPUTER & OFFICE AUTOMATION",
    title: "Foundations & LibreOffice",
    subtitle: "Start with Windows 11 terminal basics, then automate documents with macros & VBA.",
    pageBg: "#041816", // Midnight Emerald-Teal
  },
  {
    id: 2,
    pill: "STEP 2 • FULL-STACK WEB DEVELOPMENT",
    title: "HTML5 → CSS3 → JS → React → Node.js",
    subtitle: "Learn web development in the exact industry order, from structure to backend APIs.",
    pageBg: "#070b1e", // Deep Indigo-Sapphire
  },
  {
    id: 3,
    pill: "STEP 3 • VERSION CONTROL & DEPLOYMENT",
    title: "Git & GitHub",
    subtitle: "Save every project, collaborate cleanly, and publish live on GitHub Pages.",
    pageBg: "#170d07", // Warm Smoked Espresso-Amber
  },
  {
    id: 4,
    pill: "STEP 4 • CORE PROGRAMMING & DEGREE LABS",
    title: "C → C++ → C# & .NET",
    subtitle: "Master memory, object-oriented programming, and enterprise .NET systems.",
    pageBg: "#12081c", // Royal Plum-Violet
  },
];

const TRACKS: TrackCard[] = [
  {
    id: "cli",
    stage: 1,
    badge: "1. WINDOWS 11 TERMINAL",
    title: "Windows CLI",
    tagline: "Master 100+ CMD commands like a pro developer.",
    href: "/cli",
    accent: "text-emerald-300 border-emerald-400/35 bg-emerald-400/10",
    glow: "rgba(52,211,153,0.28)",
    bgTint: "#041816",
    anim: "slideLeft",
    shape: "split",
    icon: <Terminal className="w-8 h-8 text-emerald-300" />,
    features: ["100+ CMD Lessons", "1-to-1 Win11 Output", "Interactive Quiz"],
    previewCode: "C:\\NextSem> dir /w\nC:\\NextSem> mkdir app",
  },
  {
    id: "writer",
    stage: 1,
    badge: "2. GUI MACROS • SCREENSHOTS",
    title: "LibreOffice Writer",
    tagline: "Record, replay & bind keyboard macro shortcuts.",
    href: "/libre/writer",
    accent: "text-amber-400 border-amber-500/35 bg-amber-500/10",
    glow: "rgba(251,191,36,0.26)",
    bgTint: "#0d1a14",
    anim: "zoomPop",
    shape: "orbital",
    icon: <FileCode2 className="w-8 h-8 text-amber-400" />,
    features: ["Stepwise Screenshots", "Ctrl+Shift+H Shortcuts", "Cloud Progress Sync"],
    previewCode: "Tools → Macros → Record\n1 Click = 4 Steps",
  },
  {
    id: "vba",
    stage: 1,
    badge: "3. STARBASIC • WIN11 IDE",
    title: "LibreOffice VBA",
    tagline: "Automate Writer with StarBasic macros & loops.",
    href: "/libre/vba",
    accent: "text-sky-400 border-sky-500/35 bg-sky-500/10",
    glow: "rgba(56,189,248,0.28)",
    bgTint: "#051924",
    anim: "slideRight",
    shape: "squircle",
    icon: <Zap className="w-8 h-8 text-sky-400" />,
    features: ["Zero-Code to Loops", "Editable Win11 Basic IDE", "Auto Portfolio Index"],
    previewCode: 'For i = 1 To 5\n  MsgBox "Step " & i\nNext i',
  },
  {
    id: "html",
    stage: 2,
    badge: "1. STRUCTURE • WIN11 IDE",
    title: "HTML5",
    tagline: "Build real web pages & publish live in 1 click.",
    href: "/html",
    accent: "text-emerald-400 border-emerald-500/35 bg-emerald-500/10",
    glow: "rgba(16,185,129,0.28)",
    bgTint: "#061522",
    anim: "tiltRise",
    shape: "split",
    icon: <Globe className="w-8 h-8 text-emerald-400" />,
    features: ["10 Visual-First Lessons", "Live Chrome Preview IDE", "1-Click GitHub Pages"],
    previewCode: "<h1>Hello, NextSem!</h1>\n<p>Live on github.io</p>",
  },
  {
    id: "css",
    stage: 2,
    badge: "2. STYLING & LAYOUT",
    title: "CSS3",
    tagline: "Craft modern Flexbox, Grid & responsive designs.",
    href: "/css",
    accent: "text-pink-400 border-pink-500/35 bg-pink-500/10",
    glow: "rgba(244,114,182,0.26)",
    bgTint: "#160a1e",
    anim: "slideLeft",
    shape: "pill",
    icon: <Palette className="w-8 h-8 text-pink-400" />,
    features: ["28+ Hands-On Lessons", "Flexbox & CSS Grid", "Windows 11 Previews"],
    previewCode: ".card {\n  display: grid;\n  gap: 1rem;\n}",
  },
  {
    id: "js",
    stage: 2,
    badge: "3. ES6+ • LOGIC & DOM",
    title: "JavaScript",
    tagline: "Bring websites to life with events, fetch & async.",
    href: "/javascript",
    accent: "text-yellow-400 border-yellow-500/35 bg-yellow-500/10",
    glow: "rgba(250,204,21,0.24)",
    bgTint: "#141206",
    anim: "flipSoft",
    shape: "squircle",
    icon: <Braces className="w-8 h-8 text-yellow-400" />,
    features: ["V8 Console Mastery", "DOM & Async/Await", "Real App Logic"],
    previewCode: "const run = async () => {\n  console.log('Ready!');\n};",
  },
  {
    id: "react",
    stage: 2,
    badge: "4. UI COMPONENTS",
    title: "React",
    tagline: "Build fast component-driven web applications.",
    href: "/react",
    accent: "text-cyan-400 border-cyan-500/35 bg-cyan-500/10",
    glow: "rgba(34,211,238,0.26)",
    bgTint: "#061826",
    anim: "zoomPop",
    shape: "orbital",
    icon: <Layers className="w-8 h-8 text-cyan-400" />,
    features: ["JSX & Virtual DOM", "Hooks & State Flow", "Production Patterns"],
    previewCode: "export default function App() {\n  return <h1>React</h1>;\n}",
  },
  {
    id: "node",
    stage: 2,
    badge: "5. BACKEND & APIS",
    title: "Node.js",
    tagline: "Create REST servers, file tools & backend services.",
    href: "/node",
    accent: "text-lime-400 border-lime-500/35 bg-lime-500/10",
    glow: "rgba(163,230,53,0.24)",
    bgTint: "#0b1a09",
    anim: "slideRight",
    shape: "glass",
    icon: <Server className="w-8 h-8 text-lime-400" />,
    features: ["Event Loop & NPM", "HTTP & File System", "Express & APIs"],
    previewCode: "http.createServer((req, res) => {\n  res.end('OK');\n});",
  },
  {
    id: "git",
    stage: 3,
    badge: "VERSION CONTROL & PAGES",
    title: "Git & GitHub",
    tagline: "Commit, branch, merge & ship code to the world.",
    href: "/git",
    accent: "text-orange-400 border-orange-500/35 bg-orange-500/10",
    glow: "rgba(251,146,60,0.28)",
    bgTint: "#1a0d06",
    anim: "tiltRise",
    shape: "split",
    icon: <GitBranch className="w-8 h-8 text-orange-400" />,
    features: ["Windows 11 Git Setup", "Branch & PR Flows", "GitHub Pages Hosting"],
    previewCode: "git add .\ngit commit -m \"Ship\"\ngit push origin main",
  },
  {
    id: "c",
    stage: 4,
    badge: "1. SYSTEMS FOUNDATION",
    title: "C Programming",
    tagline: "Understand memory, pointers & fast native code.",
    href: "/c",
    accent: "text-indigo-400 border-indigo-500/35 bg-indigo-500/10",
    glow: "rgba(129,140,248,0.26)",
    bgTint: "#090b21",
    anim: "slideLeft",
    shape: "squircle",
    icon: <Cpu className="w-8 h-8 text-indigo-400" />,
    features: ["Pointers & Arrays", "Functions & Structs", "Exam & Lab Ready"],
    previewCode: "#include <stdio.h>\nint main() { return 0; }",
  },
  {
    id: "cpp",
    stage: 4,
    badge: "2. OBJECT-ORIENTED",
    title: "C++",
    tagline: "Master OOP, STL & competitive programming speed.",
    href: "/cpp",
    accent: "text-violet-400 border-violet-500/35 bg-violet-500/10",
    glow: "rgba(167,139,250,0.26)",
    bgTint: "#120821",
    anim: "floatUp",
    shape: "orbital",
    icon: <Code2 className="w-8 h-8 text-violet-400" />,
    features: ["Classes & Objects", "Windows 11 Setup", "DSA Foundations"],
    previewCode: 'std::cout << "NextSem";',
  },
  {
    id: "dotnet",
    stage: 4,
    badge: "3. ENTERPRISE C#",
    title: "C# & .NET",
    tagline: "Build modern strongly-typed .NET applications.",
    href: "/dotnet",
    accent: "text-fuchsia-400 border-fuchsia-500/35 bg-fuchsia-500/10",
    glow: "rgba(232,121,249,0.26)",
    bgTint: "#1a071c",
    anim: "slideRight",
    shape: "pill",
    icon: <Layers className="w-8 h-8 text-fuchsia-400" />,
    features: [".NET SDK CLI", "Records & Types", "Real Practical Labs"],
    previewCode: 'Console.WriteLine("Hello .NET");',
  },
];

/**
 * Bidirectional scroll-driven reveal:
 * Animates forward when scrolling into view AND reverses smoothly when scrolling back up!
 */
function useBidirectionalScroll(
  onEnterColor?: (color: string) => void,
  color?: string
) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible && color && onEnterColor) {
          onEnterColor(color);
        }
      },
      { threshold: 0.2, rootMargin: "-6% 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [color, onEnterColor]);

  return { ref, inView };
}

function getAnimTransform(anim: AnimKind, inView: boolean): string {
  if (inView) {
    return "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0 blur-0";
  }
  switch (anim) {
    case "slideLeft":
      return "opacity-0 -translate-x-14 translate-y-4 scale-95";
    case "slideRight":
      return "opacity-0 translate-x-14 translate-y-4 scale-95";
    case "zoomPop":
      return "opacity-0 scale-90 translate-y-6 blur-[2px]";
    case "tiltRise":
      return "opacity-0 translate-y-12 -rotate-2 scale-95";
    case "flipSoft":
      return "opacity-0 translate-y-10 rotate-2 scale-95";
    case "floatUp":
    default:
      return "opacity-0 translate-y-12 scale-[0.97]";
  }
}

function AppleTrackBlock({
  track,
  onActivateBg,
}: {
  track: TrackCard;
  onActivateBg: (c: string) => void;
}) {
  const { ref, inView } = useBidirectionalScroll(onActivateBg, track.bgTint);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const animClass = getAnimTransform(track.anim, inView);

  // Shape 1: Full-Width Open Split Showcase (No outer rectangle box!)
  if (track.shape === "split") {
    return (
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className={`md:col-span-2 xl:col-span-3 relative py-8 px-4 sm:px-10 rounded-[44px] border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-700 ease-out will-change-transform ${animClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.08), transparent 65%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[110px] opacity-55"
          style={{ background: track.glow }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white/[0.07] border border-white/15 flex items-center justify-center">
                {track.icon}
              </div>
              <span className={`px-3.5 py-1 rounded-full border text-[11px] font-black uppercase tracking-wider ${track.accent}`}>
                {track.badge}
              </span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {track.title}
            </h3>
            <p className="text-base sm:text-xl text-slate-300 font-medium max-w-xl">
              {track.tagline}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {track.features.map((f) => (
                <span key={f} className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-bold text-slate-200">
                  • {f}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href={track.href}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-sm shadow-xl transition-all hover:scale-[1.03]"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#090d14]/90 p-5 shadow-2xl transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-1.5 mb-3">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <pre className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-pre-wrap leading-relaxed">
                {track.previewCode}
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Shape 2: Circular Orbital Showcase (Floating round centerpiece, no box!)
  if (track.shape === "orbital") {
    return (
      <div
        ref={ref}
        className={`relative flex flex-col items-center text-center py-8 px-5 transition-all duration-700 ease-out will-change-transform ${animClass}`}
      >
        <div className="relative mb-5 group">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition-opacity"
            style={{ background: track.glow }}
          />
          <div className="relative w-28 h-28 rounded-full border-2 border-white/20 bg-white/[0.05] backdrop-blur-xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
            {track.icon}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider mb-3 ${track.accent}`}>
          {track.badge}
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-white">{track.title}</h3>
        <p className="mt-2 text-sm text-slate-300 max-w-xs">{track.tagline}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {track.features.map((f) => (
            <span key={f} className="text-[11px] font-semibold text-slate-300 px-2.5 py-1 rounded-full bg-white/[0.05]">
              {f}
            </span>
          ))}
        </div>
        <Link
          href={track.href}
          className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-xs sm:text-sm shadow-lg transition-all"
        >
          <span>Start Learning</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  // Shape 3: Pill-Shaped Horizontal Ribbon
  if (track.shape === "pill") {
    return (
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className={`md:col-span-2 relative rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl px-7 py-6 flex flex-col sm:flex-row items-center justify-between gap-5 overflow-hidden transition-all duration-700 ease-out will-change-transform hover:border-white/30 ${animClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.08), transparent 60%)`,
          }}
        />
        <div className="relative z-10 flex items-center gap-4 text-center sm:text-left">
          <div className="w-14 h-14 rounded-full bg-white/[0.07] border border-white/15 flex items-center justify-center shrink-0">
            {track.icon}
          </div>
          <div>
            <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase mb-1 ${track.accent}`}>
              {track.badge}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">{track.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300">{track.tagline}</p>
          </div>
        </div>
        <Link
          href={track.href}
          className="relative z-10 shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-xs sm:text-sm shadow-lg transition-all"
        >
          <span>Start Learning</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  // Shape 4 & 5: Soft Squircle / Glass Showcase
  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`group relative rounded-[40px] border border-white/15 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-700 ease-out will-change-transform hover:border-emerald-400/50 hover:-translate-y-1.5 ${animClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.09), transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-40 blur-3xl group-hover:opacity-85 transition-opacity"
        style={{ background: track.glow }}
      />
      <div className="relative z-10">
        {/* Instagram-style Mini Post Header */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[1.5px] flex items-center justify-center">
              <span className="w-full h-full rounded-full bg-black flex items-center justify-center text-[9px] font-black text-emerald-400">
                NS
              </span>
            </span>
            <span className="text-xs font-bold text-white">nextsem.academy</span>
            <BadgeCheck className="w-3.5 h-3.5 text-[#0095f6] fill-[#0095f6]/20" />
          </div>
          <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase ${track.accent}`}>
            {track.badge}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-[18px] bg-white/[0.06] border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
            {track.icon}
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{track.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300">{track.tagline}</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#0b0f17] p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
          <pre className="whitespace-pre-wrap">{track.previewCode}</pre>
        </div>
        <ul className="mt-4 space-y-1">
          {track.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative z-10 mt-5 pt-3 border-t border-white/10 space-y-3">
        {/* Instagram Action Row: Like / Share / Save */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              aria-label="Like track"
              className="cursor-pointer transition-transform active:scale-125"
            >
              <Heart className={`w-5 h-5 ${liked ? "text-rose-500 fill-rose-500" : "text-slate-300 hover:text-white"}`} />
            </button>
            <Link href={track.href} aria-label="Open track" className="text-slate-300 hover:text-white">
              <Send className="w-4 h-4" />
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setSaved((v) => !v)}
            aria-label="Save track"
            className="cursor-pointer transition-transform active:scale-125"
          >
            <Bookmark className={`w-5 h-5 ${saved ? "text-white fill-white" : "text-slate-300 hover:text-white"}`} />
          </button>
        </div>

        <Link
          href={track.href}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-black text-sm shadow-lg transition-all"
        >
          <span>Start Learning</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default function AppleTracksLanding({
  userName,
  completedDaysCount,
}: {
  userName?: string | null;
  completedDaysCount: number;
}) {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeBg, setActiveBg] = useState("#030712");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      if (y < 140) setActiveBg("#030712");
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (y / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative w-full py-6 sm:py-10 px-2 sm:px-6 rounded-[36px] transition-colors duration-700 ease-out"
      style={{ backgroundColor: activeBg }}
    >
      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-400 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Apple-style Hero Header */}
      <div className="relative text-center max-w-3xl mx-auto mb-14 pt-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 text-xs font-black tracking-widest uppercase text-emerald-300">
          NEXTSEM ACADEMY • {userName ? `WELCOME, ${userName.toUpperCase()}` : "INTERACTIVE TRACKS"}
        </span>

        <h1 className="mt-5 text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
          Pick a Skill. Start Building.
        </h1>

        <p className="mt-4 text-base sm:text-xl text-slate-300 font-medium">
          Step-by-step interactive lessons, Windows 11 previews, and{" "}
          <span className="text-emerald-400 font-bold">1-click GitHub Pages</span>.
          {completedDaysCount > 0 ? ` (${completedDaysCount} Labs Done)` : ""}
        </p>
      </div>

      {/* Learning-Process Grouped Showcase with Diverse Shapes & Bidirectional Animations */}
      <div className="space-y-20">
        {STAGES.map((stage) => {
          const stageTracks = TRACKS.filter((t) => t.stage === stage.id);
          return (
            <div key={stage.id} className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="inline-block text-[11px] font-black tracking-widest uppercase text-emerald-400 mb-1">
                    {stage.pill}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">{stage.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 items-center">
                {stageTracks.map((track) => (
                  <AppleTrackBlock
                    key={track.id}
                    track={track}
                    onActivateBg={setActiveBg}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
