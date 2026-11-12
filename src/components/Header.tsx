"use client";

import React, { useState, useEffect } from 'react';
import NextsemLogoAnimation from './NextsemLogoAnimation';
import HeaderAuthButton from './HeaderAuthButton';

const Header = () => {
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
      className={`sticky top-0 z-50 bg-[#111216]/95 backdrop-blur-md text-white py-2.5 px-3 sm:px-6 md:px-8 border-b border-slate-800 shadow-sm transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

        {/* 1. Left Side: Brand Logo (Always shrink-0) */}
        <div className="shrink-0 flex items-center">
          <NextsemLogoAnimation mode="header" href="/" />
        </div>

        {/* 2. Exact Center: Centered Badge with Auto-Adjusting Responsive Text Size */}
        <div className="flex-1 flex items-center justify-center min-w-0 px-1 sm:px-3">
          <div className="inline-flex items-center justify-center py-1 px-3 sm:px-4 rounded-full bg-slate-900/90 border border-slate-800 shadow-inner max-w-full">
            <span className="text-[10px] min-[400px]:text-[11px] sm:text-xs md:text-sm font-extrabold text-[#04AA6D] tracking-wider uppercase font-mono leading-none whitespace-nowrap truncate">
              FULL STACK WEB DEVELOPMENT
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
