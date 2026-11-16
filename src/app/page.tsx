import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SimpleHeroClient from "@/components/SimpleHeroClient";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Full Stack Web Development Course & Roadmap 2026 | HTML, CSS, JavaScript, React 19, Node.js",
  description:
    "Master Full-Stack Web Development from scratch with free interactive labs, HTML5, CSS3, Modern JavaScript ES6+, React 19, Node.js REST APIs, Git workflows, and 50-day hands-on projects verified on your Windows 11 PC.",
  keywords: [
    "full stack web development",
    "full stack web developer roadmap 2026",
    "learn web development from scratch",
    "free full stack developer course",
    "learn html css javascript",
    "react 19 tutorial for beginners",
    "nodejs rest api tutorial",
    "front end developer course free",
    "50 days web development challenge",
    "windows 11 vscode web developer setup",
    "full stack project ideas with source code",
    "git and github workflow for developers"
  ],
  alternates: { canonical: "https://nextsem.online/" },
  openGraph: {
    title: "Full Stack Web Development Course & Roadmap 2026 | HTML, CSS, JavaScript, React, Node.js",
    description:
      "Master Full-Stack Web Development from first principles. Complete free curriculum with React 19, Node.js, and 50-Day live GitHub verified coding labs.",
    url: "https://nextsem.online/",
    type: "website",
    siteName: "Nextsem Academy"
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack Web Development Course & Roadmap 2026",
    description: "Learn HTML, CSS, JavaScript, React 19, and Node.js REST APIs with free interactive labs and real-world projects."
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
