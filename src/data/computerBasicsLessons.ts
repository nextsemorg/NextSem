export interface ComputerBasicsLesson {
  id: number;
  level: "Level 1 • Hardware" | "Level 2 • System Core" | "Level 3 • 🪟 Windows 11" | "Level 4 • Files & Speed" | "Level 5 • Security & Care";
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: { heading: string; detail: string }[];
  referenceTable: { col1: string; col2: string; col3: string; headers: [string, string, string] }[];
  handsOnSteps: string[];
  quickCheck: { q: string; a: string }[];
}

export const COMPUTER_BASICS_LESSONS: ComputerBasicsLesson[] = [
  {
    id: 1,
    level: "Level 1 • Hardware",
    slug: "computer-hardware-basics",
    title: "Computer Hardware Basics: CPU, RAM, Storage & Ports",
    subtitle: "Understand the physical parts inside and outside your PC before touching any software.",
    summary:
      "Hardware is every physical component of a computer you can see and touch. A PC works fast when its processor (CPU), short-term memory (RAM), and long-term storage (SSD) work together smoothly.",
    keyPoints: [
      {
        heading: "CPU (Central Processing Unit)",
        detail: "The brain of the computer (Intel Core / AMD Ryzen) that executes instructions and calculations.",
      },
      {
        heading: "RAM (Random Access Memory)",
        detail: "Fast temporary workspace used by open apps. Cleared when power turns off (8 GB / 16 GB).",
      },
      {
        heading: "SSD / HDD (Permanent Storage)",
        detail: "Keeps 🪟 Windows 11, apps, photos, and documents even after shutting down. NVMe SSDs are much faster than HDDs.",
      },
      {
        heading: "Input, Output & Ports",
        detail: "Input: Keyboard, Mouse, Mic. Output: Monitor, Speakers, Printer. Ports: USB-A, USB-C, HDMI, 3.5mm Audio, RJ-45 LAN.",
      },
    ],
    referenceTable: [
      {
        headers: ["Component", "Role", "Typical Spec (🪟 Windows 11)"],
        col1: "CPU",
        col2: "Executes programs & OS tasks",
        col3: "Intel Core i3/i5 or AMD Ryzen 3/5+",
      },
      {
        headers: ["Component", "Role", "Typical Spec (🪟 Windows 11)"],
        col1: "RAM",
        col2: "Holds active apps & browser tabs",
        col3: "8 GB minimum (16 GB smooth)",
      },
      {
        headers: ["Component", "Role", "Typical Spec (🪟 Windows 11)"],
        col1: "NVMe SSD",
        col2: "Stores OS & files permanently",
        col3: "256 GB / 512 GB+",
      },
      {
        headers: ["Component", "Role", "Typical Spec (🪟 Windows 11)"],
        col1: "Motherboard & PSU",
        col2: "Connects all parts & supplies power",
        col3: "ATX / Laptop System Board",
      },
    ],
    handsOnSteps: [
      "Press Win + X and open System to inspect your own CPU and installed RAM.",
      "Identify USB-A (rectangular), USB-C (oval reversible), and HDMI ports on your laptop or desktop.",
      "Check whether your C: drive is an SSD or HDD inside Task Manager → Performance.",
    ],
    quickCheck: [
      { q: "Which memory loses its data when power is switched off?", a: "RAM (volatile primary memory)." },
      { q: "Which storage type makes 🪟 Windows 11 boot much faster: HDD or NVMe SSD?", a: "NVMe SSD." },
      { q: "Name two Input devices and two Output devices.", a: "Input: Keyboard, Mouse. Output: Monitor, Printer." },
    ],
  },
  {
    id: 2,
    level: "Level 2 • System Core",
    slug: "how-computer-boots-bios-uefi",
    title: "How a Computer Boots: Hardware → UEFI → Operating System",
    subtitle: "Learn what happens from pressing the power button to seeing the 🪟 Windows 11 lock screen.",
    summary:
      "Hardware alone cannot run apps. Firmware (BIOS/UEFI) tests your hardware at power-on (POST) and hands control to the Operating System (🪟 Windows 11), which manages CPU, RAM, files, and apps.",
    keyPoints: [
      {
        heading: "1. Power-On & POST",
        detail: "The motherboard firmware checks that CPU, RAM, and keyboard are working properly.",
      },
      {
        heading: "2. BIOS / UEFI Firmware",
        detail: "Locates the bootable SSD/USB drive and loads the Windows Boot Manager.",
      },
      {
        heading: "3. Operating System (OS)",
        detail: "🪟 Windows 11 is system software that sits between hardware and user apps (Chrome, VS Code, Word).",
      },
      {
        heading: "4. System vs Application Software",
        detail: "System Software runs the computer (Windows 11, Drivers); Application Software serves the user (Browser, Excel).",
      },
    ],
    referenceTable: [
      {
        headers: ["Layer", "Example", "Function"],
        col1: "Hardware",
        col2: "CPU, RAM, SSD, Monitor",
        col3: "Physical computing power",
      },
      {
        headers: ["Layer", "Example", "Function"],
        col1: "Firmware",
        col2: "UEFI / BIOS",
        col3: "Tests hardware & starts OS",
      },
      {
        headers: ["Layer", "Example", "Function"],
        col1: "Operating System",
        col2: "🪟 Windows 11, Linux, macOS",
        col3: "Manages hardware, memory & UI",
      },
      {
        headers: ["Layer", "Example", "Function"],
        col1: "Applications",
        col2: "Chrome, VS Code, Tally",
        col3: "Helps user perform tasks",
      },
    ],
    handsOnSteps: [
      "Press Win + R, type winver, and press Enter to see your exact 🪟 Windows 11 version.",
      "Open Start → Power → note the difference between Sleep (keeps RAM powered), Restart (fresh boot), and Shut down.",
      "Press Win + Pause/Break (or Settings → System → About) to check 64-bit OS & UEFI status.",
    ],
    quickCheck: [
      { q: "What does POST stand for during startup?", a: "Power-On Self-Test." },
      { q: "Is 🪟 Windows 11 System Software or Application Software?", a: "System Software (Operating System)." },
      { q: "Which button clears stuck background processes cleanly: Sleep or Restart?", a: "Restart." },
    ],
  },
  {
    id: 3,
    level: "Level 3 • 🪟 Windows 11",
    slug: "windows-11-desktop-start-taskbar",
    title: "🪟 Windows 11 Desktop Tour: Start Menu, Taskbar & Snap Layouts",
    subtitle: "Master the main 🪟 Windows 11 workspace so you can switch windows and apps effortlessly.",
    summary:
      "The 🪟 Windows 11 desktop gives you a centered Start Menu, pinned Taskbar apps, System Tray (Wi-Fi, sound, battery, clock), Notification Center, and Snap Layouts for multitasking side-by-side.",
    keyPoints: [
      {
        heading: "Start Menu (Win Key)",
        detail: "Pin your daily apps at the top, view Recommended recent files below, and type immediately to search anything.",
      },
      {
        heading: "Taskbar & System Tray",
        detail: "Bottom bar showing running apps. Right side holds Quick Settings (Wi-Fi, Volume, Brightness) and Clock.",
      },
      {
        heading: "Snap Layouts (Win + Z)",
        detail: "Hover over any window's Maximize button or press Win + Z to snap 2 or 3 apps cleanly side-by-side.",
      },
      {
        heading: "Virtual Desktops (Win + Tab)",
        detail: "Separate Study, Coding, and Personal windows onto clean virtual desktops.",
      },
    ],
    referenceTable: [
      {
        headers: ["UI Area", "Shortcut / Action", "Purpose"],
        col1: "Start Menu",
        col2: "Press Win key",
        col3: "Launch & search apps or files",
      },
      {
        headers: ["UI Area", "Shortcut / Action", "Purpose"],
        col1: "Quick Settings",
        col2: "Win + A",
        col3: "Toggle Wi-Fi, Bluetooth, Brightness",
      },
      {
        headers: ["UI Area", "Shortcut / Action", "Purpose"],
        col1: "Snap Layouts",
        col2: "Win + Z or Win + Arrow",
        col3: "Arrange windows side-by-side",
      },
      {
        headers: ["UI Area", "Shortcut / Action", "Purpose"],
        col1: "Task View",
        col2: "Win + Tab",
        col3: "Switch apps & virtual desktops",
      },
    ],
    handsOnSteps: [
      "Open two apps (e.g. Chrome and Notepad), press Win + Left Arrow on one, and snap the second to the right.",
      "Press Win + A to open Quick Settings and adjust brightness or Wi-Fi.",
      "Right-click the Taskbar → Taskbar settings to customize alignment or hide unused icons.",
    ],
    quickCheck: [
      { q: "Which shortcut opens Snap Layouts directly in 🪟 Windows 11?", a: "Win + Z." },
      { q: "Which shortcut opens Quick Settings (Wi-Fi, Volume, Bluetooth)?", a: "Win + A." },
      { q: "How do you search for an app immediately in 🪟 Windows 11?", a: "Press the Win key and start typing the app name." },
    ],
  },
  {
    id: 4,
    level: "Level 4 • Files & Speed",
    slug: "windows-11-file-explorer-drives",
    title: "File Explorer Mastery: Drives (C:, D:), Folders & Extensions",
    subtitle: "Organize files like a pro and never lose an assignment or download again.",
    summary:
      "File Explorer (Win + E) is your filing cabinet in 🪟 Windows 11. Knowing drives, folder paths, file extensions (.pdf, .docx, .html, .zip), and Recycle Bin rules prevents accidental data loss.",
    keyPoints: [
      {
        heading: "Drives & Standard Folders",
        detail: "C: holds 🪟 Windows 11 and installed programs. Keep personal projects in Documents, Desktop, or a D: drive.",
      },
      {
        heading: "File Extensions Matter",
        detail: ".pdf (books), .docx (Word), .xlsx (Excel), .html (web pages), .zip (compressed archive), .exe (Windows installer).",
      },
      {
        heading: "Copy, Move, Rename & Delete",
        detail: "Ctrl+C (Copy), Ctrl+X (Cut/Move), Ctrl+V (Paste), F2 (Rename), Delete (Recycle Bin), Shift+Delete (Permanent).",
      },
      {
        heading: "Show File Extensions",
        detail: "In File Explorer click View → Show → File name extensions so you can spot fake/unsafe files.",
      },
    ],
    referenceTable: [
      {
        headers: ["Action", "Shortcut", "Result"],
        col1: "Open File Explorer",
        col2: "Win + E",
        col3: "Opens Quick Access & Drives",
      },
      {
        headers: ["Action", "Shortcut", "Result"],
        col1: "New Folder",
        col2: "Ctrl + Shift + N",
        col3: "Creates folder in current directory",
      },
      {
        headers: ["Action", "Shortcut", "Result"],
        col1: "Rename Selected File",
        col2: "F2",
        col3: "Edits file name safely",
      },
      {
        headers: ["Action", "Shortcut", "Result"],
        col1: "Permanent Delete",
        col2: "Shift + Delete",
        col3: "Bypasses Recycle Bin (careful!)",
      },
    ],
    handsOnSteps: [
      "Press Win + E, click View → Show → File name extensions to turn extensions ON.",
      "Open Documents, press Ctrl + Shift + N, and create a folder named NextSem-Practice.",
      "Practice selecting a file, pressing F2 to rename it, and pressing Ctrl + Z to undo.",
    ],
    quickCheck: [
      { q: "Which shortcut creates a New Folder inside File Explorer?", a: "Ctrl + Shift + N." },
      { q: "What is the difference between Delete and Shift + Delete?", a: "Delete moves to Recycle Bin; Shift + Delete deletes permanently." },
      { q: "Which drive usually stores 🪟 Windows 11 system files?", a: "Local Disk (C:)." },
    ],
  },
  {
    id: 5,
    level: "Level 4 • Files & Speed",
    slug: "windows-11-keyboard-shortcuts",
    title: "Essential 🪟 Windows 11 Keyboard Shortcuts for 3x Speed",
    subtitle: "Stop hunting with the mouse — use the 10 daily shortcuts every operator knows.",
    summary:
      "Keyboard shortcuts save hours every week. Mastering clipboard history, screenshot snipping, window switching, and instant lock makes operating a 🪟 Windows 11 PC effortless.",
    keyPoints: [
      {
        heading: "Clipboard History (Win + V)",
        detail: "Copy multiple items and pick any recent text/image from your clipboard history.",
      },
      {
        heading: "Snipping Tool (Win + Shift + S)",
        detail: "Capture any region, window, or full screen directly to your clipboard.",
      },
      {
        heading: "App Switching & Minimize All",
        detail: "Alt + Tab cycles open apps; Win + D minimizes/restores all windows to show Desktop.",
      },
      {
        heading: "Lock PC Instantly (Win + L)",
        detail: "Always lock your screen with Win + L whenever stepping away from your desk.",
      },
    ],
    referenceTable: [
      {
        headers: ["Shortcut", "Feature", "When to Use"],
        col1: "Win + V",
        col2: "Clipboard History",
        col3: "Paste from last 25 copied items",
      },
      {
        headers: ["Shortcut", "Feature", "When to Use"],
        col1: "Win + Shift + S",
        col2: "Screen Snip",
        col3: "Take clean partial screenshots",
      },
      {
        headers: ["Shortcut", "Feature", "When to Use"],
        col1: "Alt + Tab",
        col2: "Switch Windows",
        col3: "Jump between Browser & Notes",
      },
      {
        headers: ["Shortcut", "Feature", "When to Use"],
        col1: "Win + L",
        col2: "Lock Screen",
        col3: "Secure PC before leaving",
      },
    ],
    handsOnSteps: [
      "Copy two different sentences with Ctrl + C, then press Win + V and turn ON Clipboard History.",
      "Press Win + Shift + S and snip a small region of your screen.",
      "Press Win + D to reveal the Desktop, then press Win + D again to bring everything back.",
    ],
    quickCheck: [
      { q: "Which shortcut opens Clipboard History in 🪟 Windows 11?", a: "Win + V." },
      { q: "Which shortcut opens the partial screenshot snipping tool?", a: "Win + Shift + S." },
      { q: "Which shortcut locks your PC immediately?", a: "Win + L." },
    ],
  },
  {
    id: 6,
    level: "Level 3 • 🪟 Windows 11",
    slug: "windows-11-settings-installing-apps",
    title: "Settings, Display, Wi-Fi & Safe App Installation",
    subtitle: "Configure 🪟 Windows 11 cleanly and install software without malware or bloatware.",
    summary:
      "Use Settings (Win + I) to control Wi-Fi, Bluetooth, Display scaling, Night Light, and Default Apps. Install programs safely only from Microsoft Store, official vendor sites, or Windows Package Manager (winget).",
    keyPoints: [
      {
        heading: "Settings App (Win + I)",
        detail: "Central hub for System (Display, Sound, Storage), Bluetooth & devices, Network & internet, and Apps.",
      },
      {
        heading: "Safe Software Sources",
        detail: "Never download cracked .exe files. Use Microsoft Store, official websites, or winget in Windows Terminal.",
      },
      {
        heading: "Uninstalling Apps Cleanly",
        detail: "Go to Settings → Apps → Installed apps → ⋯ → Uninstall to remove unwanted programs cleanly.",
      },
      {
        heading: "Display & Eye Comfort",
        detail: "Enable Night light under Settings → System → Display for late-evening study sessions.",
      },
    ],
    referenceTable: [
      {
        headers: ["Setting / Tool", "How to Open", "What It Controls"],
        col1: "Windows Settings",
        col2: "Win + I",
        col3: "Display, Wi-Fi, Sound, Apps, Updates",
      },
      {
        headers: ["Setting / Tool", "How to Open", "What It Controls"],
        col1: "Installed Apps",
        col2: "Settings → Apps",
        col3: "View size & uninstall programs",
      },
      {
        headers: ["Setting / Tool", "How to Open", "What It Controls"],
        col1: "Windows Terminal",
        col2: "Win + X → Terminal",
        col3: "Run winget install / CLI tools",
      },
    ],
    handsOnSteps: [
      "Press Win + I to open Settings and inspect System → Display (Resolution & Scale %).",
      "Check Apps → Startup and disable heavy apps you don't need at boot.",
      "Open Windows Terminal (Win + X) and run: winget --version",
    ],
    quickCheck: [
      { q: "Which shortcut opens 🪟 Windows 11 Settings?", a: "Win + I." },
      { q: "Where can you disable unnecessary apps that auto-start when Windows boots?", a: "Settings → Apps → Startup (or Task Manager → Startup apps)." },
      { q: "Name two safe ways to install apps on 🪟 Windows 11.", a: "Microsoft Store or official winget / vendor installer." },
    ],
  },
  {
    id: 7,
    level: "Level 5 • Security & Care",
    slug: "windows-11-task-manager-security",
    title: "Task Manager, Windows Security & Keeping Your PC Fast",
    subtitle: "Troubleshoot frozen apps, protect against malware, and maintain healthy storage.",
    summary:
      "Every skilled 🪟 Windows 11 user knows how to open Task Manager (Ctrl + Shift + Esc) when an app freezes, keep Windows Security + Windows Update active, and maintain at least 15–20% free SSD space.",
    keyPoints: [
      {
        heading: "Task Manager (Ctrl + Shift + Esc)",
        detail: "See CPU, RAM, and Disk usage live. Select a frozen app and click End task to close it safely.",
      },
      {
        heading: "Windows Security (Built-in Antivirus)",
        detail: "Microsoft Defender provides real-time virus & ransomware protection — no heavy third-party antivirus needed.",
      },
      {
        heading: "Windows Update & Backups",
        detail: "Keep 🪟 Windows 11 updated for security patches, and back up important notes to OneDrive or Google Drive.",
      },
      {
        heading: "Storage Sense",
        detail: "Turn ON Storage Sense (Settings → System → Storage) to auto-clean temporary junk files.",
      },
    ],
    referenceTable: [
      {
        headers: ["Tool", "Shortcut / Path", "Use Case"],
        col1: "Task Manager",
        col2: "Ctrl + Shift + Esc",
        col3: "End frozen apps & check CPU/RAM",
      },
      {
        headers: ["Tool", "Shortcut / Path", "Use Case"],
        col1: "Windows Security",
        col2: "Start → Windows Security",
        col3: "Quick virus scan & firewall check",
      },
      {
        headers: ["Tool", "Shortcut / Path", "Use Case"],
        col1: "Storage Sense",
        col2: "Settings → System → Storage",
        col3: "Auto-clean temp files & Recycle Bin",
      },
    ],
    handsOnSteps: [
      "Press Ctrl + Shift + Esc to open Task Manager and check which app uses the most RAM.",
      "Open Start → type Windows Security → run a Quick Scan.",
      "Open Settings → Windows Update and check that your system is up to date.",
    ],
    quickCheck: [
      { q: "Which shortcut opens Task Manager directly?", a: "Ctrl + Shift + Esc." },
      { q: "What is the built-in antivirus in 🪟 Windows 11 called?", a: "Windows Security (Microsoft Defender)." },
      { q: "How much free space should you keep on your C: SSD for smooth speed?", a: "At least 15–20% free space." },
    ],
  },
];

export function getComputerBasicsLessonBySlug(slug: string): ComputerBasicsLesson | undefined {
  return COMPUTER_BASICS_LESSONS.find((l) => l.slug === slug);
}
