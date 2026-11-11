import { redirect } from "next/navigation";

export default function SchoolPage() {
  // Direct gateway to the official StudyGuide by Nextsem (NCERT & NIOS Hub)
  redirect("https://nextsem-ncert-2403.web.app/");
}
