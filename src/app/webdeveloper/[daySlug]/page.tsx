import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPracticalLessonBySlug, PRACTICAL_LESSONS } from "@/data/bcaPracticalData";
import BcaPracticalLessonClient from "@/app/bca/practical/[daySlug]/BcaPracticalLessonClient";
import Header from "@/components/Header";

interface PageProps {
  params: Promise<{
    daySlug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { daySlug } = await params;
  const lesson = getPracticalLessonBySlug(daySlug);

  if (!lesson) {
    return {
      title: "Practical Lesson Not Found | Full Stack Web Development | NextSem",
    };
  }

  return {
    title: `Day ${lesson.day}: ${lesson.title} | Full Stack Web Development | NextSem Academy`,
    description: lesson.concept.overview,
    keywords: [
      `webdeveloper day ${lesson.day}`,
      `day ${lesson.day} full stack web development`,
      lesson.title,
      lesson.category,
      "full stack coding lab",
      "nextsem academy practicals"
    ],
    openGraph: {
      title: `Day ${lesson.day}: ${lesson.title} — Full Stack Web Development | NextSem Academy`,
      description: lesson.concept.overview,
      url: `https://nextsem.online/webdeveloper/${lesson.slug}`,
      siteName: "NextSem Academy",
      type: "article",
    },
    alternates: {
      canonical: `https://nextsem.online/webdeveloper/${lesson.slug}`,
    },
  };
}

export function generateStaticParams() {
  return PRACTICAL_LESSONS.map((lesson) => ({
    daySlug: lesson.slug,
  }));
}

export default async function WebDeveloperLessonPage({ params }: PageProps) {
  const { daySlug } = await params;
  const lesson = getPracticalLessonBySlug(daySlug);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#111216] text-white flex flex-col">
      <Header />
      <main className="flex-1">
        <BcaPracticalLessonClient lesson={lesson} />
      </main>
    </div>
  );
}
