"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  Terminal,
  Briefcase,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Smartphone,
  Globe,
  Layers,
  ChevronRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  X
} from "lucide-react";

interface PortalApp {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  categoryColor: string;
  description: string;
  features: string[];
  webUrl: string;
  playStoreUrl?: string;
  appId?: string;
  badge?: string;
  badgeColor?: string;
  iconBg: string;
  borderHover: string;
  shadowHover: string;
  accentColor: string;
  tags: { label: string; href?: string }[];
  isExternal: boolean;
}

const ECOSYSTEM_APPS: PortalApp[] = [
  {
    id: "studyguide-ncert",
    name: "StudyGuide by Nextsem",
    subtitle: "NCERT & NIOS K–12 Educational Hub",
    category: "School & Board Exams",
    categoryColor: "text-amber-400 bg-amber-950/70 border-amber-800/80",
    description:
      "100% Free rationalized NCERT & NIOS textbooks (Classes 1 to 12), bilingual line-by-line solutions, interactive science labs, and CBSE exam question banks.",
    features: [
      "Classes 1 to 12 + NIOS Senior Secondary (2026–27 NEP)",
      "Bilingual Dual-Language (English + Hindi द्विभाषी)",
      "Direct NCERT & Google Drive Cloud PDF Reader",
      "Interactive Numerical Studios & Practice Labs"
    ],
    webUrl: "https://nextsem-ncert-2403.web.app/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=online.nextsem.ncert",
    appId: "online.nextsem.ncert",
    badge: "Official NCERT Hub",
    badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    iconBg: "from-amber-500 to-orange-600",
    borderHover: "hover:border-amber-400/80",
    shadowHover: "hover:shadow-amber-950/30",
    accentColor: "text-amber-400",
    tags: [
      { label: "Class 10", href: "https://nextsem-ncert-2403.web.app/?class=10" },
      { label: "Class 12", href: "https://nextsem-ncert-2403.web.app/?class=12" },
      { label: "Class 9", href: "https://nextsem-ncert-2403.web.app/?class=9" },
      { label: "Class 6–8", href: "https://nextsem-ncert-2403.web.app/?class=6" },
      { label: "NIOS 12th", href: "https://nextsem-ncert-2403.web.app/?tab=nios" }
    ],
    isExternal: true
  },
  {
    id: "cs-guide-bca",
    name: "CS-Guide & BCA Hub",
    subtitle: "University Computer Science Portal",
    category: "College Degrees",
    categoryColor: "text-blue-400 bg-blue-950/70 border-blue-800/80",
    description:
      "Higher education Computer Science platform authored by Er. Manoj Kumar covering IGNOU BCA Semesters 1 to 6, C/C++ Visual Simulators, and University Question Banks.",
    features: [
      "IGNOU BCA 1st Sem & BCS-011 Foundation Guide",
      "Interactive C Visual Execution Logic Simulator",
      "University Solved Term-End Exam Question Banks",
      "Data Structures, DBMS, Java, OS & Practical Viva"
    ],
    webUrl: "/bca",
    badge: "University Portal",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    iconBg: "from-blue-600 to-cyan-600",
    borderHover: "hover:border-blue-400/80",
    shadowHover: "hover:shadow-blue-950/30",
    accentColor: "text-blue-400",
    tags: [
      { label: "BCS-011", href: "/bca" },
      { label: "C Simulator", href: "/bca" },
      { label: "Practical Lab", href: "/bca/practical" },
      { label: "Question Papers", href: "/bca" }
    ],
    isExternal: false
  },
  {
    id: "developer-bootcamp",
    name: "Skill-Based Coding Lab",
    subtitle: "Full-Stack Software Engineering",
    category: "Software Engineering",
    categoryColor: "text-emerald-400 bg-emerald-950/70 border-emerald-800/80",
    description:
      "50-Day Practical Coding Labs verified live from your personal GitHub repository, plus 299+ visual lessons on HTML5, CSS3, JavaScript, React 19, and Windows 11 CLI automation.",
    features: [
      "50-Day Hands-on VS Code Guided Specifications",
      "Automated GitHub API Push Verification",
      "HTML5, CSS3, JS ES6+, React 19 & Node.js Tracks",
      "Windows 11 Developer Terminal & CMD Workflow"
    ],
    webUrl: "/bca/practical",
    badge: "50-Day GitHub Lab",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    iconBg: "from-emerald-500 to-teal-600",
    borderHover: "hover:border-emerald-400/80",
    shadowHover: "hover:shadow-emerald-950/30",
    accentColor: "text-emerald-400",
    tags: [
      { label: "50-Day Lab", href: "/bca/practical" },
      { label: "Windows CLI", href: "/cli" },
      { label: "HTML5/CSS3", href: "/html" },
      { label: "React 19", href: "/react" }
    ],
    isExternal: false
  },
  {
    id: "tech-jobs-hub",
    name: "Tech Jobs & Internships",
    subtitle: "Placement & Hiring Continuum",
    category: "Career & Placement",
    categoryColor: "text-rose-400 bg-rose-950/70 border-rose-800/80",
    description:
      "Curated off-campus hiring drives (TCS, Accenture, C-DOT, Wipro), paid internships, and central government IT notifications with downloadable circular PDFs.",
    features: [
      "Curated Off-Campus Drives & GET Engineering Roles",
      "Govt IT & Autonomous R&D Circulars (C-DOT, NIC)",
      "BCA, MCA & B.Tech Freshers Eligibility Guidelines",
      "Direct Official Notification PDF Downloads"
    ],
    webUrl: "/jobs",
    badge: "Placement Drive",
    badgeColor: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    iconBg: "from-rose-500 to-pink-600",
    borderHover: "hover:border-rose-400/80",
    shadowHover: "hover:shadow-rose-950/30",
    accentColor: "text-rose-400",
    tags: [
      { label: "TCS / Wipro", href: "/jobs" },
      { label: "C-DOT Circulars", href: "/jobs" },
      { label: "Internships", href: "/jobs" },
      { label: "BCA Freshers", href: "/jobs" }
    ],
    isExternal: false
  }
];

export default function EcosystemPortalSection() {
  const [selectedMobileApp, setSelectedMobileApp] = useState<PortalApp | null>(null);

  const handleLaunch = (app: PortalApp, e: React.MouseEvent) => {
    // If running inside Capacitor / mobile app, show launch dialog
    if (typeof window !== "undefined" && (window as unknown as { Capacitor?: unknown }).Capacitor) {
      if (app.playStoreUrl) {
        e.preventDefault();
        setSelectedMobileApp(app);
      }
    }
  };

  return (
    <section id="ecosystem" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-slate-800/80">
      {/* Header Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 text-amber-400 text-xs font-black uppercase tracking-wider border border-amber-500/30 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Nextsem Unified Ecosystem Gateway</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Nextsem Learning &amp; Placement Portals
        </h2>
        <p className="text-sm sm:text-base text-slate-400 font-normal">
          One unified ecosystem for School Coaching, University Degrees, 50-Day Coding Labs, and Tech Careers authored by Er. Manoj Kumar.
        </p>
      </div>

      {/* Grid of Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {ECOSYSTEM_APPS.map((app) => (
          <div
            key={app.id}
            className={`rounded-3xl bg-gradient-to-b from-[#15161c] to-[#0f1015] border border-slate-800/90 ${app.borderHover} p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${app.shadowHover} flex flex-col justify-between group relative overflow-hidden`}
          >
            {/* Ambient Corner Glow */}
            <div className={`absolute top-0 right-0 w-44 h-44 bg-gradient-to-br ${app.iconBg} opacity-5 blur-2xl pointer-events-none rounded-full`} />

            <div className="space-y-5 relative z-10">
              {/* Top Tag & Badge */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className={`text-[11px] font-black uppercase px-2.5 py-1 rounded-full border ${app.categoryColor}`}>
                  {app.category}
                </span>
                {app.badge && (
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${app.badgeColor}`}>
                    {app.badge}
                  </span>
                )}
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-white transition-colors flex items-center gap-2">
                  <span>{app.name}</span>
                  {app.isExternal && (
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-slate-300" />
                  )}
                </h3>
                <div className={`text-xs font-bold ${app.accentColor} mt-1`}>
                  {app.subtitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">
                  {app.description}
                </p>
              </div>

              {/* Key Highlights */}
              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-4">
                {app.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className={`w-4 h-4 ${app.accentColor} shrink-0 mt-0.5`} />
                    <span className="leading-tight">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Quick Jump Tags */}
              <div className="flex items-center gap-1.5 flex-wrap pt-2">
                <span className="text-[10px] font-bold uppercase text-slate-500 mr-1">Quick:</span>
                {app.tags.map((tag, idx) => (
                  <a
                    key={idx}
                    href={tag.href || app.webUrl}
                    target={app.isExternal ? "_blank" : "_self"}
                    rel={app.isExternal ? "noopener noreferrer" : undefined}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                  >
                    {tag.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Launch Button */}
            <div className="pt-6 mt-6 border-t border-slate-800/80 relative z-10 flex items-center gap-3">
              <a
                href={app.webUrl}
                target={app.isExternal ? "_blank" : "_self"}
                rel={app.isExternal ? "noopener noreferrer" : undefined}
                onClick={(e) => handleLaunch(app, e)}
                className={`flex-1 inline-flex items-center justify-between px-5 py-3 rounded-xl bg-slate-800 hover:bg-gradient-to-r ${app.iconBg} text-white font-extrabold text-xs sm:text-sm transition-all duration-200 border border-slate-700 shadow-md group-hover:border-transparent`}
              >
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>Launch {app.name.split(" ")[0]}</span>
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              {app.playStoreUrl && (
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  title="Install from Google Play"
                >
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span className="hidden sm:inline">Play Store</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile App Launch Modal */}
      {selectedMobileApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#17181c] border border-slate-700 rounded-2xl p-6 max-w-sm w-full space-y-4 text-center relative shadow-2xl">
            <button
              onClick={() => setSelectedMobileApp(null)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white bg-slate-800"
            >
              <X size={16} />
            </button>

            <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr ${selectedMobileApp.iconBg} flex items-center justify-center text-white shadow-lg`}>
              <Layers size={28} />
            </div>

            <div>
              <h4 className="text-lg font-black text-white">{selectedMobileApp.name}</h4>
              <p className="text-xs text-slate-400 mt-1">Choose how you want to open this portal on your device:</p>
            </div>

            <div className="space-y-2 pt-2">
              <a
                href={selectedMobileApp.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSelectedMobileApp(null)}
                className="w-full py-3 px-4 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <Globe size={16} />
                <span>Open in Web Browser (Instant)</span>
              </a>

              {selectedMobileApp.playStoreUrl && (
                <a
                  href={selectedMobileApp.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSelectedMobileApp(null)}
                  className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Smartphone size={16} className="text-emerald-400" />
                  <span>Open in Google Play Store</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

