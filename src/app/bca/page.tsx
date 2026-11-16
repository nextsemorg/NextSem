import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to IGNOU BCA Hub...",
  robots: {
    index: false,
    follow: true,
  },
};

export default function BcaRedirectPage() {
  redirect("https://NextSemBCA.web.app/");
}
