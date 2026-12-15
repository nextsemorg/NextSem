"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Code2, 
  FolderTree, 
  User, 
} from "lucide-react";
import LessonBottomNavigation from '@/components/layout/LessonBottomNavigation';

const BottomNavigation = () => {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<{ name?: string; email?: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleFs = () => setIsFullscreen(!!document.fullscreenElement);
      document.addEventListener("fullscreenchange", handleFs);
      return () => document.removeEventListener("fullscreenchange", handleFs);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    const checkAuth = () => {
      const saved = localStorage.getItem('nextsem_user');
      let userObj = null;
      if (saved) {
        try {
          userObj = JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
      setCurrentUser(userObj);
    };
    checkAuth();
    window.addEventListener("nextsem_auth_changed", checkAuth);
    return () => {
      window.removeEventListener("nextsem_auth_changed", checkAuth);
    };
  }, []);

  if (!mounted || isFullscreen) return null;
  if (pathname === '/simulator') return null;

  // Do NOT show bottom navigation bar on front / home page as requested
  if (pathname === '/') return null;

  // On individual lesson pages, render the lesson-specific Next/Prev/Jump navigation
  const isLessonRoute = Boolean(
    pathname && (
      pathname.startsWith('/webdeveloper/day-') ||
      pathname.startsWith('/bca/practical/day-') ||
      pathname.startsWith('/practical/day-') ||
      pathname.startsWith('/html/') ||
      pathname.startsWith('/css/') ||
      pathname.startsWith('/js/') ||
      pathname.startsWith('/javascript/') ||
      pathname.startsWith('/react/') ||
      pathname.startsWith('/nodejs/') ||
      pathname.startsWith('/node/') ||
      pathname.startsWith('/git/') ||
      pathname.startsWith('/cli/') ||
      pathname.startsWith('/cpp/') ||
      pathname.includes('/book/')
    )
  );

  if (isLessonRoute) {
    return <LessonBottomNavigation pathname={pathname} />;
  }

  // Active state checkers + Dynamic current track label/href
  const isHome = pathname === '/';
  const isTopics = Boolean(pathname?.startsWith('/sitemap') || pathname?.startsWith('/tracks') || pathname?.startsWith('/course'));
  const isProfile = Boolean(pathname?.startsWith('/profile'));

  const getActiveTrack = () => {
    if (pathname?.startsWith('/html') || pathname?.startsWith('/htmldemo')) return { label: 'HTML5', href: '/html/' };
    if (pathname?.startsWith('/css')) return { label: 'CSS3', href: '/css/' };
    if (pathname?.startsWith('/js') || pathname?.startsWith('/javascript')) return { label: 'JS ES6+', href: '/js/' };
    if (pathname?.startsWith('/cs')) return { label: 'C# .NET', href: '/cs/' };
    if (pathname?.startsWith('/cpp')) return { label: 'C++', href: '/cpp/' };
    if (pathname?.startsWith('/react')) return { label: 'React 19', href: '/react/' };
    if (pathname?.startsWith('/node')) return { label: 'Node.js', href: '/nodejs/' };
    if (pathname?.startsWith('/cli')) return { label: 'CLI', href: '/cli/' };
    if (pathname?.startsWith('/git')) return { label: 'Git', href: '/git/' };
    if (pathname?.startsWith('/dotnet')) return { label: '.NET 9', href: '/dotnet/' };
    if (pathname?.startsWith('/teacher')) return { label: 'Teacher', href: '/teacher/' };
    if (pathname?.startsWith('/research')) return { label: 'Research', href: '/research/' };
    return { label: 'Tracks', href: '/tracks/' };
  };

  const activeTrack = getActiveTrack();
  const isFullStack = !isHome && !isTopics && !isProfile;

  return (
    <nav 
      aria-label="Mobile Bottom App Navigation" 
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0a0f1d]/95 backdrop-blur-lg border-t border-slate-200 dark:border-white/10 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.5)] transition-all"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 items-center gap-1">
        {/* 1. Home Tab */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            isHome
              ? 'text-[#04AA6D] dark:text-emerald-400 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-[#0f172a] dark:hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-lg ${isHome ? 'bg-emerald-500/15' : ''}`}>
            <Home className="w-5 h-5" />
          </div>
          <span className="text-[11px] tracking-tight mt-0.5">Home</span>
        </Link>

        {/* 2. Dynamic Active Subject Tab */}
        <Link
          href={activeTrack.href}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all relative ${
            isFullStack
              ? 'text-[#04AA6D] dark:text-emerald-400 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-[#0f172a] dark:hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-lg relative ${isFullStack ? 'bg-emerald-500/15' : ''}`}>
            <Code2 className="w-5 h-5 text-[#04AA6D] dark:text-emerald-400" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#04AA6D] dark:bg-emerald-400 animate-ping" />
          </div>
          <span className="text-[11px] tracking-tight mt-0.5 whitespace-nowrap">{activeTrack.label}</span>
        </Link>

        {/* 3. All Topics Directory Tab */}
        <Link
          href="/sitemap"
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            isTopics
              ? 'text-[#04AA6D] dark:text-emerald-400 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-[#0f172a] dark:hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-lg ${isTopics ? 'bg-emerald-500/15' : ''}`}>
            <FolderTree className="w-5 h-5" />
          </div>
          <span className="text-[11px] tracking-tight mt-0.5">Topics</span>
        </Link>

        {/* 4. Profile / Progress Tab */}
        <Link
          href="/profile"
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            isProfile
              ? 'text-[#04AA6D] dark:text-emerald-400 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-[#0f172a] dark:hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-lg ${isProfile ? 'bg-emerald-500/15' : ''}`}>
            <User className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">
            {currentUser ? 'My Profile' : 'Login'}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default BottomNavigation;
