import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { csharpLessons } from "@/data/csharpLessonsData";
import CsharpLessonClient from "@/components/CsharpLessonClient";

export async function generateStaticParams() {
  const params = csharpLessons.map((lesson) => ({
    slug: lesson.slug
  }));
  return [...params, { slug: "index" }];
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = slug ? decodeURIComponent(slug).toLowerCase() : "";
  const lesson =
    csharpLessons.find(
      (l) => l.slug.toLowerCase() === decoded || l.id.toString() === decoded
    ) || (decoded === "index" ? csharpLessons[0] : null);

  if (!lesson) {
    return {
      title: "C# Lesson Not Found | NextSem Academy"
    };
  }

  return {
    title: `${lesson.title} | C# Tutorial | NextSem Academy`,
    description: `${lesson.intro} Learn ${lesson.title} with interactive C# 12 & .NET 8+ examples on NextSem Academy.`,
    alternates: {
      canonical: `/cs/${lesson.slug}/`
    }
  };
}

export default async function CsharpSlugPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = slug ? decodeURIComponent(slug).toLowerCase() : "";
  const lesson =
    csharpLessons.find(
      (l) => l.slug.toLowerCase() === decoded || l.id.toString() === decoded
    ) || (decoded === "index" ? csharpLessons[0] : null);

  if (!lesson) {
    notFound();
  }

  return <CsharpLessonClient lesson={lesson} />;
}
