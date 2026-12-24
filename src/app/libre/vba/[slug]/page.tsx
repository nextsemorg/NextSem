import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VbaLessonClient from "../VbaLessonClient";
import { findVbaLessonBySlug, VBA_LESSONS_META } from "@/data/vbaLessonsMeta";

export function generateStaticParams() {
  return VBA_LESSONS_META.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = findVbaLessonBySlug(slug);
  if (!lesson) return { title: "VBA Lesson | NextSem Academy" };
  return {
    title: `VBA Lesson ${lesson.id}: ${lesson.title} | NextSem Academy`,
    description: `Interactive LibreOffice Basic / VBA Lesson ${lesson.id} (${lesson.title}) with Windows 11 IDE & GitHub Pages deployment.`,
  };
}

export default async function VbaLessonSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = findVbaLessonBySlug(slug);
  if (!lesson) notFound();
  return <VbaLessonClient initialLessonId={lesson.id} />;
}
