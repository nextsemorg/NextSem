import type { Metadata } from "next";
import VbaLessonClient from "./VbaLessonClient";

export const metadata: Metadata = {
  title: "Learn Complete VBA & LibreOffice Macros — Lesson 1 | NextSem",
  description:
    "Step-by-step interactive VBA & LibreOffice Basic (StarBasic) Lesson 1: Record, understand, and run your first macro.",
};

export default function LibreVbaPage() {
  return <VbaLessonClient />;
}
