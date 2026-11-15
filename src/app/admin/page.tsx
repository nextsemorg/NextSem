import React from "react";
import AdminDocsViewerClient from "./AdminDocsViewerClient";

export const metadata = {
  title: "Admin Documentation & Strategy Hub | NextSem",
  description: "Unified readable knowledge base for all NextSem documentation, ideas, and roadmaps.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDocsViewerClient />;
}

