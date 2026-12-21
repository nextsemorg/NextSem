"use client";

import React, { useEffect, useRef, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { auth, db, signInWithGoogle } from "@/lib/firebase";
import { loadSavedGitHubConnection, uploadPostImageToGitHub } from "@/lib/libreWriterGitHub";
import FollowButton from "@/components/FollowButton";
import {
  BadgeCheck,
  Bookmark,
  Camera,
  Heart,
  ImagePlus,
  Loader2,
  Send,
  X,
} from "lucide-react";

export interface StudentPost {
  id: string;
  uid: string;
  authorName: string;
  authorAvatar?: string | null;
  authorHandle: string;
  caption: string;
  imageUrl: string;
  likes: string[];
  createdAt: number;
}

function compressImageToDataUrl(file: File, maxWidth = 1080, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(1, img.width));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported"));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function timeAgoShort(ts: number): string {
  const diff = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}d`;
}

export default function InstagramPhotoFeed() {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<StudentPost[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        try {
          const raw = localStorage.getItem(`nextsem_saved_posts_${u.uid}`);
          if (raw) setSavedIds(JSON.parse(raw));
        } catch {
          // ignore
        }
      }
    });

    const q = query(
      collection(db, "student_posts"),
      orderBy("createdAt", "desc"),
      limit(15)
    );
    const unsubPosts = onSnapshot(
      q,
      (snap) => {
        const list: StudentPost[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            uid: String(data.uid || ""),
            authorName: String(data.authorName || "Student"),
            authorAvatar: data.authorAvatar ? String(data.authorAvatar) : null,
            authorHandle: String(data.authorHandle || "student"),
            caption: String(data.caption || ""),
            imageUrl: String(data.imageUrl || ""),
            likes: Array.isArray(data.likes) ? data.likes : [],
            createdAt: Number(data.createdAt || Date.now()),
          };
        });
        setPosts(list);
      },
      () => {}
    );

    return () => {
      unsubAuth();
      unsubPosts();
    };
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setPreviewDataUrl(compressed);
      setComposerOpen(true);
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Could not process image.");
    }
  };

  const handlePublish = async () => {
    if (!previewDataUrl) return;
    if (!user) {
      await signInWithGoogle().catch(() => {});
      return;
    }

    setUploading(true);
    setUploadError(null);
    try {
      let finalImageUrl = previewDataUrl;
      const ghConn = loadSavedGitHubConnection();
      if (ghConn?.accessToken && ghConn?.username) {
        const base64NoPrefix = previewDataUrl.replace(/^data:image\/\w+;base64,/, "");
        const fileName = `post-${Date.now()}.jpg`;
        try {
          finalImageUrl = await uploadPostImageToGitHub({
            conn: ghConn,
            base64NoPrefix,
            fileName,
          });
        } catch {
          // Fallback to compressed inline dataUrl if GitHub upload fails
        }
      }

      const authorHandle =
        ghConn?.username ||
        (user.email ? user.email.split("@")[0] : "student");

      await addDoc(collection(db, "student_posts"), {
        uid: user.uid,
        authorName: user.displayName || authorHandle,
        authorAvatar: user.photoURL || null,
        authorHandle,
        caption: caption.trim() || "Sharing my latest project on NextSem!",
        imageUrl: finalImageUrl,
        likes: [],
        createdAt: Date.now(),
      });

      setPreviewDataUrl(null);
      setCaption("");
      setComposerOpen(false);
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Failed to publish post.");
    } finally {
      setUploading(false);
    }
  };

  const toggleLike = async (post: StudentPost) => {
    if (!user) {
      await signInWithGoogle().catch(() => {});
      return;
    }
    const already = post.likes.includes(user.uid);
    try {
      await updateDoc(doc(db, "student_posts", post.id), {
        likes: already ? arrayRemove(user.uid) : arrayUnion(user.uid),
      });
    } catch {
      // ignore
    }
  };

  const toggleSave = (postId: string) => {
    const next = savedIds.includes(postId)
      ? savedIds.filter((id) => id !== postId)
      : [...savedIds, postId];
    setSavedIds(next);
    if (user) {
      try {
        localStorage.setItem(`nextsem_saved_posts_${user.uid}`, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Create Post Bar */}
      <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a] p-3.5 sm:p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px] shrink-0">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-white truncate">
              Share your code or project photo
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              Upload screenshots like Instagram • Stored permanently
            </div>
          </div>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => {
            if (!user) {
              void signInWithGoogle();
              return;
            }
            fileRef.current?.click();
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--theme-accent,#0095f6)] text-[#17110d] font-black text-xs shrink-0 hover:opacity-90 transition cursor-pointer"
        >
          <ImagePlus className="w-4 h-4" />
          <span>New Post</span>
        </button>
      </div>

      {/* Composer Modal */}
      {composerOpen && previewDataUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#0a0a0a] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626]">
              <span className="text-sm font-black text-white">Create New Post</span>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewDataUrl}
              alt="Post preview"
              className="w-full max-h-[320px] object-contain bg-black"
            />
            <div className="p-4 space-y-3">
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={2}
                placeholder="Write a caption about your project..."
                className="w-full rounded-xl bg-[#141414] border border-[#262626] p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#0095f6]"
              />
              {uploadError && (
                <p className="text-xs font-semibold text-rose-400">{uploadError}</p>
              )}
              <button
                type="button"
                onClick={handlePublish}
                disabled={uploading}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0095f6] hover:bg-[#1877f2] text-white font-bold text-sm transition cursor-pointer disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sharing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Share Post</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Community Photo Feed */}
      {posts.map((post) => {
        const isLiked = user ? post.likes.includes(user.uid) : false;
        const isSaved = savedIds.includes(post.id);
        return (
          <article
            key={post.id}
            className="rounded-2xl border border-[#262626] bg-[#0a0a0a] overflow-hidden shadow-xl"
          >
            {/* Header with Follow Button */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#262626]">
              <div className="flex items-center gap-2.5 min-w-0">
                {post.authorAvatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-[#262626]"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-xs font-black text-white">
                    {post.authorName.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-white truncate">
                    <span className="truncate">{post.authorName}</span>
                    <BadgeCheck className="w-3.5 h-3.5 text-[#0095f6] shrink-0" />
                    <span className="text-[11px] font-normal text-slate-500">
                      • {timeAgoShort(post.createdAt)}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    @{post.authorHandle}
                  </div>
                </div>
              </div>

              <FollowButton targetId={post.uid} targetName={post.authorName} compact />
            </div>

            {/* Image */}
            <div className="bg-black flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full max-h-[480px] object-contain"
              />
            </div>

            {/* Actions + Caption */}
            <div className="px-4 py-3 space-y-2 border-t border-[#262626]">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleLike(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 transition-transform active:scale-125 ${
                      isLiked ? "text-rose-500 fill-rose-500" : "text-white hover:text-slate-300"
                    }`}
                  />
                  <span>{post.likes.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleSave(post.id)}
                  className="cursor-pointer"
                  aria-label="Save post"
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      isSaved ? "text-white fill-white" : "text-white hover:text-slate-300"
                    }`}
                  />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200">
                <span className="font-bold text-white mr-1.5">{post.authorHandle}</span>
                {post.caption}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
