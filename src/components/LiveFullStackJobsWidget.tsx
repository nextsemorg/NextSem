"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Briefcase,
  ExternalLink,
  Sparkles,
  MapPin,
  Building2,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Search,
  CheckCircle2,
  Layers
} from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";

interface LiveJob {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: string;
  type: string;
  salary: string;
  experience: string;
  skills: string[];
  source: "LinkedIn" | "Naukri" | "Indeed" | "Nextsem Direct";
  applyUrl: string;
  postedDate: string;
}

export default function LiveFullStackJobsWidget() {
  const [jobs, setJobs] = useState<LiveJob[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterPlatform, setFilterPlatform] = useState<string>("All");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/jobs/live/");
      const data = await res.json();
      if (data && data.jobs) {
        setJobs(data.jobs);
      }
    } catch (e) {
      console.error("Failed to fetch live jobs", e);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((j) => {
    if (filterPlatform === "All") return true;
    return j.source.toLowerCase().includes(filterPlatform.toLowerCase());
  });

  return (
    <section className="relative w-full py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 bg-gradient-to-b from-[#111216] via-[#0e0f13] to-[#0a0b0e]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Live Job Feed API • Verified Aggregator</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>Full-Stack Web Developer Jobs</span>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-mono hidden sm:inline">
                Naukri • LinkedIn • Direct
              </span>
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl font-normal">
              Direct live aggregator matching your learning curriculum (HTML, Modern CSS, React 19, Node.js &amp; Windows 11 Full-Stack Stack).
            </p>
          </div>

          {/* Quick Platform Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {["All", "LinkedIn", "Naukri", "Nextsem Direct"].map((plat) => (
              <button
                key={plat}
                onClick={() => setFilterPlatform(plat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  filterPlatform === plat
                    ? "bg-[#04AA6D] text-white shadow-md shadow-emerald-500/20"
                    : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700"
                }`}
              >
                {plat === "All" ? "All Platforms" : plat}
              </button>
            ))}
            <button
              onClick={fetchJobs}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Refresh Live API Feed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#04AA6D]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredJobs.slice(0, 6).map((job) => {
            const isLinkedIn = job.source === "LinkedIn";
            const isNaukri = job.source === "Naukri";
            return (
              <div
                key={job.id}
                className="rounded-2xl bg-[#17181c]/90 border border-slate-800/90 hover:border-emerald-500/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/20 flex flex-col justify-between group"
              >
                <div className="space-y-3.5">
                  {/* Top Badge: Platform Source & Work Type */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                        isLinkedIn
                          ? "bg-blue-950/80 text-blue-300 border-blue-800"
                          : isNaukri
                          ? "bg-amber-950/80 text-amber-300 border-amber-800"
                          : "bg-emerald-950/80 text-emerald-300 border-emerald-800"
                      }`}
                    >
                      {job.source}
                    </span>

                    <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <span>{job.workType}</span>
                      <span>•</span>
                      <span className="text-emerald-400 font-bold">{job.salary}</span>
                    </span>
                  </div>

                  {/* Job Title */}
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                      {job.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">{job.company}</span>
                    </p>
                  </div>

                  {/* Location & Experience */}
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      <span className="truncate">{job.location}</span>
                    </span>
                    <span>•</span>
                    <span className="text-slate-300 font-medium">{job.experience}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.skills.slice(0, 4).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-300 text-[10px] font-medium border border-slate-700/60"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Link & Bottom Bar */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Posted: {job.postedDate}
                  </span>

                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-[#04AA6D] text-slate-200 hover:text-white text-xs font-bold transition-all border border-slate-700 hover:border-emerald-500 shadow-sm cursor-pointer"
                  >
                    <span>Apply / View</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Jobs Footer Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-[#14151a] border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#04AA6D] shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Looking for University (BCA/MCA/B.Tech) Off-Campus Drives &amp; Govt IT Jobs?
              </h4>
              <p className="text-xs text-slate-400">
                Explore C-DOT, TCS, Accenture, paid internships, and official circular PDF downloads.
              </p>
            </div>
          </div>

          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-white text-xs font-extrabold shadow-md shadow-emerald-500/20 transition-all shrink-0"
          >
            <span>Explore All 25+ Tech Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

