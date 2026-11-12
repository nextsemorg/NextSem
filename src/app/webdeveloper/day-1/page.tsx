import type { Metadata } from "next";
import Day1LessonClient from "@/app/practical/day-1/Day1LessonClient";

export const metadata: Metadata = {
  title: "Day 1: Developer Environment & Git Setup | Full Stack Web Development | NextSem Academy",
  description: "Official interactive laboratory for Day 1: Node.js, Git configuration, and GitHub sync across Windows 11 and Linux Mint.",
  keywords: [
    "full stack web development day 1",
    "webdeveloper day 1",
    "developer environment setup",
    "git setup windows 11",
    "nodejs setup",
    "nextsem web developer roadmap"
  ],
  openGraph: {
    title: "Day 1: Developer Environment & Git Setup | NextSem Academy",
    description: "Launch your Full Stack Web Development journey with Day 1: Node.js, Git & GitHub Setup.",
    url: "https://nextsem.online/webdeveloper/day-1",
    siteName: "NextSem Academy",
    type: "article",
  },
  alternates: {
    canonical: "https://nextsem.online/webdeveloper/day-1",
  },
};

export default function WebDeveloperDay1Page() {
  return <Day1LessonClient />;
}

