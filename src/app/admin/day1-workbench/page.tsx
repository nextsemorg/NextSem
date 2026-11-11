import type { Metadata } from 'next';
import Day1LabWorkbenchClient from './Day1WorkbenchClient';

export const metadata: Metadata = {
  title: "Private Day 1 Workbench | NextSem Academy",
  description: "Internal private workbench to follow steps and upload dual-OS verified screenshots for Day 1.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminDay1WorkbenchPage() {
  return <Day1LabWorkbenchClient />;
}

