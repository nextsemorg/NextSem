"use client";

import React from 'react';
import Link from 'next/link';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-2.5 px-3 sm:px-6 md:px-8 border-b border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">

        {/* Left Section: Brand Logo + Responsive App Header */}
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <div className="shrink-0">
            <NextsemLogoAnimation mode="header" href="/" />
          </div>

          {/* Official App Header Title - Always single line with logo, responsive text & badges */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 py-1 px-2.5 sm:px-3 rounded-full bg-slate-900/90 border border-slate-800 min-w-0">
            <span className="text-[11px] sm:text-xs md:text-sm font-extrabold text-[#04AA6D] tracking-wider uppercase font-mono leading-none truncate">
              FULL STACK WEB DEVELOPMENT
            </span>
            <span className="hidden sm:inline-flex text-[10px] md:text-xs font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded-full leading-none whitespace-nowrap shrink-0">
              Free with Certificate 🎓
            </span>
          </div>
        </div>

        {/* Right Section: Sign In with Google */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
};

export default Header;
