import React from "react";
import { Metadata } from "next";
import { csharpLessons } from "@/data/csharpLessonsData";
import CsharpLessonClient from "@/components/CsharpLessonClient";

export const metadata: Metadata = {
  title: "C# Tutorial (C# 12 & .NET 8+) | NextSem Academy",
  description:
    "Learn C# programming step-by-step from basics to OOP, LINQ, and .NET 8+ with interactive Try it Yourself examples and exercises.",
  alternates: {
    canonical: "/cs/"
  }
};

export default function CsharpHomePage() {
  return <CsharpLessonClient lesson={csharpLessons[0]} />;
}
