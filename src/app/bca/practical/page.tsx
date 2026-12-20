import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to NextSem Practical Portal...",
  robots: { index: false, follow: true },
};

export default function LegacyBcaPracticalRedirect() {
  redirect("/practical");
}
