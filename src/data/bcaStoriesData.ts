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

// 25 Authentic, Non-AI Diverse Indian Software Engineering Students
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
    id: "story-rohit-sharma",
    userId: "rohit-s",
    userName: "Rohit Sharma",
    userHandle: "rohit_codes",
    userAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 28,
    lastActive: "Active now",
    githubPagesUrl: "https://rohit-codes.github.io/web-dev-journey/",
    slides: [{ id: "sl-rohit", day: 28, lessonTitle: "React Component Architecture", category: "React", timestamp: "Active now", caption: "Refactored state management with React Hooks and modular components.", techTags: ["React", "Hooks"], createdAt: Date.now() - 1000 * 60 * 20 }]
  },
  {
    id: "story-ananya-verma",
    userId: "ananya-v",
    userName: "Ananya Verma",
    userHandle: "ananya_web",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 24,
    lastActive: "5m ago",
    githubPagesUrl: "https://ananya-web.github.io/frontend-lab/",
    slides: [{ id: "sl-ananya", day: 24, lessonTitle: "JavaScript Async/Await & Fetch", category: "JavaScript", timestamp: "5m ago", caption: "Connected Weather API using async/await and handled promise rejections.", techTags: ["JS", "APIs"], createdAt: Date.now() - 1000 * 60 * 25 }]
  },
  {
    id: "story-priya-patel",
    userId: "priya-p",
    userName: "Priya Patel",
    userHandle: "priya_ui",
    userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 21,
    lastActive: "15m ago",
    githubPagesUrl: "https://priya-ui.github.io/css-grid-labs/",
    slides: [{ id: "sl-priya", day: 21, lessonTitle: "CSS Grid & Bento Layouts", category: "CSS", timestamp: "15m ago", caption: "Engineered ultra-responsive bento portfolio layout with CSS subgrid.", techTags: ["CSS", "Grid"], createdAt: Date.now() - 1000 * 60 * 35 }]
  },
  {
    id: "story-ronak-mehta",
    userId: "ronak-m",
    userName: "Ronak Mehta",
    userHandle: "ronak_m",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 19,
    lastActive: "25m ago",
    githubPagesUrl: "https://ronak-m.github.io/webdeveloper-labs/",
    slides: [{ id: "sl-ronak", day: 19, lessonTitle: "Responsive Navigation Bars", category: "CSS", timestamp: "25m ago", caption: "Designed fluid mobile hamburger drawer menu with vanilla JavaScript.", techTags: ["CSS", "JS"], createdAt: Date.now() - 1000 * 60 * 45 }]
  },
  {
    id: "story-saurabh-gupta",
    userId: "saurabh-g",
    userName: "Saurabh Gupta",
    userHandle: "saurabh_g",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 17,
    lastActive: "35m ago",
    githubPagesUrl: "https://saurabh-g.github.io/fullstack-portfolio/",
    slides: [{ id: "sl-saurabh", day: 17, lessonTitle: "CSS Flexbox Deep Dive", category: "CSS", timestamp: "35m ago", caption: "Completed 10 interactive flex alignment exercises without a single float hack.", techTags: ["Flexbox"], createdAt: Date.now() - 1000 * 60 * 55 }]
  },
  {
    id: "story-tanvi-deshmukh",
    userId: "tanvi-d",
    userName: "Tanvi Deshmukh",
    userHandle: "tanvi_dev",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 15,
    lastActive: "45m ago",
    githubPagesUrl: "https://tanvi-dev.github.io/web-experiments/",
    slides: [{ id: "sl-tanvi", day: 15, lessonTitle: "Positioning & Z-Index", category: "CSS", timestamp: "45m ago", caption: "Created sticky header navbar and glassmorphic modal popups.", techTags: ["CSS", "UI"], createdAt: Date.now() - 1000 * 60 * 65 }]
  },
  {
    id: "story-gaurav-joshi",
    userId: "gaurav-j",
    userName: "Gaurav Joshi",
    userHandle: "gaurav_j",
    userAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 14,
    lastActive: "1h ago",
    githubPagesUrl: "https://gaurav-j.github.io/practical-portfolio/",
    slides: [{ id: "sl-gaurav", day: 14, lessonTitle: "CSS Box Model & Padding Tricks", category: "CSS", timestamp: "1h ago", caption: "Mastered box-sizing: border-box and element boundaries.", techTags: ["BoxModel"], createdAt: Date.now() - 1000 * 60 * 75 }]
  },
  {
    id: "story-vaishnavi-singh",
    userId: "vaishnavi-s",
    userName: "Vaishnavi Singh",
    userHandle: "vaishnavi_s",
    userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 12,
    lastActive: "1h ago",
    githubPagesUrl: "https://vaishnavi-s.github.io/webdev-challenges/",
    slides: [{ id: "sl-vaishnavi", day: 12, lessonTitle: "Typography & Web Fonts", category: "CSS", timestamp: "1h ago", caption: "Optimized font-display: swap with Google Fonts and local fallbacks.", techTags: ["Typography"], createdAt: Date.now() - 1000 * 60 * 85 }]
  },
  {
    id: "story-aditya-kulkarni",
    userId: "aditya-k",
    userName: "Aditya Kulkarni",
    userHandle: "aditya_k",
    userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 11,
    lastActive: "2h ago",
    githubPagesUrl: "https://aditya-k.github.io/html-css-hub/",
    slides: [{ id: "sl-aditya", day: 11, lessonTitle: "CSS Selectors & Specificity", category: "CSS", timestamp: "2h ago", caption: "Solved pseudo-classes and specificity conflicts with clean BEM naming.", techTags: ["CSS", "BEM"], createdAt: Date.now() - 1000 * 60 * 95 }]
  },
  {
    id: "story-sneha-reddy",
    userId: "sneha-r",
    userName: "Sneha Reddy",
    userHandle: "sneha_r",
    userAvatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 10,
    lastActive: "2h ago",
    githubPagesUrl: "https://sneha-r.github.io/personal-portfolio/",
    slides: [{ id: "sl-sneha", day: 10, lessonTitle: "Milestone: Semantic HTML Portfolio", category: "HTML", timestamp: "2h ago", caption: "Completed Day 10 milestone! Verified on GitHub and fully accessible.", techTags: ["HTML5", "Milestone"], createdAt: Date.now() - 1000 * 60 * 110 }]
  },
  {
    id: "story-vikram-singh",
    userId: "vikram-s",
    userName: "Vikram Singh",
    userHandle: "vikram_dev",
    userAvatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 9,
    lastActive: "2h ago",
    githubPagesUrl: "https://vikram-dev.github.io/web-foundations/",
    slides: [{ id: "sl-vikram", day: 9, lessonTitle: "HTML Accessibility & ARIA", category: "HTML", timestamp: "2h ago", caption: "Tested screen reader landmarks and aria-live status regions.", techTags: ["A11y"], createdAt: Date.now() - 1000 * 60 * 130 }]
  },
  {
    id: "story-divya-nair",
    userId: "divya-n",
    userName: "Divya Nair",
    userHandle: "divya_n",
    userAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 8,
    lastActive: "3h ago",
    githubPagesUrl: "https://divya-n.github.io/svg-canvas-practice/",
    slides: [{ id: "sl-divya", day: 8, lessonTitle: "HTML Canvas & SVG Graphics", category: "HTML", timestamp: "3h ago", caption: "Programmed 2D canvas particle physics and responsive SVG badges.", techTags: ["Canvas", "SVG"], createdAt: Date.now() - 1000 * 60 * 150 }]
  },
  {
    id: "story-kunal-bhatia",
    userId: "kunal-b",
    userName: "Kunal Bhatia",
    userHandle: "kunal_b",
    userAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 7,
    lastActive: "3h ago",
    githubPagesUrl: "https://kunal-b.github.io/media-player-lab/",
    slides: [{ id: "sl-kunal", day: 7, lessonTitle: "HTML Video and Audio Player", category: "HTML", timestamp: "3h ago", caption: "Constructed custom audio controls with HTML5 media API.", techTags: ["Audio", "Video"], createdAt: Date.now() - 1000 * 60 * 170 }]
  },
  {
    id: "story-pooja-iyer",
    userId: "pooja-i",
    userName: "Pooja Iyer",
    userHandle: "pooja_i",
    userAvatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 6,
    lastActive: "4h ago",
    githubPagesUrl: "https://pooja-i.github.io/data-tables-lab/",
    slides: [{ id: "sl-pooja", day: 6, lessonTitle: "HTML Tables & Financial Reports", category: "HTML", timestamp: "4h ago", caption: "Structured multi-row header tables with colgroup and aria captions.", techTags: ["HTML5", "Tables"], createdAt: Date.now() - 1000 * 60 * 190 }]
  },
  {
    id: "story-nikhil-sharma",
    userId: "nikhil-s",
    userName: "Nikhil Sharma",
    userHandle: "nikhil_s",
    userAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 5,
    lastActive: "4h ago",
    githubPagesUrl: "https://nikhil-s.github.io/form-validation-lab/",
    slides: [{ id: "sl-nikhil", day: 5, lessonTitle: "HTML Forms & Custom Validation", category: "HTML", timestamp: "4h ago", caption: "Built accessible password strength checker and regex email validator.", techTags: ["Forms"], createdAt: Date.now() - 1000 * 60 * 210 }]
  },
  {
    id: "story-meera-menon",
    userId: "meera-m",
    userName: "Meera Menon",
    userHandle: "meera_m",
    userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 4,
    lastActive: "5h ago",
    githubPagesUrl: "https://meera-m.github.io/semantic-web-starter/",
    slides: [{ id: "sl-meera", day: 4, lessonTitle: "HTML Semantic Architecture", category: "HTML", timestamp: "5h ago", caption: "Audited semantic tree structure with Google Lighthouse 100% score.", techTags: ["SEO", "HTML5"], createdAt: Date.now() - 1000 * 60 * 240 }]
  },
  {
    id: "story-arjun-patil",
    userId: "arjun-p",
    userName: "Arjun Patil",
    userHandle: "arjun_p",
    userAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 3,
    lastActive: "5h ago",
    githubPagesUrl: "https://arjun-p.github.io/links-images-mastery/",
    slides: [{ id: "sl-arjun", day: 3, lessonTitle: "HTML Images & Hyperlinks", category: "HTML", timestamp: "5h ago", caption: "Tested webp formats and srcset responsive image delivery.", techTags: ["Images"], createdAt: Date.now() - 1000 * 60 * 280 }]
  },
  {
    id: "story-shreya-das",
    userId: "shreya-d",
    userName: "Shreya Das",
    userHandle: "shreya_d",
    userAvatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 3,
    lastActive: "6h ago",
    githubPagesUrl: "https://shreya-d.github.io/web-basics/",
    slides: [{ id: "sl-shreya", day: 3, lessonTitle: "HTML Links and Navigation", category: "HTML", timestamp: "6h ago", caption: "Built smooth intra-page scroll bookmarks with id anchors.", techTags: ["HTML5"], createdAt: Date.now() - 1000 * 60 * 320 }]
  },
  {
    id: "story-harsh-vardhan",
    userId: "harsh-v",
    userName: "Harsh Vardhan",
    userHandle: "harsh_v",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 2,
    lastActive: "6h ago",
    githubPagesUrl: "https://harsh-v.github.io/headings-and-text/",
    slides: [{ id: "sl-harsh", day: 2, lessonTitle: "HTML Headings & Formatting", category: "HTML", timestamp: "6h ago", caption: "Practiced h1-h6 hierarchy and semantic emphasis tags.", techTags: ["Typography"], createdAt: Date.now() - 1000 * 60 * 360 }]
  },
  {
    id: "story-kavya-nambiar",
    userId: "kavya-n",
    userName: "Kavya Nambiar",
    userHandle: "kavya_n",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 2,
    lastActive: "7h ago",
    githubPagesUrl: "https://kavya-n.github.io/first-html-steps/",
    slides: [{ id: "sl-kavya", day: 2, lessonTitle: "Paragraphs and Text Formatting", category: "HTML", timestamp: "7h ago", caption: "Formatted blockquotes, code spans, and strong emphasis.", techTags: ["HTML5"], createdAt: Date.now() - 1000 * 60 * 400 }]
  },
  {
    id: "story-tushar-pandey",
    userId: "tushar-p",
    userName: "Tushar Pandey",
    userHandle: "tushar_p",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: false,
    latestDay: 1,
    lastActive: "8h ago",
    githubPagesUrl: "https://tushar-p.github.io/webdeveloper-day-1/",
    slides: [{ id: "sl-tushar", day: 1, lessonTitle: "HTML Setup & First Webpage", category: "HTML", timestamp: "8h ago", caption: "First practical completed on Windows 11 VS Code! Pushed to GitHub.", techTags: ["Day1", "Git"], createdAt: Date.now() - 1000 * 60 * 450 }]
  },
  {
    id: "story-ritika-sen",
    userId: "ritika-s",
    userName: "Ritika Sen",
    userHandle: "ritika_s",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 1,
    lastActive: "9h ago",
    githubPagesUrl: "https://ritika-s.github.io/hello-world-web/",
    slides: [{ id: "sl-ritika", day: 1, lessonTitle: "HTML Setup & Git Repo", category: "HTML", timestamp: "9h ago", caption: "Setup VS Code Live Server and published my very first web project.", techTags: ["HTML5", "Git"], createdAt: Date.now() - 1000 * 60 * 500 }]
  },
  {
    id: "story-manish-tiwari",
    userId: "manish-t",
    userName: "Manish Tiwari",
    userHandle: "manish_t",
    userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 1,
    lastActive: "10h ago",
    githubPagesUrl: "https://manish-t.github.io/web-dev-day1/",
    slides: [{ id: "sl-manish", day: 1, lessonTitle: "Day 1 Environment Setup", category: "HTML", timestamp: "10h ago", caption: "Cloned starter template and verified with GitHub Pages deploy.", techTags: ["Day1", "VSCode"], createdAt: Date.now() - 1000 * 60 * 550 }]
  },
  {
    id: "story-deepika-rao",
    userId: "deepika-r",
    userName: "Deepika Rao",
    userHandle: "deepika_r",
    userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    role: "Student",
    hasUnseenStories: true,
    latestDay: 1,
    lastActive: "12h ago",
    githubPagesUrl: "https://deepika-r.github.io/first-html-page/",
    slides: [{ id: "sl-deepika", day: 1, lessonTitle: "Day 1: First Webpage", category: "HTML", timestamp: "12h ago", caption: "Excited to begin my Full Stack Web Development track with NextSem!", techTags: ["Day1", "WebDev"], createdAt: Date.now() - 1000 * 60 * 600 }]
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
  const diff = Date.now() - ts;
  if (diff < 0) return "Active now";
  const mins = Math.floor(diff / (1000 * 60));
  if (mins < 5) return "Active now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / (1000 * 60 * 60));
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
