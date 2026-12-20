import { redirect } from "next/navigation";
import { PRACTICAL_LESSONS } from "@/data/bcaPracticalData";

export function generateStaticParams() {
  return PRACTICAL_LESSONS.map((lesson) => ({
    daySlug: lesson.slug,
  }));
}

export default async function LegacyBcaPracticalLessonRedirect({
  params,
}: {
  params: Promise<{ daySlug: string }>;
}) {
  const { daySlug } = await params;
  redirect(`/practical/${daySlug}`);
}
