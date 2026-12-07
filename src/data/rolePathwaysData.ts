export interface CompleteTrack {
  id: string;
  name: string;
  shortName: string;
  lessonsCount: string;
  tagline: string;
  href: string;
  hubHref: string;
  sampleTitle: string;
  sampleCode: string;
  sampleOutput: string;
  syllabusFocus: string;
  classroomLab: string;
}

export interface ClassroomLabGuide {
  id: string;
  title: string;
  level: string;
  duration: string;
  summary: string;
  href: string;
  objectives: string[];
}

export interface ResearchArchitectureItem {
  id: string;
  category: "Systems & C++" | ".NET Architecture" | "Web Standards" | "Open Datasets & Tools";
  title: string;
  subtitle: string;
  description: string;
  href: string;
  external?: boolean;
  tags: string[];
}

export const COMPLETE_TRACKS: CompleteTrack[] = [
  {
    id: "html",
    name: "HTML5",
    shortName: "HTML",
    lessonsCount: "104 Lessons",
    tagline: "The language for building web pages from scratch.",
    href: "/html/html-introduction-what-is-html/",
    hubHref: "/html/",
    sampleTitle: "HTML Example",
    sampleCode: `<!DOCTYPE html>
<html>
<body>
  <h1>Hello NextSem!</h1>
  <p>Zero login. Pure learning.</p>
</body>
</html>`,
    sampleOutput: "Hello NextSem! — Zero login. Pure learning.",
    syllabusFocus: "Semantic HTML5, forms, tables, accessibility & pure markup.",
    classroomLab: "Lab 01: Build a semantic multi-section page in Chrome on Windows 11."
  },
  {
    id: "css",
    name: "CSS3",
    shortName: "CSS",
    lessonsCount: "30 Lessons",
    tagline: "The language for styling responsive dark & modern UIs.",
    href: "/css/css-introduction-syntax-selectors/",
    hubHref: "/css/",
    sampleTitle: "CSS Example",
    sampleCode: `body {
  background-color: #17181c;
  color: #ffffff;
}
.btn {
  background: #04AA6D;
}`,
    sampleOutput: "Styled dark #17181c canvas with #04AA6D button.",
    syllabusFocus: "Box model, Flexbox, CSS Grid, responsive breakpoints & themes.",
    classroomLab: "Lab 02: Mobile-first 320px-to-desktop responsive card layout."
  },
  {
    id: "js",
    name: "JavaScript",
    shortName: "JavaScript",
    lessonsCount: "24 Lessons",
    tagline: "The language for programming interactive web apps.",
    href: "/js/javascript-introduction-v8-engine-console/",
    hubHref: "/js/",
    sampleTitle: "JavaScript Example",
    sampleCode: `const greet = (name) => \`Welcome, \${name}!\`;
console.log(greet("Developer"));`,
    sampleOutput: "Welcome, Developer!",
    syllabusFocus: "V8 execution, ES6+ syntax, DOM manipulation, async/await & fetch.",
    classroomLab: "Lab 03: Interactive DOM state & async JSON API consumer."
  },
  {
    id: "cs",
    name: "C# (C-Sharp)",
    shortName: "C#",
    lessonsCount: "49 Lessons",
    tagline: "Modern C# 12 & .NET 8+ step-by-step from basics to LINQ.",
    href: "/cs/cs-intro/",
    hubHref: "/cs/",
    sampleTitle: "C# Example",
    sampleCode: `Console.WriteLine("Hello World!");
int[] nums = [10, 20, 30];
Console.WriteLine($"Sum: {nums.Sum()}");`,
    sampleOutput: "Hello World!\nSum: 60",
    syllabusFocus: "Type system, OOP, records, pattern matching, LINQ & async tasks.",
    classroomLab: "Lab 04: Console data pipeline using LINQ & collection expressions."
  },
  {
    id: "react",
    name: "React 19",
    shortName: "React",
    lessonsCount: "18 Lessons",
    tagline: "Build fast component-driven UIs with modern React hooks.",
    href: "/react/react-introduction-jsx-virtual-dom-setup/",
    hubHref: "/react/",
    sampleTitle: "React Example",
    sampleCode: `export default function Welcome() {
  return <h1>Hello React 19!</h1>;
}`,
    sampleOutput: "Rendered <h1>Hello React 19!</h1>",
    syllabusFocus: "JSX, component composition, hooks, state & client/server boundaries.",
    classroomLab: "Lab 05: Reusable component library with stateful filter controls."
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortName: "Node.js",
    lessonsCount: "18 Lessons",
    tagline: "Build fast JavaScript servers, APIs, and backend tools.",
    href: "/nodejs/nodejs-introduction-event-loop-npm-modules/",
    hubHref: "/nodejs/",
    sampleTitle: "Node.js Example",
    sampleCode: `import http from "node:http";
http.createServer((req, res) => {
  res.end("NextSem API Ready");
}).listen(3000);`,
    sampleOutput: "Server listening on http://localhost:3000",
    syllabusFocus: "Event loop, fs/path/http core modules, REST APIs & npm scripts.",
    classroomLab: "Lab 06: Build a zero-dependency HTTP JSON server on port 3000."
  },
  {
    id: "cpp",
    name: "C++",
    shortName: "C++",
    lessonsCount: "21 Lessons",
    tagline: "High-performance systems programming, pointers & STL.",
    href: "/cpp/learn-cpp-introduction-and-windows-setup/",
    hubHref: "/cpp/",
    sampleTitle: "C++ Example",
    sampleCode: `#include <iostream>
int main() {
  std::cout << "Hello C++!" << std::endl;
  return 0;
}`,
    sampleOutput: "Hello C++!",
    syllabusFocus: "Pointers, references, RAII memory safety, templates & STL containers.",
    classroomLab: "Lab 07: Benchmark vector vs list traversal in MinGW/MSVC."
  },
  {
    id: "cli",
    name: "Windows CLI & CMD",
    shortName: "CLI",
    lessonsCount: "100 Lessons",
    tagline: "Master Windows 11 Command Prompt & developer automation.",
    href: "/cli/introduction-to-command-line-interface-cli-basics/",
    hubHref: "/cli/",
    sampleTitle: "CLI Example",
    sampleCode: `mkdir my-app
cd my-app
dir`,
    sampleOutput: "Directory of C:\\Users\\Dev\\my-app",
    syllabusFocus: "Directory navigation, batch automation, pipes & environment PATH.",
    classroomLab: "Lab 08: Automate project scaffolding via Windows 11 CMD script."
  },
  {
    id: "git",
    name: "Git & GitHub",
    shortName: "Git",
    lessonsCount: "15 Lessons",
    tagline: "Version control, branching, commits & GitHub workflows.",
    href: "/git/download-install-git-windows-11-setup/",
    hubHref: "/git/",
    sampleTitle: "Git Example",
    sampleCode: `git init
git add .
git commit -m "feat: first commit"`,
    sampleOutput: "[main (root-commit)] feat: first commit",
    syllabusFocus: "Commits, branching, merge conflict resolution & pull requests.",
    classroomLab: "Lab 09: Feature branch workflow & GitHub PR submission."
  },
  {
    id: "dotnet",
    name: ".NET 9 Practical Labs",
    shortName: ".NET Labs",
    lessonsCount: "18 Labs",
    tagline: "Hands-on EF Core, Minimal APIs, Blazor & Clean Architecture.",
    href: "/dotnet/",
    hubHref: "/dotnet/",
    sampleTitle: ".NET Minimal API",
    sampleCode: `var app = WebApplication.Create();
app.MapGet("/ping", () => "Pong!");
app.Run();`,
    sampleOutput: "GET /ping -> 200 OK: Pong!",
    syllabusFocus: "Minimal APIs, Entity Framework Core, DI & Clean Architecture.",
    classroomLab: "Lab 10: CRUD Minimal API with EF Core & structured endpoints."
  }
];

export const CLASSROOM_LAB_GUIDES: ClassroomLabGuide[] = [
  {
    id: "50-day-practical",
    title: "50-Day Practical Coding Labs",
    level: "BCA / B.Tech CSE",
    duration: "50 Sessions",
    summary: "Daily hands-on coding tasks with Windows 11 VS Code execution and GitHub verification.",
    href: "/bca/practical/",
    objectives: [
      "Zero-login lab links shareable directly in Google Classroom or WhatsApp",
      "1-to-1 Windows 11 terminal & browser output verification",
      "Structured progression from HTML5 & CLI to full-stack APIs"
    ]
  },
  {
    id: "fullstack-roadmap",
    title: "Full-Stack Web Development Syllabus",
    level: "Semester 1 - 6",
    duration: "374+ Lessons",
    summary: "Complete W3Schools-parity curriculum ordered for college lectures and lab practicals.",
    href: "/full-stack-web-development-roadmap/",
    objectives: [
      "Frontend foundation: HTML5 (104) + CSS3 (30) + JavaScript (24)",
      "Modern stack: React 19 (18) + Node.js (18) + Git (15)",
      "Systems & backend: C# (49) + .NET 9 Labs (18) + C++ (21)"
    ]
  },
  {
    id: "live-playground",
    title: "Live Classroom Code Playground",
    level: "All Levels",
    duration: "Instant Run",
    summary: "Projector-ready interactive HTML/CSS/JS sandbox with zero account setup.",
    href: "/playground/",
    objectives: [
      "Demonstrate live markup & DOM changes during lectures",
      "Works on mobile phones (320px+) and classroom projectors",
      "Switch cleanly between #17181c Dark Mode and Light Mode"
    ]
  }
];

export const RESEARCH_ITEMS: ResearchArchitectureItem[] = [
  {
    id: "cpp-systems",
    category: "Systems & C++",
    title: "C++20 Memory Model, Pointers & STL Internals",
    subtitle: "21 Guided Systems Lessons",
    description: "Deep-dive into stack vs heap allocation, RAII smart pointers, template metaprogramming, and STL container complexity.",
    href: "/cpp/",
    tags: ["C++20", "RAII", "STL", "Systems"]
  },
  {
    id: "dotnet-clean-arch",
    category: ".NET Architecture",
    title: ".NET 9 Clean Architecture & Minimal APIs",
    subtitle: "18 Practical Labs + 49 C# Lessons",
    description: "Reference architecture for Domain-Driven Design, EF Core query optimization, dependency injection, and Kestrel internals.",
    href: "/dotnet/",
    tags: [".NET 9", "C# 12", "EF Core", "Clean Architecture"]
  },
  {
    id: "v8-node-runtime",
    category: "Web Standards",
    title: "V8 Engine, Event Loop & Node.js Runtime",
    subtitle: "JS + Node.js Core Tracks",
    description: "Explore call stack, microtask queues, libuv non-blocking I/O, and ECMA-262 execution contexts.",
    href: "/nodejs/",
    tags: ["V8", "libuv", "Event Loop", "ECMA-262"]
  },
  {
    id: "cli-git-internals",
    category: "Systems & C++",
    title: "Windows 11 CLI Automation & Git Object Graph",
    subtitle: "100 CLI + 15 Git Lessons",
    description: "Process pipelines, environment isolation, Git DAG commits, trees, blobs, and reproducible developer workflows.",
    href: "/cli/",
    tags: ["Windows 11", "CMD", "Git DAG", "Automation"]
  },
  {
    id: "mdn-ecma-specs",
    category: "Web Standards",
    title: "MDN Web Docs & ECMA-262 Language Specification",
    subtitle: "External Official Standards",
    description: "Authoritative browser API specifications, HTML Living Standard, and ECMAScript runtime semantics.",
    href: "https://developer.mozilla.org/",
    external: true,
    tags: ["WHATWG", "W3C", "ECMA-262", "MDN"]
  },
  {
    id: "isocpp-guidelines",
    category: "Systems & C++",
    title: "ISO C++ Core Guidelines & CppReference",
    subtitle: "External Systems Reference",
    description: "Peer-reviewed guidelines for type-safe, resource-safe, zero-overhead C++ systems engineering.",
    href: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
    external: true,
    tags: ["ISO C++", "Core Guidelines", "Zero-Overhead"]
  },
  {
    id: "microsoft-dotnet-arch",
    category: ".NET Architecture",
    title: "Microsoft .NET Architecture Guides",
    subtitle: "External Official E-Books & Docs",
    description: "Official architectural guidance for microservices, cloud-native .NET, gRPC, and ASP.NET Core performance.",
    href: "https://learn.microsoft.com/en-us/dotnet/architecture/",
    external: true,
    tags: ["Microsoft Learn", "Microservices", "ASP.NET Core"]
  },
  {
    id: "open-datasets-uci",
    category: "Open Datasets & Tools",
    title: "UCI Machine Learning & Kaggle Open Datasets",
    subtitle: "Open Research Datasets",
    description: "Curated public benchmark datasets for CS algorithms, systems benchmarking, and reproducible empirical studies.",
    href: "https://archive.ics.uci.edu/",
    external: true,
    tags: ["Open Data", "Benchmarks", "CSV/JSON"]
  },
  {
    id: "papers-with-code",
    category: "Open Datasets & Tools",
    title: "Papers With Code — Open CS Benchmarks",
    subtitle: "Open Research & Implementations",
    description: "Open-access computer science papers paired with reproducible GitHub implementations and evaluation leaderboards.",
    href: "https://paperswithcode.com/",
    external: true,
    tags: ["Open Source", "Benchmarks", "Reproducibility"]
  }
];
