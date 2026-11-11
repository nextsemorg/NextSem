"use client";

import React from 'react';
import Link from 'next/link';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#17181c]/95 backdrop-blur-md text-white py-3 px-4 md:px-8 border-b border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Section: Brand Logo & Tagline */}
        <div className="flex items-center gap-6">
          <NextsemLogoAnimation mode="header" href="/" />
          
          {/* Main Nav Links - Clean, Focused, No Clutter */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-300">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg hover:text-[#04AA6D] hover:bg-slate-800/80 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/full-stack-web-development-roadmap"
              className="px-3 py-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors font-bold flex items-center gap-1"
            >
              <span>Full-Stack</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">Track</span>
            </Link>
            <Link
              href="/curriculum"
              className="px-3 py-1.5 rounded-lg hover:text-[#04AA6D] hover:bg-slate-800/80 transition-colors"
            >
              Curriculum
            </Link>
            <Link
              href="/bca"
              className="px-3 py-1.5 rounded-lg text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors font-bold whitespace-nowrap"
            >
              College (BCA/MCA)
            </Link>
            <Link
              href="/bca/practical"
              className="px-3 py-1.5 rounded-lg text-teal-300 hover:text-teal-200 hover:bg-teal-500/10 transition-colors font-bold whitespace-nowrap"
            >
              50-Day Lab
            </Link>
            <Link
              href="/jobs"
              className="px-3 py-1.5 rounded-lg text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 transition-colors font-bold whitespace-nowrap flex items-center gap-1"
            >
              <span>Jobs &amp; Drives</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </Link>
            <Link
              href="/projects"
              className="px-3 py-1.5 rounded-lg hover:text-[#04AA6D] hover:bg-slate-800/80 transition-colors"
            >
              Projects
            </Link>
          </nav>
        </div>

        {/* Right Section: Sign In with Google */}
        <div className="flex items-center gap-3">
          <HeaderAuthButton />
        </div>

      </div>
    </header>
  );
};

export default Header;
