"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';
import ThemeToggle from './ThemeToggle';

interface DotnetHeaderProps {
  subtitle?: string;
}

export default function DotnetHeader({ subtitle = "dotnet lessons by NextSem" }: DotnetHeaderProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      const isAtTop = currentScrollY < 100;
      const isAtBottom = windowHeight + currentScrollY >= documentHeight - 120;
      const isScrollingUp = currentScrollY < lastScrollY - 8;

      if (isAtTop || isAtBottom || isScrollingUp) {
        setIsVisible(true);
      } else if (currentScrollY > 120 && currentScrollY > lastScrollY + 8) {
        setIsVisible(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-2 px-3 sm:px-6 md:px-8 border-b border-slate-800/80 shadow-md transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

        {/* 1. Left Side: Brand Logo with 'dotnet' positioned directly underneath */}
        <div className="shrink-0 flex flex-col items-start leading-none group">
          <div className="flex items-center">
            <NextsemLogoAnimation mode="header" href="/dotnet/" />
          </div>
          <Link href="/dotnet/" className="select-none">
            <span className="text-[11px] sm:text-xs font-black tracking-widest text-purple-400 uppercase font-mono pl-1 -mt-0.5 group-hover:text-purple-300 transition-colors flex items-center gap-1">
              <span>dotnet</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
            </span>
          </Link>
        </div>

        {/* 2. Center: Header Title 'dotnet lessons by NextSem' */}
        <div className="flex flex-1 items-center justify-center min-w-0 px-2 text-center">
          <div className="inline-flex items-center justify-center py-1 px-3 sm:px-5 rounded-full border border-purple-500/40 bg-purple-500/10 hover:border-purple-500/70 transition-colors shadow-sm">
            <span className="text-xs sm:text-sm md:text-base font-black text-purple-300 tracking-wide font-mono leading-none whitespace-nowrap truncate drop-shadow-[0_0_12px_rgba(168,85,247,0.35)]">
              {subtitle}
            </span>
          </div>
        </div>

        {/* 3. Right Side: Theme Toggle + Auth / Navigation */}
        <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Link 
            href="/worksheets/dotnet/index.html" 
            target="_blank"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-bold text-slate-300 hover:text-white hover:bg-white/[0.1] transition-all"
          >
            <span>📄 Worksheets</span>
          </Link>
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
}
