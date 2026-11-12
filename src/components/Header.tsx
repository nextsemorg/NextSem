"use client";

import React from 'react';
import Link from 'next/link';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-3 px-4 md:px-8 border-b border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

        {/* Left & Center Section: Brand Logo + Official App Header */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <NextsemLogoAnimation mode="header" href="/" />

          {/* Official App Header Title right next to logo */}
          <div className="flex items-center gap-2.5 sm:gap-3 py-1 px-3 rounded-full bg-slate-900/80 border border-slate-800">
            <span className="text-xs sm:text-sm font-extrabold text-[#04AA6D] tracking-wider uppercase font-mono leading-none whitespace-nowrap">
              FULL STACK WEB DEVELOPMENT
            </span>
            <span className="text-[10px] sm:text-xs font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded-full leading-none whitespace-nowrap">
              Free with Certificate 🎓
            </span>
          </div>
        </div>

        {/* Right Section: Sign In with Google */}
        <div className="flex items-center gap-3 shrink-0">
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
};

export default Header;
