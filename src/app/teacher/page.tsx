import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TeacherHubClient from "@/components/TeacherHubClient";

export const metadata: Metadata = {
  title: "Teacher Classroom Lab Guides & Printable Syllabus | Nextsem Academy",
  description:
    "Educator hub for BCA, MCA, and B.Tech CSE instructors: printable syllabus overview, zero-login shareable lesson links, and 50-Day classroom coding lab guides.",
  alternates: { canonical: "https://nextsem.online/teacher/" }
};

export default function TeacherPage() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50 dark:bg-[#17181c] text-slate-900 dark:text-white">
      <Header />
      <main className="flex-1 flex flex-col w-full">
        <TeacherHubClient />
      </main>
      <Footer />
    </div>
  );
}
