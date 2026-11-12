/**
 * NextSem Academy - Full-Stack Web Development Roadmap Auditor
 * Scans the codebase against the official 10-Milestone Roadmap at https://nextsem.online/full-stack-web-development-roadmap/
 * Run via: node scripts/audit-fullstack-progress.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const ROADMAP_MILESTONES = [
  {
    step: "01",
    title: "Developer Environment & Terminal Mastery",
    phase: "Core Foundation",
    repo: "nextsemorg/nextsem-cli",
    localRepoPath: path.resolve(rootDir, "../nextsem-cli"),
    targetRoutes: ["/cli", "/terminal-fast-track", "/admin/day-1"],
    requiredFiles: [
      "src/app/cli/page.tsx",
      "src/app/terminal-fast-track/page.tsx",
      "src/data/cliLessonsData.ts"
    ],
    skills: ["Windows 11 CMD", "CLI Navigation", "PATH Variables", "NPM Ecosystem", "Batch Scripting"]
  },
  {
    step: "02",
    title: "Semantic Web Architecture & HTML5",
    phase: "Core Foundation",
    repo: "nextsemorg/nextsem-html",
    localRepoPath: path.resolve(rootDir, "../nextsem-html"),
    targetRoutes: ["/html", "/htmldemo"],
    requiredFiles: [
      "src/app/html/page.tsx",
      "src/data/htmlLessonsData.ts"
    ],
    skills: ["HTML5 Standards", "Semantic Markup", "Form Handling", "SEO Basics", "Accessibility (a11y)"]
  },
  {
    step: "03",
    title: "Modern Styling, Flexbox, CSS Grid & Responsive UI",
    phase: "Core Foundation",
    repo: "nextsemorg/nextsem-css",
    localRepoPath: path.resolve(rootDir, "../nextsem-css"),
    targetRoutes: ["/css", "/course/projects"],
    requiredFiles: [
      "src/app/css/page.tsx",
      "public/css/tips.json"
    ],
    skills: ["CSS3", "Flexbox", "CSS Grid", "Responsive Design", "Tailwind CSS", "Keyframe Motion"]
  },
  {
    step: "04",
    title: "JavaScript (ES6+) Programming & DOM Logic",
    phase: "Core Foundation",
    repo: "NextSem Core",
    localRepoPath: rootDir,
    targetRoutes: ["/javascript", "/playground"],
    requiredFiles: [
      "src/app/javascript/page.tsx",
      "src/app/playground/page.tsx"
    ],
    skills: ["JavaScript ES6+", "DOM Manipulation", "Async/Await", "Fetch API", "JSON Data", "LocalStorage"]
  },
  {
    step: "05",
    title: "Distributed Version Control with Git & GitHub",
    phase: "Frontend Engineering",
    repo: "nextsemorg/nextsem-cli (git track)",
    localRepoPath: path.resolve(rootDir, "../nextsem-cli"),
    targetRoutes: ["/git", "/git/terminal"],
    requiredFiles: [
      "src/app/git/page.tsx",
      "src/app/git/terminal/page.tsx"
    ],
    skills: ["Git CLI", "GitHub", "Branching", "Merge Conflicts", "Pull Requests", "Commit History"]
  },
  {
    step: "06",
    title: "Component-Driven Frontend with React.js",
    phase: "Frontend Engineering",
    repo: "NextSem Core",
    localRepoPath: rootDir,
    targetRoutes: ["/react", "/curriculum"],
    requiredFiles: [
      "src/app/react/page.tsx",
      "src/app/curriculum/page.tsx"
    ],
    skills: ["React.js", "JSX", "useState", "useEffect", "Custom Hooks", "Context API", "Component Trees"]
  },
  {
    step: "07",
    title: "Production Full Stack Framework: Next.js (App Router)",
    phase: "Frontend Engineering",
    repo: "NextSem Core",
    localRepoPath: rootDir,
    targetRoutes: ["/full-stack-web-development-roadmap", "/admin/curriculum-blueprint"],
    requiredFiles: [
      "src/app/full-stack-web-development-roadmap/page.tsx",
      "src/app/admin/curriculum-blueprint/page.tsx"
    ],
    skills: ["Next.js App Router", "Server Components", "SSR & SSG", "Dynamic Routing", "SEO Optimization"]
  },
  {
    step: "08",
    title: "Backend Server Architecture: Node.js & Express REST APIs",
    phase: "Backend & Data",
    repo: "NextSem Core",
    localRepoPath: rootDir,
    targetRoutes: ["/node", "/nodejs", "/api/jobs/live"],
    requiredFiles: [
      "src/app/node/page.tsx",
      "src/app/api/jobs/live/route.ts"
    ],
    skills: ["Node.js", "Express.js", "REST APIs", "HTTP Protocols", "JWT Authentication", "Middleware", "CORS"]
  },
  {
    step: "09",
    title: "Database Systems & Data Modeling (MongoDB & PostgreSQL)",
    phase: "Backend & Data",
    repo: "NextSem Core",
    localRepoPath: rootDir,
    targetRoutes: ["/bca/practical/dotnet", "/curriculum"],
    requiredFiles: [
      "src/app/curriculum/page.tsx"
    ],
    skills: ["MongoDB", "PostgreSQL", "SQL Queries", "Mongoose / Prisma", "Data Modeling", "CRUD Operations"]
  },
  {
    step: "10",
    title: "Full Stack Capstone Projects & Cloud Deployment",
    phase: "Production & Cloud",
    repo: "NextSem Deployment Hub",
    localRepoPath: rootDir,
    targetRoutes: ["/course/projects", "/jobs", "/winfast11"],
    requiredFiles: [
      "src/app/course/projects/page.tsx",
      "src/app/jobs/page.tsx",
      "firebase.json"
    ],
    skills: ["Full Stack Architecture", "MERN Stack", "Vercel / Firebase", "CI/CD Deployment", "Production Debugging"]
  }
];

function checkFileExists(relPath) {
  const fullPath = path.resolve(rootDir, relPath);
  return fs.existsSync(fullPath);
}

function checkRepoExists(repoPath) {
  return fs.existsSync(repoPath) && fs.existsSync(path.join(repoPath, ".git"));
}

console.log("=".repeat(80));
console.log("  NEXTSEM ACADEMY — FULL STACK WEB DEVELOPMENT ROADMAP PROGRESS AUDITOR");
console.log("  Roadmap Reference: https://nextsem.online/full-stack-web-development-roadmap/");
console.log("=".repeat(80));
console.log("");

let completedCount = 0;
let inProgressCount = 0;
let pendingCount = 0;

const auditReport = ROADMAP_MILESTONES.map((m) => {
  const fileChecks = m.requiredFiles.map((f) => ({
    file: f,
    exists: checkFileExists(f)
  }));
  const repoOk = checkRepoExists(m.localRepoPath);
  const existingFiles = fileChecks.filter((f) => f.exists).length;
  const totalFiles = fileChecks.length;
  const fileScore = existingFiles / totalFiles;

  let status = "PENDING";
  let badge = "⏳ NOT STARTED";

  if (fileScore === 1 && repoOk) {
    status = "COMPLETED";
    badge = "✅ 100% COMPLETED & LIVE";
    completedCount++;
  } else if (fileScore > 0 || repoOk) {
    status = "IN_PROGRESS";
    badge = "🔨 IN PROGRESS (" + Math.round(fileScore * 100) + "%)";
    inProgressCount++;
  } else {
    pendingCount++;
  }

  return {
    ...m,
    status,
    badge,
    fileChecks,
    repoOk
  };
});

auditReport.forEach((m) => {
  console.log(`[Step ${m.step}] ${m.title}`);
  console.log(`  Phase:       ${m.phase}`);
  console.log(`  Status:      ${m.badge}`);
  console.log(`  Repository:  ${m.repo} ${m.repoOk ? "(Local Verified ✅)" : "(Pending Clone ⏳)"}`);
  console.log(`  Routes:      ${m.targetRoutes.join(", ")}`);
  console.log("  Files Check:");
  m.fileChecks.forEach((f) => {
    console.log(`    - [${f.exists ? "x" : " "}] ${f.file}`);
  });
  console.log("-".repeat(80));
});

const total = ROADMAP_MILESTONES.length;
const overallPercent = Math.round((completedCount / total) * 100);

console.log("");
console.log("=".repeat(80));
console.log("  OVERALL ROADMAP PROGRESS SUMMARY");
console.log("=".repeat(80));
console.log(`  Total Milestones:       ${total}`);
console.log(`  Completed (Live):       ${completedCount} / ${total} (${overallPercent}%)`);
console.log(`  In Progress / In App:   ${inProgressCount} / ${total}`);
console.log(`  Pending Expansion:      ${pendingCount} / ${total}`);
console.log("=".repeat(80));
console.log("");

