export interface BcaStorySlide {
  id: string;
  day: number;
  lessonTitle: string;
  category: "HTML" | "CSS" | "JavaScript" | "React" | "Node" | "Practical";
  timestamp: string;
  caption: string;
  vivaScore?: string;
  githubRepoUrl?: string;
  liveDemoUrl?: string;
  techTags: string[];
  gradientTheme?: string;
  codeSnippetPreview?: string;
  imageThumbnail?: string;
  createdAt?: number;
}

export interface BcaStudentStory {
  id: string;
  userId: string;
  userName: string;
  userHandle: string;
  userAvatar: string | null;
  isVerified?: boolean;
  role: "Student" | "Mentor" | "Lead Developer" | "Peer";
  hasUnseenStories: boolean;
  slides: BcaStorySlide[];
  latestDay: number;
  lastActive: string;
  githubPagesUrl?: string;
}

/**
 * ONLY verified real students with live public GitHub repositories & working GitHub Pages URLs.
 * Fake profiles / stock photos without real published pages have been removed as instructed.
 */
export const INITIAL_COMMUNITY_STORIES: BcaStudentStory[] = [
  {
    id: "story-manoj",
    userId: "manoj-lead",
    userName: "Er. Manoj Kumar",
    userHandle: "manoj_dev",
    userAvatar: "/nextsem-emblem.png",
    isVerified: true,
    role: "Lead Developer",
    hasUnseenStories: true,
    latestDay: 5,
    lastActive: "Active now",
    githubPagesUrl: "https://nextsemorg.github.io/bca-practicals-nextsemorg/",
    slides: [
      {
        id: "slide-m5",
        day: 5,
        lessonTitle: "HTML Forms & Input Elements",
        category: "HTML",
        timestamp: "Active now",
        caption: "Built responsive student registration form with input validation and pushed to GitHub Pages! 🚀 Live and verified.",
        vivaScore: "100% Viva Approved",
        githubRepoUrl: "https://github.com/nextsemorg/bca-practicals-nextsemorg",
        liveDemoUrl: "https://nextsemorg.github.io/bca-practicals-nextsemorg/",
        techTags: ["HTML5", "Forms", "InputValidation", "GitHubPages"],
        gradientTheme: "from-blue-600 via-indigo-600 to-purple-800",
        codeSnippetPreview: `<form action="/submit" method="POST">\n  <label for="enroll">Enrollment No:</label>\n  <input type="text" id="enroll" required pattern="[0-9]{9,10}" />\n  <button type="submit">Submit Record</button>\n</form>`,
        createdAt: Date.now() - 1000 * 60 * 15
      }
    ]
  },
  {
    id: "story-ronak",
    userId: "ronak01-tech",
    userName: "Ronak Sharma",
    userHandle: "ronak01-tech",
    userAvatar: "https://avatars.githubusercontent.com/u/340692369?v=4",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 5,
    lastActive: "Active now",
    githubPagesUrl: "https://nextsemorg.github.io/bca-practical-ronak01-tech/",
    slides: [
      {
        id: "sl-ronak",
        day: 5,
        lessonTitle: "Full Stack Practical & GitHub Pages",
        category: "Practical",
        timestamp: "Active now",
        caption: "Successfully configured GitHub Actions and deployed live BCA practical repo on GitHub Pages!",
        techTags: ["BCA", "GitHubPages", "HTML5"],
        githubRepoUrl: "https://github.com/nextsemorg/bca-practical-ronak01-tech",
        liveDemoUrl: "https://nextsemorg.github.io/bca-practical-ronak01-tech/",
        createdAt: Date.now() - 1000 * 60 * 20
      }
    ]
  }
];

export function getStoryDisplayName(name: string): string {
  if (!name) return "Student";
  const clean = name.trim();
  if (/^er\.\s+/i.test(clean)) {
    const parts = clean.split(/\s+/);
    return parts.length > 1 ? `Er. ${parts[1]}` : clean;
  }
  return clean.split(/\s+/)[0];
}

export function getLessonTitleByDay(day: number): string {
  const titles: Record<number, string> = {
    1: "HTML Setup & First Webpage",
    2: "HTML Headings, Paragraphs & Text Formatting",
    3: "HTML Links and Images",
    4: "HTML Semantic Elements & Page Structure",
    5: "HTML Forms & Input Elements",
    6: "HTML Tables & Structured Data",
    7: "HTML Media: Audio and Video",
    8: "HTML Canvas & SVG Introduction",
    9: "HTML Best Practices & Accessibility",
    10: "Milestone: Personal Portfolio in HTML",
    11: "CSS Introduction, Syntax & Selectors",
    12: "CSS Colors, Backgrounds & Typography",
    13: "CSS Box Model: Margin, Border, Padding",
    14: "CSS Display, Visibility & Overflow",
    15: "CSS Positioning: Relative, Absolute, Fixed",
    16: "CSS Flexbox Fundamentals",
    17: "CSS Flexbox Advanced Layouts",
    18: "CSS Grid Fundamentals",
    19: "CSS Grid Template Areas & Responsive Layout",
    20: "Milestone: Responsive Multi-Page Portfolio",
    21: "JavaScript Introduction & Variables",
    22: "JS Data Types & Operators",
    23: "JS Control Flow: If/Else & Switch",
    24: "JS Loops: For, While & Do-While",
    25: "JS Functions & Arrow Syntax",
    26: "JS DOM Selection & Manipulation",
    27: "JS Event Handling & Form Validation",
    28: "JS Promises & Fetch API",
    29: "JS Async/Await & Error Handling",
    30: "Milestone: Interactive JavaScript Web App"
  };
  return titles[day] || `Day ${day} Practical Lab`;
}

export function getUserInitials(name: string): string {
  if (!name) return "NS";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function getAvatarGradient(name: string): string {
  const gradients = [
    "bg-gradient-to-tr from-rose-500 to-amber-500",
    "bg-gradient-to-tr from-cyan-500 to-blue-600",
    "bg-gradient-to-tr from-emerald-500 to-teal-700",
    "bg-gradient-to-tr from-purple-600 to-indigo-600",
    "bg-gradient-to-tr from-amber-500 to-orange-600",
    "bg-gradient-to-tr from-pink-500 to-rose-600"
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

export function formatTimeAgo(time: number | string): string {
  const ts = typeof time === "string" ? new Date(time).getTime() : time;
  if (!ts || isNaN(ts)) return "Active recently";
  const diffSec = Math.floor((Date.now() - ts) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h ago`;
  return `${Math.floor(diffHour / 24)}d ago`;
}
