"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Flame, Globe } from "lucide-react";
import { collection, limit, onSnapshot, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  loadSavedGitHubConnection,
  type GitHubPagesRecord,
} from "@/lib/libreWriterGitHub";

interface ShowcaseStudent {
  id: string;
  username: string;
  avatarUrl?: string;
  pagesUrl: string;
  lessonCount: number;
  updatedAt?: string;
}

function formatTimeAgo(iso?: string): string {
  if (!iso) return "Active";
  const diffMs = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diffMs) || diffMs < 60_000) return "Just now";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function LibreWriterStoriesTray({
  currentPagesRecord,
}: {
  currentPagesRecord: GitHubPagesRecord | null;
}) {
  const [students, setStudents] = useState<ShowcaseStudent[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync live student GitHub Pages from Firestore + current local user
  useEffect(() => {
    const conn = loadSavedGitHubConnection();
    const localStudent: ShowcaseStudent | null = currentPagesRecord?.pagesUrl
      ? {
          id: `local-${currentPagesRecord.username}`,
          username: currentPagesRecord.username,
          avatarUrl: conn?.avatarUrl,
          pagesUrl: currentPagesRecord.pagesUrl,
          lessonCount: Math.max(1, Object.keys(currentPagesRecord.lessons || {}).length),
          updatedAt: currentPagesRecord.updatedAt,
        }
      : null;

    const q = query(collection(db, "users_progress"), limit(40));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: ShowcaseStudent[] = [];
        const seen = new Set<string>();

        if (localStudent) {
          seen.add(localStudent.username.toLowerCase());
          list.push(localStudent);
        }

        snap.forEach((d) => {
          const data = d.data() as {
            githubUsername?: string;
            githubAvatarUrl?: string;
            githubPagesUrl?: string;
            libreWriterLessonsCount?: number;
            updatedAt?: string;
          };
          if (data.githubPagesUrl && data.githubUsername) {
            const key = data.githubUsername.toLowerCase();
            if (!seen.has(key)) {
              seen.add(key);
              list.push({
                id: d.id,
                username: data.githubUsername,
                avatarUrl: data.githubAvatarUrl,
                pagesUrl: data.githubPagesUrl,
                lessonCount: data.libreWriterLessonsCount || 1,
                updatedAt: data.updatedAt,
              });
            }
          }
        });

        setStudents(list);
      },
      () => {
        if (localStudent) setStudents([localStudent]);
      }
    );

    return () => unsub();
  }, [currentPagesRecord]);

  // Smooth auto-scroll (pauses on hover)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || students.length <= 3) return;

    let animId: number;
    let forward = true;

    const tick = () => {
      if (!isHovered && el) {
        const max = el.scrollWidth - el.clientWidth;
        if (max > 10) {
          if (forward) {
            el.scrollLeft += 0.5;
            if (el.scrollLeft >= max - 2) forward = false;
          } else {
            el.scrollLeft -= 0.5;
            if (el.scrollLeft <= 2) forward = true;
          }
        }
      }
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isHovered, students.length]);

  if (students.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Published Student GitHub Pages"
      className="no-print rounded-2xl border p-4 sm:p-5 space-y-3"
      style={{
        backgroundColor: "var(--lw-card)",
        borderColor: "var(--lw-border)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider">
            Student LibreWriter Showcase
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full border border-rose-500/40 bg-rose-500/15 text-rose-400">
            LIVE
          </span>
        </div>

        {currentPagesRecord?.pagesUrl && (
          <a
            href={currentPagesRecord.pagesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs sm:text-sm font-bold hover:opacity-85 transition"
            style={{
              backgroundColor: "var(--lw-accent-soft)",
              borderColor: "var(--lw-accent-border)",
              color: "var(--lw-accent)",
            }}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Live GitHub Pages</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-start gap-4 overflow-x-auto pb-1 scrollbar-none"
      >
        {students.map((st) => {
          const initials = st.username.slice(0, 2).toUpperCase();
          return (
            <div
              key={st.id}
              className="flex flex-col items-center gap-1.5 shrink-0 w-[96px] text-center"
            >
              {/* Clicking profile pic opens published GitHub Pages */}
              <a
                href={st.pagesUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${st.username}'s published GitHub Page`}
                className="relative group block"
              >
                <div className="p-[3px] rounded-full bg-gradient-to-tr from-emerald-500 via-amber-400 to-cyan-400 group-hover:scale-105 transition-transform">
                  <div
                    className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center border-2"
                    style={{
                      backgroundColor: "var(--lw-card-alt)",
                      borderColor: "var(--lw-bg)",
                    }}
                  >
                    {st.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={st.avatarUrl}
                        alt={st.username}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span
                        className="text-lg font-black"
                        style={{ color: "var(--lw-accent)" }}
                      >
                        {initials}
                      </span>
                    )}
                  </div>
                </div>
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-950 border border-slate-700 text-[10px] font-black text-amber-300 shadow">
                  <Flame className="w-3 h-3 text-rose-400" />
                  L{st.lessonCount}
                </span>
              </a>

              <div className="pt-1 w-full">
                <div className="text-xs font-extrabold truncate">{st.username}</div>
                <div
                  className="text-[11px] truncate"
                  style={{ color: "var(--lw-muted)" }}
                >
                  {formatTimeAgo(st.updatedAt)}
                </div>
              </div>

              {/* Clicking Pages link also opens published GitHub Pages */}
              <a
                href={st.pagesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold hover:opacity-85 transition"
                style={{
                  backgroundColor: "var(--lw-card-alt)",
                  borderColor: "var(--lw-accent-border)",
                  color: "var(--lw-accent)",
                }}
              >
                <span>Pages</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
