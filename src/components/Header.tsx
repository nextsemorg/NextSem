"use client";

import React from 'react';
import Link from 'next/link';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-2.5 px-3 sm:px-6 md:px-8 border-b border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

        {/* 1. Left Side: Brand Logo (Always shrink-0) */}
        <div className="shrink-0 flex items-center">
          <NextsemLogoAnimation mode="header" href="/" />
        </div>

        {/* 2. Exact Center: Centered Badge with Auto-Adjusting Responsive Text Size */}
        <div className="flex-1 flex items-center justify-center min-w-0 px-1 sm:px-3">
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 py-1 px-2.5 sm:px-4 rounded-full bg-slate-900/90 border border-slate-800 shadow-inner max-w-full">
            <span className="text-[10px] min-[400px]:text-[11px] sm:text-xs md:text-sm font-extrabold text-[#04AA6D] tracking-wider uppercase font-mono leading-none whitespace-nowrap truncate">
              FULL STACK WEB DEVELOPMENT
            </span>
            <span className="text-[8px] min-[400px]:text-[9px] sm:text-[10px] md:text-xs font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-1.5 sm:px-2 py-0.5 rounded-full leading-none whitespace-nowrap shrink-0">
              Free with Certificate 🎓
            </span>
          </div>
        </div>

        {/* 3. Right Side: Sign In with Google (Always shrink-0) */}
        <div className="shrink-0 flex items-center justify-end">
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
};

export default Header;
