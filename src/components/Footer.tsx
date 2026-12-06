import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#111216] border-t border-slate-200 dark:border-slate-800 py-8 px-4 text-center text-xs text-slate-600 dark:text-slate-400 font-medium w-full mt-auto transition-colors">
      <div className="max-w-[1200px] mx-auto space-y-3">
        <p className="text-[#0f172a] dark:text-white font-bold uppercase tracking-wider text-xs sm:text-sm">
          Nextsem Academy • Complete Free Dev Curriculum
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold py-2 border-b border-slate-200 dark:border-slate-800/80">
          <span className="text-slate-600 dark:text-slate-400 uppercase tracking-widest text-[10px] font-bold">Ecosystem Portals:</span>
          <a
            href="https://bca.nextsem.online"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 rounded-lg border border-blue-500/30 transition-all font-mono text-[11px]"
          >
            🎓 IGNOU BCA Textbooks & Notes
          </a>
          <a
            href="https://ncert.nextsem.online"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 rounded-lg border border-emerald-500/30 transition-all font-mono text-[11px]"
          >
            📚 NCERT Classes 1-12 Books & Worksheets
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-semibold pt-1">
          <Link href="/privacy" className="text-slate-600 dark:text-slate-400 hover:text-[#04AA6D] hover:underline transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-slate-600 dark:text-slate-400 hover:text-[#04AA6D] hover:underline transition-colors">
            Terms of Service
          </Link>
          <Link href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-[#04AA6D] hover:underline transition-colors">
            Contact Support
          </Link>
          <Link href="/about" className="text-slate-600 dark:text-slate-400 hover:text-[#04AA6D] hover:underline transition-colors">
            About Us
          </Link>
          <Link href="/disclaimer" className="text-slate-600 dark:text-slate-400 hover:text-[#04AA6D] hover:underline transition-colors">
            Disclaimer
          </Link>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#04AA6D] hover:text-[#039861] hover:underline font-bold transition-colors"
          >
            XML Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}

