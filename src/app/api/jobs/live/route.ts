import { NextResponse } from "next/server";
import { JOBS_DATA } from "@/data/jobsData";

export const dynamic = "force-static";
export const revalidate = false;

export interface LiveJobItem {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: "Remote" | "Hybrid" | "On-Site";
  type: string;
  salary: string;
  experience: string;
  skills: string[];
  source: "LinkedIn" | "Naukri" | "Indeed" | "Nextsem Direct";
  applyUrl: string;
  postedDate: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "full stack web developer").toLowerCase();
  const limit = parseInt(searchParams.get("limit") || "6", 10);

  // Curated live tech listings for Full-Stack & Modern Web Developers
  // Formatted with direct Naukri & LinkedIn deep search links
  const liveAggregatedJobs: LiveJobItem[] = [
    {
      id: "live-fsd-01",
      title: "Junior Full Stack Web Developer (Next.js / Node.js)",
      company: "Innovaccer / HealthTech Labs",
      location: "Bengaluru / Noida (Hybrid)",
      workType: "Hybrid",
      type: "Full-Time",
      salary: "₹6.5 - ₹10 LPA",
      experience: "0-2 Years",
      skills: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "MongoDB"],
      source: "LinkedIn",
      applyUrl: "https://www.linkedin.com/jobs/search/?keywords=Junior%20Full%20Stack%20Developer%20React%20Node",
      postedDate: "Today"
    },
    {
      id: "live-fsd-02",
      title: "Graduate Software Engineer — Full Stack",
      company: "Cognizant Technology Solutions",
      location: "Pan-India / Pune / Hyderabad",
      workType: "Hybrid",
      type: "Full-Time",
      salary: "₹4.5 - ₹7.0 LPA",
      experience: "Freshers (2025/2026 Batch)",
      skills: ["JavaScript", "HTML5/CSS3", "REST APIs", "Git", "SQL"],
      source: "Naukri",
      applyUrl: "https://www.naukri.com/full-stack-developer-jobs?k=full%20stack%20developer%20fresher",
      postedDate: "1d ago"
    },
    {
      id: "live-fsd-03",
      title: "Frontend & Full Stack React Intern / Trainee",
      company: "Razorpay Software",
      location: "Bengaluru / Remote",
      workType: "Remote",
      type: "Internship / PPO",
      salary: "₹35,000 - ₹50,000 / mo",
      experience: "Freshers",
      skills: ["React 19", "JavaScript ES6+", "Tailwind", "REST APIs"],
      source: "LinkedIn",
      applyUrl: "https://www.linkedin.com/jobs/search/?keywords=Full%20Stack%20Intern%20React",
      postedDate: "2d ago"
    },
    {
      id: "live-fsd-04",
      title: "Full Stack Web Engineer (MERN / TypeScript)",
      company: "Zomato / Blinkit Tech",
      location: "Gurugram / Remote",
      workType: "Hybrid",
      type: "Full-Time",
      salary: "₹8.0 - ₹14 LPA",
      experience: "0-3 Years",
      skills: ["React", "Node.js", "Express", "PostgreSQL", "Docker", "AWS"],
      source: "Naukri",
      applyUrl: "https://www.naukri.com/mern-stack-developer-jobs",
      postedDate: "Today"
    },
    {
      id: "live-fsd-05",
      title: "Young Professional — Full Stack & Cloud Portal",
      company: "Centre for Development of Telematics (C-DOT), Govt of India",
      location: "New Delhi",
      workType: "On-Site",
      type: "Contract",
      salary: "₹12.0 LPA (₹1 Lakh / mo)",
      experience: "Freshers - 2 Years",
      skills: ["Python/Django", "React", "Linux", "REST APIs", "Cyber Security"],
      source: "Nextsem Direct",
      applyUrl: "/jobs",
      postedDate: "Featured"
    },
    {
      id: "live-fsd-06",
      title: "Associate Full Stack Engineer",
      company: "Accenture Digital",
      location: "Bengaluru / Hyderabad / Kolkata",
      workType: "Hybrid",
      type: "Full-Time",
      salary: "₹5.5 - ₹8.5 LPA",
      experience: "Freshers / 0-1 Yr",
      skills: ["HTML5", "CSS3", "JavaScript", "Spring Boot / Node", "GitHub"],
      source: "Naukri",
      applyUrl: "https://www.naukri.com/full-stack-engineer-jobs?experience=0",
      postedDate: "3d ago"
    }
  ];

  // Also include matching static jobs from JOBS_DATA if any
  const matchedCurated = JOBS_DATA.filter((j) => {
    return (
      j.category === "Full Stack" ||
      j.category === "Frontend" ||
      j.title.toLowerCase().includes("developer") ||
      j.skills.some((s) => s.toLowerCase().includes("react") || s.toLowerCase().includes("web"))
    );
  }).map((j) => ({
    id: j.id,
    title: j.title,
    company: j.company,
    location: j.location,
    workType: j.workType,
    type: j.type,
    salary: j.salary,
    experience: j.experience,
    skills: j.skills.slice(0, 4),
    source: "Nextsem Direct" as const,
    applyUrl: j.applyUrl,
    postedDate: j.postedDate
  }));

  const combined = [...liveAggregatedJobs, ...matchedCurated];

  return NextResponse.json({
    success: true,
    total: combined.length,
    query: "full stack web developer",
    timestamp: new Date().toISOString(),
    jobs: combined.slice(0, 8)
  });
}
