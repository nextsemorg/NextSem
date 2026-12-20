import type { Metadata } from "next";
import LibreDocsClient from "./LibreDocsClient";

export const metadata: Metadata = {
  title: "LibreOffice Writer Short Tutorials | NextSem",
  description:
    "Bite-sized, A4-printable LibreOffice Writer tutorials: interface, formatting, styles, Table of Contents, tables, page setup, and PDF export.",
  alternates: { canonical: "https://nextsem.online/libre/writer" },
};

export default function LibreDocsPage() {
  return <LibreDocsClient />;
}
