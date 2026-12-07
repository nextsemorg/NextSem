import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResearchHubClient from "@/components/ResearchHubClient";

export const metadata: Metadata = {
  title: "CS Systems, .NET & C++ Architecture & Open Datasets | Nextsem Academy",
  description:
    "Researcher hub for Computer Science systems internals, C++20 STL, .NET 9 Clean Architecture, ECMA-262/MDN standards, and open benchmark datasets.",
  alternates: { canonical: "https://nextsem.online/research/" }
};

export default function ResearchPage() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50 dark:bg-[#17181c] text-slate-900 dark:text-white">
      <Header />
      <main className="flex-1 flex flex-col w-full">
        <ResearchHubClient />
      </main>
      <Footer />
    </div>
  );
}
