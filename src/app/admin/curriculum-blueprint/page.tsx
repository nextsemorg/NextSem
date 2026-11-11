import type { Metadata } from 'next';
import BlueprintClient from './BlueprintClient';

export const metadata: Metadata = {
  title: "Full Stack Master Curriculum Blueprint | NextSem Academy",
  description: "Internal confidential curriculum blueprint to architect NextSem for Full Stack Web Development training.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminCurriculumBlueprintPage() {
  return <BlueprintClient />;
}

