import React from "react";
import AdminUsersClient from "./AdminUsersClient";

export const metadata = {
  title: "Admin Users Dashboard | NextSem",
  description: "Live directory of all logged-in NextSem learners and their progress.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminUsersPage() {
  return <AdminUsersClient />;
}
