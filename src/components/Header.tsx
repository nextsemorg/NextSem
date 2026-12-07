"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';
import ThemeToggle from './ThemeToggle';

const ROUTE_BADGE_MAP: ReadonlyArray<readonly [readonly string[], string]> = [
  [['/html', '/htmldemo'], 'HTML5'],
  [['/css'], 'CSS3'],
  [['/js', '/javascript'], 'JAVASCRIPT ES6+'],
  [['/cs', '/dotnet'], 'C# 12 & .NET 8+'],
  [['/cpp'], 'C++ SYSTEMS'],
  [['/c'], 'C PROGRAMMING'],
  [['/react'], 'REACT 19'],
  [['/node', '/nodejs'], 'NODE.JS API'],
  [['/cli', '/winfast11', '/terminal-fast-track'], 'WINDOWS CLI'],
  [['/git'], 'GIT & GITHUB'],
  [['/teacher'], 'TEACHER CLASSROOM HUB'],
  [['/research'], 'RESEARCH & CS SYSTEMS'],
  [['/playground'], 'CODE PLAYGROUND'],
  [['/projects'], 'PRACTICAL PROJECTS'],
  [['/tracks'], 'LEARNING TRACKS'],
  [['/curriculum'], 'CURRICULUM'],
  [['/guide'], 'DEVELOPER GUIDE'],
  [['/bca'], 'BCA COLLEGE HUB'],
  [['/practical'], 'PRACTICAL CODING LABS'],
  [['/full-stack-web-development-roadmap'], 'FULL STACK ROADMAP'],
  [['/profile'], 'STUDENT PROFILE'],
  [['/jobs'], 'TECH CAREERS'],
];

function getHeaderBadgeLabel(pathname: string | null): string {
  if (!pathname || pathname === '/') {
    return 'FULL STACK WEB DEVELOPMENT';
  }
  const normalized = pathname.toLowerCase();
  for (const [prefixes, label] of ROUTE_BADGE_MAP) {
    if (prefixes.some((p) => normalized === p || normalized.startsWith(`${p}/`))) {
      return label;
    }
  }
  return 'FULL STACK WEB DEVELOPMENT';
}

const Header = () => {
  const pathname = usePathname();
  const badgeLabel = getHeaderBadgeLabel(pathname);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Near top of page / heading (< 100px)
      const isAtTop = currentScrollY < 100;

      // Near bottom of page (< 120px from bottom)
      const isAtBottom = windowHeight + currentScrollY >= documentHeight - 120;

      // Scrolling up
      const isScrollingUp = currentScrollY < lastScrollY - 8;

      if (isAtTop || isAtBottom || isScrollingUp) {
        setIsVisible(true);
      } else if (currentScrollY > 120 && currentScrollY > lastScrollY + 8) {
        // User is reading / browsing down -> make page full screen by hiding header
        setIsVisible(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-2 px-2.5 sm:px-6 md:px-8 border-b border-slate-800 shadow-sm transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-4">

        {/* 1. Left Side: Brand Logo (Always shrink-0) */}
        <div className="shrink-0 flex items-center">
          <NextsemLogoAnimation mode="header" href="/" />
        </div>

        {/* 2. Center: Responsive Dynamic Route Badge (Hidden on mobile screens < 640px to give logo and auth clean space) */}
        <div className="hidden sm:flex flex-1 items-center justify-center min-w-0 px-2">
          <div className="inline-flex items-center justify-center py-1 px-3 sm:px-5 rounded-full border border-emerald-500/35 bg-emerald-500/[0.06] dark:bg-transparent hover:border-emerald-500/60 transition-colors max-w-full">
            <span className="text-xs sm:text-sm md:text-base font-black text-[#04AA6D] tracking-wider uppercase font-mono leading-none whitespace-nowrap truncate drop-shadow-[0_0_12px_rgba(4,170,109,0.25)]">
              {badgeLabel}
            </span>
          </div>
        </div>

        {/* 3. Right Side: Theme Toggle + Auth (Always shrink-0) */}
        <div className="shrink-0 flex items-center justify-end gap-1.5 sm:gap-2">
          <ThemeToggle />
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
};

export default Header;
