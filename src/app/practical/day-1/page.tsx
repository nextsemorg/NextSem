import type { Metadata } from "next";
import Day1LessonClient from "./Day1LessonClient";

export const metadata: Metadata = {
  title: "Day 1 Lab: Dev Environment & Git Setup (Dual-OS) | NextSem Academy",
  description: "Official interactive laboratory for Day 1: Node.js, Git configuration, and GitHub sync across Windows 11 and Linux Mint.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Day1PracticalPage() {
  return <Day1LessonClient />;
}

