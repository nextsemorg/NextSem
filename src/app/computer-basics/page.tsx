import type { Metadata } from "next";
import ComputerBasicsHubClient from "./ComputerBasicsHubClient";

export const metadata: Metadata = {
  title: "Computer Basics & Windows 11 A5 Spiral Notebook Course | NextSem",
  description:
    "Step-by-step A5 printable lessons from Computer Hardware (CPU, RAM, SSD) to Windows 11 Operating System mastery, shortcuts, File Explorer, and PC security.",
  alternates: { canonical: "https://nextsem.online/computer-basics" },
};

export default function ComputerBasicsPage() {
  return <ComputerBasicsHubClient />;
}
