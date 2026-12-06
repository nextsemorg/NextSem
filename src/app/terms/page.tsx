import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Scale } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "Terms & Conditions | Nextsem Academy",
  description: "Read the Nextsem Academy Terms and Conditions to understand your rights and responsibilities when using our platform.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms & Conditions | Nextsem Academy",
    description: "Nextsem Academy's Terms and Conditions cover usage policies, intellectual property rights, and user responsibilities.",
    url: "https://nextsem.online/terms",
  },
  twitter: {
    card: "summary",
    title: "Terms & Conditions | Nextsem Academy",
    description: "Read the terms governing your use of Nextsem Academy.",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#17181c] text-white flex flex-col">
      <Header />

      <div className="flex-1 max-w-3xl mx-auto px-6 pt-12 pb-20 text-left space-y-6 w-full">
        
        <div className="flex items-center gap-2.5 text-blue-400">
          <Scale size={24} />
          <span className="text-xs font-black uppercase tracking-widest">Legal Document</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Terms of Service</h1>
        <p className="text-xs text-slate-400 font-bold">Last Updated: July 1, 2026</p>

        <hr className="border-slate-850" />

        <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
          <p>
            Welcome to Nextsem Academy. These terms and conditions outline the rules and regulations for the use of Nextsem Academy&apos;s Website, located at https://nextsem.online.
          </p>

          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use Nextsem Academy if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h3 className="text-base font-black text-white pt-2">License</h3>
          <p>
            Unless otherwise stated, Nextsem Academy and/or its licensors own the intellectual property rights for all material on Nextsem Academy. All intellectual property rights are reserved. You may access this from Nextsem Academy for your own personal use subjected to restrictions set in these terms and conditions.
          </p>

          <h3 className="text-base font-black text-white pt-2">User Accounts</h3>
          <p>
            When you register an account with us using Google Authentication, you must ensure that your account details remain accurate. You are solely responsible for maintaining the confidentiality of your session tokens and security parameters.
          </p>

          <h3 className="text-base font-black text-white pt-2">Reservation of Rights</h3>
          <p>
            We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request. We also reserve the right to amend these terms and conditions and its linking policy at any time.
          </p>

          <h3 className="text-base font-black text-white pt-2">Disclaimer</h3>
          <p>
            To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nextsem Academy makes no warranties regarding curriculum completeness or job guarantees.
          </p>
        </div>

      </div>
      <Footer />
    </div>
  );
}

