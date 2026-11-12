"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WindowsIcon from "@/components/WindowsIcon";
import { useProgress } from "@/context/ProgressContext";
import { cliLessons } from "@/data/cliLessonsData";
import { htmlLessons } from "@/data/htmlLessonsData";
import { getLastLessonLocal, LastLesson } from "@/lib/userProgressSync";
import ResumeLessonBanner from "@/components/ResumeLessonBanner";
import {
  Code2,
  Layers,
  Server,
  Database,
  Rocket,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  Briefcase,
  HelpCircle,
  TrendingUp,
  Check,
  Globe,
  ChevronDown,
  PlayCircle,
  Target,
  Terminal,
  Zap,
  BookOpen
} from "lucide-react";

interface Milestone {
  id: number;
  stepNumber: string;
  title: string;
  phase: "foundation" | "frontend" | "backend" | "deployment";
  phaseLabel: string;
  estimatedDuration: string;
  whyItMatters: string;
  topics: string[];
  skills: string[];
  ctaLabel?: string;
  ctaHref?: string;
  isSimulatorAvailable?: boolean;
  highlightTag?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 1,
    stepNumber: "01",
    title: "Developer Environment & Terminal Mastery",
    phase: "foundation",
    phaseLabel: "Phase 1: Foundations",
    estimatedDuration: "1–2 Weeks",
    highlightTag: "Start Here (Day 1)",
    whyItMatters: "Every professional full stack developer operates through the command line to run local servers, install npm libraries, manage files, and automate builds.",
    topics: [
      "🪟 Windows 11 Command Prompt (CMD) architecture & navigation (`cd`, `dir`, `mkdir`)",
      "File management, folder trees, and path manipulation (`copy`, `del`, `move`)",
      "Environment Variables (`PATH`), Node.js, and npm runtime installation",
      "Automation basics with Windows Batch scripts (`.bat`) and CLI flags"
    ],
    skills: ["Windows 11 CMD", "CLI Navigation", "PATH Variables", "NPM Ecosystem", "Batch Scripting"],
    ctaLabel: "Start Day 1 Lab »",
    ctaHref: "/webdeveloper/day-1",
    isSimulatorAvailable: true
  },
  {
    id: 2,
    stepNumber: "02",
    title: "Semantic Web Architecture & HTML5",
    phase: "foundation",
    phaseLabel: "Phase 1: Foundations",
    estimatedDuration: "2 Weeks",
    highlightTag: "Web Skeleton",
    whyItMatters: "HTML5 is the structural backbone of every website and web app. Clean semantic markup ensures fast rendering, search engine indexing, and screen reader accessibility.",
    topics: [
      "HTML5 Document Skeleton: `<!DOCTYPE html>`, `<head>`, `<body>`, and meta tags",
      "Semantic elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`",
      "Interactive forms & inputs: `<input>`, `<select>`, `<textarea>`, and validation attributes",
      "Rich media: `<img>`, `<video>`, `<audio>`, and Web Accessibility (ARIA & alt tags)"
    ],
    skills: ["HTML5 Standards", "Semantic Markup", "Form Handling", "SEO Basics", "Accessibility (a11y)"],
    ctaLabel: "Start HTML5 Lessons »",
    ctaHref: "/html",
    isSimulatorAvailable: true
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Modern Styling, Flexbox, CSS Grid & Responsive UI",
    phase: "foundation",
    phaseLabel: "Phase 1: Foundations",
    estimatedDuration: "3 Weeks",
    highlightTag: "Visuals & Mobile",
    whyItMatters: "Modern users expect responsive, mobile-optimized, fast-loading interfaces with fluid layouts, smooth transitions, and high-contrast accessibility.",
    topics: [
      "CSS Box Model: margins, paddings, borders, box-sizing, and specificity",
      "Modern Layout Engines: Flexbox (1D alignment) and CSS Grid (2D page layouts)",
      "Mobile-first responsive design using media queries and fluid clamp typography",
      "CSS Keyframe animations, hover states, transitions, and utility styling with Tailwind CSS"
    ],
    skills: ["CSS3", "Flexbox", "CSS Grid", "Responsive Design", "Tailwind CSS", "Keyframe Motion"],
    ctaLabel: "Explore CSS Mini-Projects »",
    ctaHref: "/course/projects",
    isSimulatorAvailable: true
  },
  {
    id: 4,
    stepNumber: "04",
    title: "JavaScript Core, DOM Manipulation & Modern ES6+",
    phase: "foundation",
    phaseLabel: "Phase 1: Foundations",
    estimatedDuration: "4 Weeks",
    highlightTag: "Programming Logic",
    whyItMatters: "JavaScript is the sole programming language natively executed by web browsers. It brings static HTML/CSS to life with interactive logic, API requests, and user inputs.",
    topics: [
      "JavaScript fundamentals: variables (`let`, `const`), data types, operators, and control flow",
      "Modern ES6+ Syntax: arrow functions, destructuring, template literals, spread/rest",
      "Document Object Model (DOM): selecting elements, listening to click/submit events, and dynamic rendering",
      "Asynchronous programming: Callbacks, Promises, and `async`/`await` with the `fetch()` Web API"
    ],
    skills: ["JavaScript ES6+", "DOM Manipulation", "Event Listeners", "Async/Await", "REST Fetch API", "JSON Data"],
    ctaLabel: "Start JavaScript Labs »",
    ctaHref: "/webdeveloper/day-1"
  },
  {
    id: 5,
    stepNumber: "05",
    title: "Git, GitHub Version Control & Team Workflows",
    phase: "frontend",
    phaseLabel: "Phase 2: Frontend & Team",
    estimatedDuration: "1–2 Weeks",
    highlightTag: "Developer Tooling",
    whyItMatters: "Every software company tracks source code using Git. Being able to branch, commit, push, resolve merge conflicts, and submit Pull Requests on GitHub is non-negotiable.",
    topics: [
      "Git Architecture: Working directory, staging area, local repository, and remote origin",
      "Core Commands: `git init`, `git add`, `git commit -m`, `git status`, `git log`",
      "Branching strategies: creating feature branches (`git checkout -b`), merging, and conflict resolution",
      "GitHub Collaboration: remote repos, pushing (`git push`), Pull Requests (PRs), and code reviews"
    ],
    skills: ["Git CLI", "GitHub", "Branching", "Merge Conflicts", "Pull Requests", "Open Source Workflows"],
    ctaLabel: "Launch Git Terminal »",
    ctaHref: "/git/terminal",
    isSimulatorAvailable: true
  },
  {
    id: 6,
    stepNumber: "06",
    title: "Component Architecture with React.js 19",
    phase: "frontend",
    phaseLabel: "Phase 2: Frontend & Team",
    estimatedDuration: "4 Weeks",
    highlightTag: "Frontend Standard",
    whyItMatters: "React powers millions of web apps (including Facebook, Instagram, Netflix). It lets you split UI into reusable, reactive components that re-render automatically when data changes.",
    topics: [
      "Component Architecture: JSX syntax, passing Props, and conditional rendering",
      "React State Management: `useState` for component memory and UI reactivity",
      "Side Effects & Lifecycles: `useEffect` for fetching API data and subscribing to events",
      "Custom hooks, lifting state up, Context API, and form handling in React"
    ],
    skills: ["React.js", "JSX", "useState", "useEffect", "Custom Hooks", "Context API", "Component Trees"],
    ctaLabel: "View Dev Curriculum »",
    ctaHref: "/curriculum"
  },
  {
    id: 7,
    stepNumber: "07",
    title: "Production Full Stack Framework: Next.js (App Router)",
    phase: "frontend",
    phaseLabel: "Phase 2: Frontend & Team",
    estimatedDuration: "3–4 Weeks",
    highlightTag: "Industry Production",
    whyItMatters: "Next.js is the industry standard for production React. It combines client-side interactivity with server-side rendering (SSR), search engine optimization (SEO), and backend API routes.",
    topics: [
      "Next.js App Router: file-based routing (`page.tsx`, `layout.tsx`, `loading.tsx`)",
      "React Server Components (RSC) vs Client Components (`'use client'`)",
      "Server-Side Rendering (SSR), Static Site Generation (SSG), and incremental caching",
      "Next.js Route Handlers (`route.ts`) for building lightweight backend API endpoints"
    ],
    skills: ["Next.js App Router", "Server Components", "SSR & SSG", "Dynamic Routing", "SEO Optimization"],
    ctaLabel: "Explore Full Curriculum »",
    ctaHref: "/curriculum"
  },
  {
    id: 8,
    stepNumber: "08",
    title: "Backend Server Architecture: Node.js & Express REST APIs",
    phase: "backend",
    phaseLabel: "Phase 3: Backend & Data",
    estimatedDuration: "4–5 Weeks",
    highlightTag: "Server Engineering",
    whyItMatters: "The backend handles business logic, security, payments, user authentication, and data operations that cannot run safely on the user's browser.",
    topics: [
      "Node.js runtime: Event loop, asynchronous I/O, file system (`fs`), and path utilities",
      "Express.js framework: creating servers, route controllers, and HTTP request/response lifecycles",
      "RESTful API design: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` with JSON payloads and HTTP status codes",
      "Middleware pipelines, CORS configuration, error handling, and JSON Web Tokens (JWT) authentication"
    ],
    skills: ["Node.js", "Express.js", "REST APIs", "HTTP Protocols", "JWT Authentication", "Middleware", "CORS"],
    ctaLabel: "View Backend Syllabus »",
    ctaHref: "/curriculum"
  },
  {
    id: 9,
    stepNumber: "09",
    title: "Database Systems & Data Modeling (MongoDB & PostgreSQL)",
    phase: "backend",
    phaseLabel: "Phase 3: Backend & Data",
    estimatedDuration: "3–4 Weeks",
    highlightTag: "Persistent Storage",
    whyItMatters: "Web apps are fundamentally engines for reading and writing persistent data. Knowing both SQL (relational) and NoSQL (document-based) databases makes you a complete engineer.",
    topics: [
      "NoSQL Databases: MongoDB collections, documents, BSON, and Mongoose schema modeling",
      "Relational Databases: PostgreSQL / MySQL tables, keys (Primary/Foreign), and SQL queries",
      "CRUD Operations: inserting records, querying with filters, updating fields, and soft deletion",
      "Database indexing, pagination, data validation, and Object-Relational Mappers (Prisma / Mongoose)"
    ],
    skills: ["MongoDB", "PostgreSQL", "SQL Queries", "Mongoose / Prisma", "Data Modeling", "CRUD Operations"],
    ctaLabel: "Check Database Modules »",
    ctaHref: "/curriculum"
  },
  {
    id: 10,
    stepNumber: "10",
    title: "Full Stack Capstone Projects & Cloud Deployment",
    phase: "deployment",
    phaseLabel: "Phase 4: Cloud & Portfolio",
    estimatedDuration: "4 Weeks",
    highlightTag: "Job Ready Portfolio",
    whyItMatters: "The final proof of your engineering ability is shipping real, production-ready, full stack applications live to the internet with database connections and custom domains.",
    topics: [
      "Connecting Frontend to Backend: handling environment variables (`.env`), API keys, and CORS",
      "Full MERN Stack & Next.js production builds: build optimization, bundling, and asset caching",
      "Cloud Deployment platforms: Vercel, Firebase Hosting, Render, and Railway",
      "Automated CI/CD pipelines with GitHub Actions and domain DNS configuration"
    ],
    skills: ["Full Stack Architecture", "MERN Stack", "Vercel / Firebase", "CI/CD Deployment", "Production Debugging"],
    ctaLabel: "Explore 15+ Live Projects »",
    ctaHref: "/course/projects",
    isSimulatorAvailable: true
  }
];

const PHASES = [
  { id: "all", label: "All 10 Steps", count: "Complete Track" },
  { id: "foundation", label: "1. Foundations", count: "Steps 01–04" },
  { id: "frontend", label: "2. Frontend & React", count: "Steps 05–07" },
  { id: "backend", label: "3. Backend & DB", count: "Steps 08–09" },
  { id: "deployment", label: "4. Cloud & Portfolio", count: "Step 10" },
] as const;

export default function FullStackRoadmapClient() {
  const { completedChapters } = useProgress();
  const [activeTab, setActiveTab] = useState<"all" | "foundation" | "frontend" | "backend" | "deployment">("all");
  const [expandedMilestones, setExpandedMilestones] = useState<Record<number, boolean>>({ 1: true, 2: true });
  const [lastLesson, setLastLesson] = useState<LastLesson | null>(null);
  const [mounted, setMounted] = useState(false);

  const completedCliCount = cliLessons.filter(l => completedChapters[l.slug] || completedChapters[l.id]).length;
  const completedHtmlCount = htmlLessons.filter(l => completedChapters[l.slug] || completedChapters[l.id]).length;

  useEffect(() => {
    setMounted(true);
    const saved = getLastLessonLocal();
    if (saved) setLastLesson(saved);
  }, []);

  const toggleExpand = (id: number) => {
    setExpandedMilestones(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const allExpanded: Record<number, boolean> = {};
    MILESTONES.forEach(m => { allExpanded[m.id] = true; });
    setExpandedMilestones(allExpanded);
  };

  const collapseAll = () => {
    setExpandedMilestones({});
  };

  const filteredMilestones = activeTab === "all" 
    ? MILESTONES 
    : MILESTONES.filter(m => m.phase === activeTab);

  return (
    <div className="min-h-screen bg-[#111216] text-white flex flex-col font-sans selection:bg-[#04AA6D]/30">
      
      {/* ── STANDARD HEADER ── */}
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 space-y-10">
        
        {/* ── HERO BANNER: STREAMLINED & ACTION-ORIENTED ── */}
        <section className="text-center space-y-4 max-w-3xl mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#04AA6D]/15 border border-[#04AA6D]/30 text-[#04AA6D] text-[11px] font-black uppercase tracking-widest">
            <Sparkles size={13} className="text-[#04AA6D]" />
            <span>Interactive Full Stack Roadmap 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Full Stack Web Developer Roadmap
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Follow this clear step-by-step pathway from absolute beginner to job-ready software engineer. Click any milestone to view syllabus topics, direct labs, and skills.
          </p>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="p-3 bg-[#181a20] border border-slate-800 rounded-xl text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sequence</span>
              <span className="text-lg font-black text-white">10 Milestones</span>
              <span className="text-[10px] text-[#04AA6D] block font-semibold">Zero to Cloud Deploy</span>
            </div>
            <div className="p-3 bg-[#181a20] border border-slate-800 rounded-xl text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Timeline</span>
              <span className="text-lg font-black text-white">6–9 Months</span>
              <span className="text-[10px] text-[#04AA6D] block font-semibold">1–2 Hours Daily</span>
            </div>
            <div className="p-3 bg-[#181a20] border border-slate-800 rounded-xl text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Access</span>
              <span className="text-lg font-black text-white">100% Free</span>
              <span className="text-[10px] text-[#04AA6D] block font-semibold">Open Source & Verified</span>
            </div>
            <div className="p-3 bg-[#181a20] border border-slate-800 rounded-xl text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Format</span>
              <span className="text-lg font-black text-white">Hands-on Labs</span>
              <span className="text-[10px] text-[#04AA6D] block font-semibold">Browser Simulators</span>
            </div>
          </div>
        </section>

        {/* ── RECOMMENDED NEXT ACTION (NO CONFUSION) ── */}
        <section className="bg-gradient-to-r from-[#181a20] via-[#1c221e] to-[#181a20] border-2 border-[#04AA6D]/40 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#04AA6D] text-black text-[10px] font-black uppercase tracking-wider">
                Recommended Start Point
              </span>
              <span className="text-xs text-slate-300 font-semibold flex items-center gap-1">
                <Target size={13} className="text-[#04AA6D]" /> Day 1 Full Stack Coding Lab
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Confused where to begin? Start with Day 1: Developer Setup & Git
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Zero login required. Launch the interactive browser terminal, verify your environment, and write your first real code with instant feedback.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <Link
              href="/webdeveloper/day-1"
              className="w-full md:w-auto px-5 py-3 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap size={15} />
              <span>Launch Day 1 Lab »</span>
            </Link>
          </div>
        </section>

        {/* ── RETURNING USER LIVE PROGRESS DASHBOARD ── */}
        {mounted && (completedCliCount > 0 || completedHtmlCount > 0 || lastLesson) && (
          <section className="bg-[#181a20] border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black text-[#04AA6D] uppercase tracking-widest flex items-center gap-1.5">
                  <TrendingUp size={13} />
                  <span>Your Live Progress</span>
                </span>
                <h3 className="text-base font-extrabold text-white">
                  Resume Your Active Curriculum
                </h3>
              </div>
              <div className="text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                Completed: <strong className="text-[#04AA6D]">{completedCliCount + completedHtmlCount}</strong> Lessons
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/cli"
                className="p-3.5 bg-slate-900/60 border border-slate-800 hover:border-[#04AA6D]/50 rounded-xl flex items-center justify-between transition-colors group"
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <WindowsIcon className="w-3.5 h-3.5" />
                    <span>🪟 Windows 11 CMD</span>
                  </div>
                  <div className="text-xs font-extrabold text-white group-hover:text-[#04AA6D] transition-colors">
                    {completedCliCount} / {cliLessons.length} Finished
                  </div>
                </div>
                <span className="text-xs font-bold text-[#04AA6D]">Continue CLI »</span>
              </Link>

              <Link
                href="/html"
                className="p-3.5 bg-slate-900/60 border border-slate-800 hover:border-[#04AA6D]/50 rounded-xl flex items-center justify-between transition-colors group"
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Code2 size={13} />
                    <span>HTML5 Web Architecture</span>
                  </div>
                  <div className="text-xs font-extrabold text-white group-hover:text-[#04AA6D] transition-colors">
                    {completedHtmlCount} / {htmlLessons.length} Finished
                  </div>
                </div>
                <span className="text-xs font-bold text-[#04AA6D]">Continue HTML »</span>
              </Link>
            </div>

            {lastLesson && (
              <div className="pt-1">
                <ResumeLessonBanner lastLesson={lastLesson} />
              </div>
            )}
          </section>
        )}

        {/* ── ROADMAP PATHWAY CONTROLS ── */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-black text-[#04AA6D] uppercase tracking-widest block">
                Sequential Learning Path
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Step-by-Step Developer Pathway
              </h2>
            </div>

            {/* Expand / Collapse buttons */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                onClick={expandAll}
                className="px-2.5 py-1 text-[11px] font-bold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-lg border border-slate-700/80 transition-colors cursor-pointer"
              >
                Expand All
              </button>
              <button
                onClick={collapseAll}
                className="px-2.5 py-1 text-[11px] font-bold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-lg border border-slate-700/80 transition-colors cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Phase Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {PHASES.map(p => (
              <button
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === p.id
                    ? "bg-[#04AA6D] text-black font-extrabold shadow-md"
                    : "bg-[#181a20] text-slate-300 hover:text-white border border-slate-800"
                }`}
              >
                <span>{p.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === p.id ? "bg-black/20 text-black font-bold" : "bg-slate-800 text-slate-400"
                }`}>
                  {p.count}
                </span>
              </button>
            ))}
          </div>

          {/* ── VERTICAL TIMELINE / STEPPER CARDS ── */}
          <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[#04AA6D] before:via-[#04AA6D]/40 before:to-slate-800">
            {filteredMilestones.map((milestone) => {
              const isExpanded = !!expandedMilestones[milestone.id];

              return (
                <div
                  key={milestone.id}
                  className="relative group"
                >
                  {/* Timeline Glowing Node */}
                  <div className="absolute -left-6 sm:-left-8 top-5 w-6 h-6 rounded-full bg-[#181a20] border-2 border-[#04AA6D] flex items-center justify-center shadow-[0_0_8px_rgba(4,170,109,0.4)] z-10">
                    <div className="w-2 h-2 rounded-full bg-[#04AA6D]" />
                  </div>

                  {/* Card Container */}
                  <div className="bg-[#181a20] border border-slate-800 hover:border-[#04AA6D]/50 rounded-2xl transition-all shadow-lg overflow-hidden">
                    
                    {/* Collapsible Header Row */}
                    <div
                      onClick={() => toggleExpand(milestone.id)}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-850/40 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#04AA6D]/15 border border-[#04AA6D]/30 text-[#04AA6D] flex items-center justify-center font-mono font-black text-sm shrink-0">
                          {milestone.stepNumber}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#04AA6D] bg-[#04AA6D]/10 px-2 py-0.5 rounded border border-[#04AA6D]/20">
                              {milestone.phaseLabel}
                            </span>
                            {milestone.highlightTag && (
                              <span className="text-[10px] font-extrabold text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded">
                                {milestone.highlightTag}
                              </span>
                            )}
                            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                              <Clock size={12} />
                              <span>{milestone.estimatedDuration}</span>
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#04AA6D] transition-colors">
                            Step {milestone.id}: {milestone.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        {milestone.ctaHref && (
                          <Link
                            href={milestone.ctaHref}
                            onClick={(e) => e.stopPropagation()}
                            className="px-3.5 py-1.5 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>{milestone.ctaLabel || "Start »"}</span>
                          </Link>
                        )}

                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                          <ChevronDown
                            size={16}
                            className={`transform transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Expandable Accordion Body */}
                    {isExpanded && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-1 space-y-4 border-t border-slate-800/80 bg-slate-900/30">
                        {/* Why It Matters */}
                        <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
                          <p className="text-xs text-slate-300 leading-relaxed">
                            <strong className="text-white font-bold">Why it matters:</strong> {milestone.whyItMatters}
                          </p>
                        </div>

                        {/* Topics */}
                        <div className="space-y-2">
                          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                            Key Modules to Master:
                          </span>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-200">
                            {milestone.topics.map((topic, idx) => (
                              <li key={idx} className="flex items-start gap-2 bg-[#181a20] p-2.5 rounded-lg border border-slate-800">
                                <CheckCircle2 size={14} className="text-[#04AA6D] shrink-0 mt-0.5" />
                                <span className="leading-snug">{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Skills badges */}
                        <div className="flex items-center gap-1.5 flex-wrap pt-1">
                          <span className="text-[10px] font-bold text-slate-400 mr-1 uppercase tracking-wider">Skills:</span>
                          {milestone.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[10px] font-mono font-bold text-slate-300 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── THE 3 CORE PILLARS OF FULL STACK ARCHITECTURE ── */}
        <section className="bg-[#181a20] border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#04AA6D] bg-[#04AA6D]/15 border border-[#04AA6D]/30 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
              <Layers size={12} />
              <span>Full Stack Mental Model</span>
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white mt-2">
              What Does a Full Stack Web Developer Actually Build?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Globe size={18} />
              </div>
              <h3 className="text-sm font-extrabold text-white">1. The Client (Frontend)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Everything the user sees and interacts with in the browser. Built using HTML5, CSS3/Tailwind, and React/Next.js.
              </p>
            </div>

            <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#04AA6D]">
                <Server size={18} />
              </div>
              <h3 className="text-sm font-extrabold text-white">2. The Server (Backend API)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Processes business logic, secure authentication, and API endpoints using Node.js, Express, and REST architecture.
              </p>
            </div>

            <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Database size={18} />
              </div>
              <h3 className="text-sm font-extrabold text-white">3. Database & Cloud</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Persistent storage for user profiles and records via MongoDB & PostgreSQL, deployed live to cloud hosting.
              </p>
            </div>
          </div>
        </section>

        {/* ── JUNIOR VS MID-LEVEL CAREER MATRIX ── */}
        <section className="bg-[#181a20] border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#04AA6D] bg-[#04AA6D]/15 border border-[#04AA6D]/30 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
              <Briefcase size={12} />
              <span>Career Benchmarks</span>
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white mt-2">
              Job-Ready Full Stack Developer Skill Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-extrabold text-white">Junior Full Stack Developer</h3>
                <span className="text-[11px] font-mono font-bold text-[#04AA6D] bg-[#04AA6D]/10 px-2 py-0.5 rounded">
                  Steps 01–07
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Navigate 🪟 Windows 11 CMD terminal & install npm packages</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Build semantic, mobile-responsive HTML5 & Tailwind layouts</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Write asynchronous JavaScript with `async`/`await` & `fetch`</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Create modular React components with `useState` & `useEffect`</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Manage code, branches, and PRs via Git & GitHub</span></li>
              </ul>
            </div>

            <div className="p-5 bg-slate-900/60 border border-[#04AA6D]/40 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-extrabold text-white">Full Stack Software Engineer</h3>
                <span className="text-[11px] font-mono font-bold text-black bg-[#04AA6D] px-2 py-0.5 rounded">
                  Steps 01–10
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Build production Next.js apps with Server Components & SSR</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Design secure Node.js Express REST APIs with JWT authentication</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Model relational SQL and NoSQL databases with schema validation</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Deploy end-to-end full stack web applications to live cloud hosting</span></li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#04AA6D]" /><span>Optimize web performance, Core Web Vitals, and SEO tags</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS ── */}
        <section className="bg-[#181a20] border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#04AA6D] bg-[#04AA6D]/15 border border-[#04AA6D]/30 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
              <HelpCircle size={12} />
              <span>Beginner Clarifications</span>
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-white">
                1. Why learn Windows CMD before HTML or React?
              </h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Development requires terminal commands to run local servers, install libraries (`npm i`), and commit code (`git commit`). Starting with terminal creates true technical confidence.
              </p>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-white">
                2. Do I need C or C++ first?
              </h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                No. Web software engineers directly learn JavaScript, HTML5, and modern web frameworks without needing low-level C first.
              </p>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-white">
                3. How much time should I spend daily?
              </h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                60 to 90 minutes of focused hands-on coding daily is optimal to become job-ready in 6 to 9 months.
              </p>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-white">
                4. Are all lessons and labs free?
              </h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Yes, 100% of our lessons, simulators, and practical labs on Nextsem Academy are completely free.
              </p>
            </div>
          </div>
        </section>

        {/* ── BOTTOM CALL TO ACTION ── */}
        <section className="bg-gradient-to-br from-[#181a20] to-[#12141a] border border-[#04AA6D]/40 rounded-2xl p-6 sm:p-10 text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-[#04AA6D]/20 border border-[#04AA6D] flex items-center justify-center text-[#04AA6D] mx-auto shadow-md">
            <Rocket size={24} />
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ready to Begin Your Full Stack Journey?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Take the first step right now. Start Day 1 Practical Lab or test terminal commands in our interactive simulator.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/webdeveloper/day-1"
              className="px-5 py-3 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Zap size={15} />
              <span>Start Day 1 Lab »</span>
            </Link>

            <Link
              href="/cli"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-extrabold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <WindowsIcon className="w-4 h-4 text-[#04AA6D]" />
              <span>Windows CMD Simulator »</span>
            </Link>
          </div>
        </section>

      </main>

      {/* ── STANDARD FOOTER ── */}
      <Footer />

    </div>
  );
}
