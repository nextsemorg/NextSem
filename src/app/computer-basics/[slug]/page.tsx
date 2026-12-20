import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COMPUTER_BASICS_LESSONS,
  getComputerBasicsLessonBySlug,
} from "@/data/computerBasicsLessons";
import ComputerBasicsLessonClient from "./ComputerBasicsLessonClient";

export function generateStaticParams() {
  return COMPUTER_BASICS_LESSONS.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getComputerBasicsLessonBySlug(slug);
  if (!lesson) return { title: "Lesson Not Found | NextSem" };

  return {
    title: `Lesson ${lesson.id}: ${lesson.title} | A5 Notebook | NextSem`,
    description: lesson.subtitle,
    alternates: { canonical: `https://nextsem.online/computer-basics/${lesson.slug}` },
  };
}

export default async function ComputerBasicsLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getComputerBasicsLessonBySlug(slug);
  if (!lesson) notFound();

  const idx = COMPUTER_BASICS_LESSONS.findIndex((l) => l.slug === slug);
  const prevLesson = idx > 0 ? COMPUTER_BASICS_LESSONS[idx - 1] : null;
  const nextLesson =
    idx < COMPUTER_BASICS_LESSONS.length - 1 ? COMPUTER_BASICS_LESSONS[idx + 1] : null;

  return (
    <ComputerBasicsLessonClient
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
    />
  );
}
