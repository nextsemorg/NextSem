"use client";

import React, { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from "firebase/firestore";
import { auth, db, signInWithGoogle } from "@/lib/firebase";
import { UserCheck, UserPlus } from "lucide-react";

export default function FollowButton({
  targetId,
  targetName,
  compact = false,
}: {
  targetId: string;
  targetName?: string;
  compact?: boolean;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [following, setFollowing] = useState<boolean>(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let unsubDoc: (() => void) | undefined;
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (unsubDoc) unsubDoc();
      if (!u) {
        setFollowing(false);
        return;
      }

      try {
        const raw = localStorage.getItem(`nextsem_following_${u.uid}`);
        if (raw) {
          const arr = JSON.parse(raw) as string[];
          setFollowing(arr.includes(targetId));
        }
      } catch {
        // ignore
      }

      unsubDoc = onSnapshot(
        doc(db, "users_progress", u.uid),
        (snap) => {
          if (snap.exists()) {
            const list = snap.data().following;
            if (Array.isArray(list)) {
              const isFol = list.includes(targetId);
              setFollowing(isFol);
              try {
                localStorage.setItem(`nextsem_following_${u.uid}`, JSON.stringify(list));
              } catch {
                // ignore
              }
            }
          }
        },
        () => {}
      );
    });

    return () => {
      unsubAuth();
      if (unsubDoc) unsubDoc();
    };
  }, [targetId]);

  if (user?.uid === targetId) return null;

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (busy) return;
    if (!user) {
      await signInWithGoogle().catch(() => {});
      return;
    }

    const next = !following;
    setFollowing(next);
    setBusy(true);
    try {
      const key = `nextsem_following_${user.uid}`;
      const existing = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      const updated = next
        ? Array.from(new Set([...existing, targetId]))
        : existing.filter((id) => id !== targetId);
      localStorage.setItem(key, JSON.stringify(updated));

      await setDoc(
        doc(db, "users_progress", user.uid),
        {
          following: next ? arrayUnion(targetId) : arrayRemove(targetId),
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch {
      // keep optimistic state in localStorage
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      title={following ? `Unfollow ${targetName || "user"}` : `Follow ${targetName || "user"}`}
      className={`inline-flex items-center gap-1 rounded-full font-bold transition-all cursor-pointer shrink-0 ${
        compact ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs"
      } ${
        following
          ? "border border-[var(--theme-border,#262626)] bg-[var(--theme-card,#1a1a1a)] text-[var(--theme-text,#ffffff)] hover:border-rose-500/60 hover:text-rose-400"
          : "bg-[var(--theme-accent,#0095f6)] text-[#17110d] hover:opacity-90 shadow-sm"
      }`}
    >
      {following ? <UserCheck className="w-3 h-3" /> : <UserPlus className="w-3 h-3" />}
      <span>{following ? "Following" : "Follow"}</span>
    </button>
  );
}
