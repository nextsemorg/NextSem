"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Terminal, Code2, Globe, Cpu, Database, Cloud, CheckCircle2, 
  ArrowRight, Sparkles, BookOpen, Layers, ShieldCheck, Flame, 
  FileCode2, Laptop, Award, GitBranch, ExternalLink
} from "lucide-react";

interface PhaseItem {
  id: number;
  title: string;
  badge: string;
  badgeColor: string;
  goal: string;
  days: string;
  skills: string[];
  labs: string[];
  capstone: string;
  appRequirement: string;
}

const MASTER_CURRICULUM: PhaseItem[] = [
  {
    id: 1,
    title: "Phase 1: Windows 11 Developer Environment & Git CLI",
    badge: "Foundation ⚡",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    goal: "Setup modern developer machine, master CLI, package managers, and automated git workflows.",
    days: "Days 1 – 6",
    skills: ["Windows Terminal / PowerShell 7", "Node.js (LTS), npm, npx, pnpm", "Git basics (init, branch, commit, push)", "GitHub SSH keys & remote repository setup", "VS Code extensions (ESLint, Prettier, Live Server)"],
    labs: ["Lab 1: Terminal navigation & filesystem scripting", "Lab 2: Automated GitHub commit verification script", "Lab 3: .gitignore & environment variables configuration"],
    capstone: "Terminal Developer Portfolio & Git Automation Script",
    appRequirement: "Our NextSem app must provide interactive CLI simulations, copy-to-clipboard PowerShell snippets, and automated GitHub commit check tools."
  },
  {
    id: 2,
    title: "Phase 2: HTML5 Semantic Web, Accessible Forms & SEO",
    badge: "Structure 🧱",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/30",
    goal: "Write 100% standards-compliant semantic HTML5 with zero accessibility and SEO errors.",
    days: "Days 7 – 13",
    skills: ["Semantic tags (<header>, <main>, <nav>, <article>, <aside>, <footer>)", "Modern accessible form controls & validation", "OpenGraph meta tags & JSON-LD schema", "DOM tree structure & browser parsing engine"],
    labs: ["Lab 4: Multi-page semantic accessible application", "Lab 5: Interactive job application form with regex validation", "Lab 6: Full SEO & OpenGraph audit with Lighthouse score 100"],
    capstone: "Production-ready accessible corporate website layout",
    appRequirement: "App must include live DOM inspection preview, Spot-The-Bug HTML tests, and real-time form validation exercises."
  },
  {
    id: 3,
    title: "Phase 3: Modern CSS3, Flexbox, Bento Grids & Tailwind CSS",
    badge: "Styling & UI 🎨",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    goal: "Build world-class responsive dark/light UI layouts, Bento dashboards, and smooth micro-animations.",
    days: "Days 14 – 22",
    skills: ["CSS Box Model & custom properties (CSS variables)", "Flexbox deep-dive (alignment, wrapping, gap)", "CSS Grid & Apple-style Bento Grids", "Tailwind CSS v4 utility architecture", "CSS 3D transforms, glassmorphism, transitions & keyframes"],
    labs: ["Lab 7: Dark-mode Bento Grid SaaS analytics dashboard", "Lab 8: Responsive navigation drawer with smooth animations", "Lab 9: Reusable design system tokens in Tailwind"],
    capstone: "High-Converting Full-Stack SaaS Landing Page with Dark Mode",
    appRequirement: "App must provide live CSS Playground with split code/render window, copyable Tailwind UI tokens, and interactive slider toggles."
  },
  {
    id: 4,
    title: "Phase 4: Modern JavaScript (ES6+, DOM, Fetch API, Async/Await)",
    badge: "Engine ⚡",
    badgeColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    goal: "Master functional JavaScript, asynchronous event loop, browser DOM manipulation, and REST API consumption.",
    days: "Days 23 – 32",
    skills: ["ES6+ syntax (destructuring, spread/rest, arrow functions, modules)", "Array methods (map, filter, reduce, find, some)", "DOM manipulation & event delegation", "Promises, async/await, error handling (try/catch)", "Fetch API, local storage, session storage, cookies"],
    labs: ["Lab 10: Dynamic Kanban task management board in vanilla JS", "Lab 11: Real-time Live Jobs Search consuming external REST API", "Lab 12: In-browser state management with LocalStorage sync"],
    capstone: "Interactive Full-Stack Web Audio Player & Task Dashboard",
    appRequirement: "App must feature in-browser JS code runner, event loop visualization widgets, and automated unit test assertions."
  },
  {
    id: 5,
    title: "Phase 5: React 19 & Next.js App Router (Full Stack Frontend)",
    badge: "Frontend Framework ⚛️",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    goal: "Architect modern, fast, component-driven client and server web applications using React 19 & Next.js.",
    days: "Days 33 – 40",
    skills: ["React JSX, props, state, and Component Lifecycle", "Core Hooks: useState, useEffect, useRef, useMemo, useCallback", "Context API & global state architecture", "Next.js App Router (layout.tsx, page.tsx, route handlers)", "Server-Side Rendering (SSR) & Server Components"],
    labs: ["Lab 13: Multi-page Next.js e-commerce app with server components", "Lab 14: Dark/light theme context switcher with persistent state", "Lab 15: In-place instant search with debounced server actions"],
    capstone: "Full-Stack NextSem Academy Student Portal & Course Hub",
    appRequirement: "App must have interactive React component sandboxes, code diff visualizers, and state tree walkthroughs."
  },
  {
    id: 6,
    title: "Phase 6: Backend Engineering with Node.js & Express REST APIs",
    badge: "Backend 🚀",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    goal: "Design scalable RESTful microservices, API middlewares, secure JWT authentication, and request validation.",
    days: "Days 41 – 45",
    skills: ["Node.js runtime, modules, and event-driven architecture", "Express.js routing, controller pattern, and middleware chain", "JWT (JSON Web Tokens) & password hashing with bcrypt", "CORS, Helmet, Rate-limiting, and error-handling middlewares", "Postman / Thunder Client automated API testing"],
    labs: ["Lab 16: Secure authentication service with JWT access/refresh tokens", "Lab 17: Full CRUD REST API for student job applications", "Lab 18: File upload and image processing pipeline"],
    capstone: "Production RESTful Backend API with Role-Based Access Control",
    appRequirement: "App must include Thunder Client interactive API tester, request/response inspector, and curl generator."
  },
  {
    id: 7,
    title: "Phase 7: Relational & NoSQL Databases (PostgreSQL & MongoDB)",
    badge: "Databases 💾",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    goal: "Model complex database schemas, write high-performance SQL queries, and implement ORM/ODM integration.",
    days: "Days 46 – 48",
    skills: ["Relational schema design, primary/foreign keys, normalization", "PostgreSQL SQL queries (SELECT, JOIN, GROUP BY, indexes)", "Prisma ORM for type-safe database migrations", "MongoDB documents, collections, and Mongoose ODM", "Database connection pooling & indexing strategies"],
    labs: ["Lab 19: PostgreSQL schema migration with Prisma & relations", "Lab 20: Complex multi-table join queries and indexing benchmarks", "Lab 21: MongoDB aggregation pipeline for user analytics"],
    capstone: "Multi-tenant Database Architecture for Education & Job Portal",
    appRequirement: "App must render visual ER diagrams, SQL query execution sandbox, and schema migration guides."
  },
  {
    id: 8,
    title: "Phase 8: DevOps, Docker, Cloud CI/CD & Production Deployment",
    badge: "DevOps & Cloud ☁️",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    goal: "Containerize applications, automate CI/CD GitHub Actions, and deploy to Vercel, Firebase & cloud platforms.",
    days: "Days 49 – 50",
    skills: ["Docker containerization (Dockerfile, .dockerignore, docker-compose)", "GitHub Actions automated test & build workflows", "Vercel / Firebase Hosting deployment for frontend", "Railway / Render / AWS deployment for backend containers", "Domain DNS setup, SSL certificates, and production monitoring"],
    labs: ["Lab 22: Containerize full-stack app with multi-stage Docker build", "Lab 23: GitHub Actions pipeline with automated lint & deploy", "Lab 24: Live cloud deployment with custom domain & SSL"],
    capstone: "Fully Deployed Live Full-Stack Web Platform on Custom Domain",
    appRequirement: "App must provide one-click deployment templates, Dockerfile generators, and certificate verification tools."
  }
];

export default function MasterRoadmapPrivateClient() {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const activePhase = MASTER_CURRICULUM.find(p => p.id === selectedPhase) || MASTER_CURRICULUM[0];

  return (
    <div className="min-h-screen bg-[#0d0e12] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Header Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#17181c] border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-wider uppercase mb-3">
                <Sparkles size={14} />
                <span>Confidential Internal Blueprint • NextSem Academy</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Full Stack Web Development Master Curriculum
              </h1>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                The exact 8-Phase, 50-Day production engineering curriculum required to make our NextSem web application the industry standard for full-stack developers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="text-[10px] font-mono uppercase text-slate-400">Total Duration</div>
                <div className="text-lg font-black text-emerald-400">50 Production Days</div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="text-[10px] font-mono uppercase text-slate-400">Target Certificate</div>
                <div className="text-lg font-black text-amber-300">Verified Full Stack Engineer</div>
              </div>
            </div>
          </div>
        </div>

        {/* Phase Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {MASTER_CURRICULUM.map((phase) => {
            const isSelected = phase.id === selectedPhase;
            return (
              <button
                key={phase.id}
                onClick={() => setSelectedPhase(phase.id)}
                className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#04AA6D]/20 border-[#04AA6D] text-white shadow-[0_0_20px_rgba(4,170,109,0.3)] scale-[1.02]"
                    : "bg-[#17181c] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Phase {phase.id}
                </div>
                <div className="text-xs font-bold line-clamp-1 mt-1 text-slate-200">
                  {phase.days}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Phase Deep Dive Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#17181c] border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${activePhase.badgeColor}`}>
                  {activePhase.badge}
                </span>
                <span className="text-xs font-mono text-slate-400 font-semibold">{activePhase.days}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {activePhase.title}
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-3xl">
                {activePhase.goal}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skills & Knowledge */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Code2 size={16} />
                <span>Target Engineering Skills</span>
              </div>
              <ul className="space-y-2">
                {activePhase.skills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical Labs */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <Terminal size={16} />
                <span>Hands-on Daily Labs</span>
              </div>
              <ul className="space-y-2">
                {activePhase.labs.map((lab, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <Laptop size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{lab}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Capstone Project */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase font-bold text-amber-400">Phase Capstone Project</div>
                <div className="text-sm font-extrabold text-white">{activePhase.capstone}</div>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/40">
              Verified for Certification
            </span>
          </div>

          {/* Core NextSem App Architecture Requirement */}
          <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3">
            <Flame size={20} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono uppercase font-black text-emerald-400">
                App Architecture Requirement for NextSem
              </div>
              <p className="text-xs text-emerald-200 mt-1 leading-relaxed">
                {activePhase.appRequirement}
              </p>
            </div>
          </div>

          {/* Dual OS Cross-Verification Matrix: Windows 11 & Linux Mint / Ubuntu */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400 font-extrabold text-sm">
                <Laptop size={16} />
                <span>Dual-OS Industry Standard Verification (Windows 11 + Linux Mint / Ubuntu)</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Pixel-Perfect Screenshot Pipeline
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-bold text-sky-400 mb-1 flex items-center gap-1.5">
                  <span>🪟 Windows 11 Standard</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Run inside Windows Terminal (PowerShell 7) with Cascadia Code font, dark mica theme, and VS Code 2026. Auto-captures verified output screenshot.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                  <span>🐧 Linux Mint / Ubuntu LTS Standard</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Run inside Linux Mint bash / zsh shell (or WSL2 headless container). Cross-verifies POSIX file permissions, bash aliases, and Docker container output.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
          <div>NextSem Academy • Full Stack Web Development Engineering Portal</div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/full-stack-web-development-roadmap" className="hover:text-emerald-400 transition-colors">Public Roadmap</Link>
            <Link href="/bca/practical" className="hover:text-cyan-400 transition-colors">50-Day Lab</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
