import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to Practical Guide...",
  robots: { index: false, follow: true },
};

export default function LegacyBcaPracticalHowItWorksRedirect() {
  redirect("/practical/how-it-works");
}
