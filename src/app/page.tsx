import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SimpleHeroClient from "@/components/SimpleHeroClient";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nextsem Academy — Full-Stack Web Development, Coding Labs & Tech Jobs",
  description:
    "Free comprehensive coding platform by NextSem Academy covering Full-Stack Web Development, Curated Tech Jobs & Internships, and 50-Day Practical Coding Labs with live GitHub verification.",
  keywords: [
    "nextsem academy",
    "full stack web development",
    "bca practical coding lab",
    "50 days coding lab github verification",
    "tech jobs india",
    "full stack web developer jobs",
    "off campus drives 2026",
    "learn html css javascript react nodejs",
    "windows cmd terminal for developers",
    "visual studio code windows 11 setup guide"
  ],
  alternates: { canonical: "https://nextsem.online/" },
  openGraph: {
    title: "Nextsem Academy — Full-Stack Web Development, Coding Labs & Tech Jobs",
    description:
      "Free comprehensive higher education from Full-Stack Web Development to Curated Tech Jobs, Internships & 50-Day Coding Labs by NextSem Academy.",
    url: "https://nextsem.online/",
    type: "website",
    siteName: "Nextsem Academy"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nextsem Academy — Full-Stack Web Development, Jobs & Coding",
    description: "Free web engineering and placement platform for Full-Stack Developers & 50-Day Coding Labs with live GitHub verification by NextSem Academy."
  }
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Nextsem Academy",
    "url": "https://nextsem.online",
    "description":
      "Free comprehensive higher education platform covering University Degrees (BCA, MCA, B.Tech CSE), Curated Tech Jobs & Internships, and 50-Day Practical Coding Labs with live GitHub verification.",
    "isAccessibleForFree": true,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Higher Education & Tech Placement Continuum",
      "itemListElement": [
        {
          "@type": "Course",
          "name": "College Education Hub (BCA, MCA & B.Tech)",
          "description": "University Degree curriculum covering BCA Semesters 1 to 6, C, C++, Data Structures, DBMS, Java, Operating Systems & exam question banks."
        },
        {
          "@type": "Course",
          "name": "Tech Jobs & Internships Hub",
          "description": "Curated off-campus hiring drives (TCS, Accenture, C-DOT, Wipro), paid internships, and central government IT notifications with downloadable circular PDFs."
        },
        {
          "@type": "Course",
          "name": "50-Day Practical Coding Lab",
          "description": "Hands-on guided programming labs with live Windows 11 VS Code execution and automated GitHub API push verification to unlock daily lessons."
        },
        {
          "@type": "Course",
          "name": "Full-Stack Web Development Track",
          "description": "299+ Free visual lessons on HTML5, Modern CSS3, JavaScript ES6+, React 19, Node.js REST APIs, and Windows 11 CLI automation by NextSem Academy."
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex-1 flex flex-col min-h-screen bg-[#0d0e12] text-white">
        <Header />
        <main className="flex-1 flex flex-col w-full">
          <SimpleHeroClient />
        </main>
        <Footer />
      </div>
    </>
  );
}
