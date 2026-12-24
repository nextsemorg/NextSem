"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getRedirectResult, onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
  Keyboard,
  Layers,
  Play,
  RotateCcw,
  UploadCloud,
  Zap,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import LibreAppleAuthGate from "@/components/LibreAppleAuthGate";
import LessonFocusToggle from "@/components/LessonFocusToggle";
import MilestoneExeSection from "@/components/MilestoneExeSection";
import Win11BasicIde, { validateStarBasic } from "@/components/Win11BasicIde";
import { getVbaLessonSlug } from "@/data/vbaLessonsMeta";
import {
  loadSavedGitHubConnection,
  saveGitHubConnection,
  saveVbaCodeToGitHubPages,
  signInWithGitHubForPages,
  type GitHubConnection,
} from "@/lib/libreWriterGitHub";

const MACRO_CODE = `Sub FormatHeading()
    oCursor.CharWeight = BOLD
    oCursor.CharHeight = 18
    oCursor.ParaAdjust = CENTER
End Sub`;

const VISUAL_PIPELINE = [
  { id: 1, label: "1. Bold", icon: "B" },
  { id: 2, label: "2. Center", icon: "≡" },
  { id: 3, label: "3. Size 18pt", icon: "Aa" },
  { id: 4, label: "4. Green", icon: "●" },
];

const RECORD_STEPS = [
  {
    id: 1,
    label: "1. Tools → Macros → Record",
    icon: "1",
    img: "/images/libre/macro_step1_tools_menu.jpg",
    caption: "Click Tools → Macros → Record Macro",
  },
  {
    id: 2,
    label: "2. Stop Recording Bar",
    icon: "●",
    img: "/images/libre/macro_step2_stop_recording.jpg",
    caption: "Floating 'Record Macro' bar appears — ready to record your clicks",
  },
  {
    id: 3,
    label: "3. Click Bold + Center",
    icon: "B",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Click Bold (B) + Align Center — LibreOffice watches and records!",
  },
  {
    id: 4,
    label: "4. Stop & Save in Module1",
    icon: "■",
    img: "/images/libre/macro_step4_save_module1.jpg",
    caption: "Click Stop Recording → Save in My Macros → Standard → Module1",
  },
];

const RUN_STEPS = [
  {
    id: 1,
    label: "1. Tools → Macros → Run",
    icon: "1",
    img: "/images/libre/macro_run_step1_menu.jpg",
    caption: "Select your text, then click Tools → Macros → Run Macro...",
  },
  {
    id: 2,
    label: "2. Pick FormatHeading",
    icon: "2",
    img: "/images/libre/macro_run_step2_selector.jpg",
    caption: "Expand My Macros → Standard → Module1 → Select FormatHeading → Click Run",
  },
  {
    id: 3,
    label: "3. Instant Result!",
    icon: "✓",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Done! Your heading is formatted automatically in 1 click.",
  },
];

const SHORTCUT_STEPS = [
  {
    id: 1,
    label: "1. Tools → Customize",
    icon: "1",
    img: "/images/libre/macro_key_step1_customize.jpg",
    caption: "Open Tools → Customize...",
  },
  {
    id: 2,
    label: "2. Set Ctrl+Shift+H",
    icon: "⌘",
    img: "/images/libre/macro_key_step2_keyboard.jpg",
    caption: "Keyboard Tab → Pick Ctrl+Shift+H → Category: FormatHeading → Click Modify",
  },
  {
    id: 3,
    label: "3. Press Keys = Done!",
    icon: "✓",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Now press Ctrl + Shift + H anytime — your macro runs instantly!",
  },
];

const VBA_MODULES: {
  id: string;
  name: string;
  lessons: { id: number; title: string; tag: string }[];
}[] = [
  {
    id: "m1",
    name: "Module 1 • Macro Basics (Zero Code)",
    lessons: [
      { id: 1, title: "What Does a Macro Do?", tag: "Concept" },
      { id: 2, title: "Record Without Writing Code", tag: "GUI Recorder" },
      { id: 3, title: "Run Saved Macro in 1 Click", tag: "Replay" },
      { id: 4, title: "Bind Keyboard Shortcut (Ctrl+Shift+H)", tag: "Shortcut" },
    ],
  },
  {
    id: "m2",
    name: "Module 2 • StarBasic Coding (Win11 IDE)",
    lessons: [
      { id: 5, title: "Peek Inside Macro & MsgBox", tag: "Code + Push" },
      { id: 6, title: "Variables (Dim) & InputBox", tag: "Code + Push" },
      { id: 7, title: "Smart Decisions (If ... Else)", tag: "Code + Push" },
      { id: 8, title: "Repeat Automatically (For ... Next)", tag: "Code + Push" },
    ],
  },
  {
    id: "m3",
    name: "Module 3 • Writer Automation & Capstone",
    lessons: [
      { id: 9, title: "Write to Document (ThisComponent)", tag: "Code + Push" },
      { id: 10, title: "Capstone: Auto Certificate Macro", tag: "Code + Push" },
    ],
  },
  {
    id: "m4",
    name: "Module 4 • Functions, Math & Loops",
    lessons: [
      { id: 11, title: "Math & Arithmetic (+, -, *, /, Mod)", tag: "Code + Push" },
      { id: 12, title: "String Magic (UCase, LCase, Len)", tag: "Code + Push" },
      { id: 13, title: "Do While ... Loop", tag: "Code + Push" },
      { id: 14, title: "Reusable Functions (Function)", tag: "Code + Push" },
      { id: 15, title: "Select Case Multi-Branching", tag: "Code + Push" },
    ],
  },
  {
    id: "m5",
    name: "Module 5 • Real Office Automation (L16–L21)",
    lessons: [
      { id: 16, title: "Date & Time Stamps (Date, Time)", tag: "Code + Push" },
      { id: 17, title: "Arrays & Lists (Dim items(3))", tag: "Code + Push" },
      { id: 18, title: "Error-Safe Macros (On Error)", tag: "Code + Push" },
      { id: 19, title: "Auto Invoice & Table Summary", tag: "Code + Push" },
      { id: 20, title: "Grand Capstone: Smart Report Macro", tag: "Final Project" },
      { id: 21, title: "Daily Task List Manager", tag: "Code + Push" },
      { id: 22, title: "Pocket Expense Tracker", tag: "Code + Push" },
      { id: 23, title: "Student Attendance Counter", tag: "Code + Push" },
      { id: 24, title: "Mini Quiz & Grade Evaluator", tag: "Code + Push" },
      { id: 25, title: "Auto GST Bill Generator", tag: "Code + Push" },
    ],
  },
];

const ADVANCED_LESSONS: {
  id: number;
  procName: string;
  badge: string;
  title: string;
  subtitle: string;
  defaultCode: string;
  defaultOut: string;
  previewImage?: string;
}[] = [
  {
    id: 11,
    procName: "CalcTotal",
    badge: "Lesson 11 • Math & Arithmetic",
    title: "Calculate Totals in 1 Line",
    subtitle: "Use +, -, *, /, and Mod directly inside StarBasic variables.",
    defaultCode: `Sub CalcTotal()\n    Dim price As Integer\n    Dim qty As Integer\n    Dim total As Integer\n    price = 250\n    qty = 4\n    total = price * qty\n    MsgBox "Total Bill: Rs. " & total\nEnd Sub`,
    defaultOut: "Total Bill: Rs. 1000",
  },
  {
    id: 12,
    procName: "FormatName",
    badge: "Lesson 12 • String Functions",
    title: "Clean & Uppercase Text",
    subtitle: "Use UCase(), LCase(), Trim(), and Len() to format document text.",
    defaultCode: `Sub FormatName()\n    Dim rawName As String\n    rawName = "  nextsem academy  "\n    MsgBox UCase(Trim(rawName))\nEnd Sub`,
    defaultOut: "NEXTSEM ACADEMY",
  },
  {
    id: 13,
    procName: "WhileCounter",
    badge: "Lesson 13 • Do While Loop",
    title: "Loop Until a Condition Ends",
    subtitle: "Do While repeats as long as the condition stays True.",
    defaultCode: `Sub WhileCounter()\n    Dim n As Integer\n    n = 1\n    Do While n <= 3\n        MsgBox "Item #" & n\n        n = n + 1\n    Loop\nEnd Sub`,
    defaultOut: "Item #1 | Item #2 | Item #3",
  },
  {
    id: 14,
    procName: "UseSquare",
    badge: "Lesson 14 • Custom Functions",
    title: "Write Reusable Functions",
    subtitle: "Create a Function that computes a value and returns it.",
    defaultCode: `Function Square(x As Integer) As Integer\n    Square = x * x\nEnd Function\n\nSub UseSquare()\n    MsgBox "Square of 6 is " & Square(6)\nEnd Sub`,
    defaultOut: "Square of 6 is 36",
  },
  {
    id: 15,
    procName: "CheckGrade",
    badge: "Lesson 15 • Select Case",
    title: "Clean Multi-Choice Logic",
    subtitle: "Replace long If/ElseIf chains with readable Select Case.",
    defaultCode: `Sub CheckGrade()\n    Dim grade As String\n    grade = "A"\n    Select Case grade\n        Case "A"\n            MsgBox "Excellent! Top 10%"\n        Case "B"\n            MsgBox "Good Job!"\n        Case Else\n            MsgBox "Keep Practicing!"\n    End Select\nEnd Sub`,
    defaultOut: "Excellent! Top 10%",
  },
  {
    id: 16,
    procName: "StampDocument",
    badge: "Lesson 16 • Date & Time",
    title: "Auto-Insert Today's Date",
    subtitle: "Stamp reports automatically using Date() and Time().",
    defaultCode: `Sub StampDocument()\n    MsgBox "Generated on " & Date() & " at " & Time()\nEnd Sub`,
    defaultOut: "Generated on Today",
  },
  {
    id: 17,
    procName: "ShowSubjects",
    badge: "Lesson 17 • Arrays",
    title: "Store Multiple Values in One List",
    subtitle: "Dim subjects(3) holds multiple items indexed from 1 to 3.",
    defaultCode: `Sub ShowSubjects()\n    Dim subjects(3) As String\n    subjects(1) = "HTML5"\n    subjects(2) = "CSS3"\n    subjects(3) = "VBA"\n    MsgBox "Tracks: " & subjects(1) & ", " & subjects(2) & ", " & subjects(3)\nEnd Sub`,
    defaultOut: "Tracks: HTML5, CSS3, VBA",
  },
  {
    id: 18,
    procName: "SafeMacro",
    badge: "Lesson 18 • Error Handling",
    title: "Prevent Macro Crashes",
    subtitle: "On Error Resume Next keeps your automation running safely.",
    defaultCode: `Sub SafeMacro()\n    On Error Resume Next\n    Dim status As String\n    status = "All checks passed safely!"\n    MsgBox status\nEnd Sub`,
    defaultOut: "All checks passed safely!",
  },
  {
    id: 19,
    procName: "InvoiceTotal",
    badge: "Lesson 19 • Invoice Automation",
    title: "Calculate & Format Invoice Rows",
    subtitle: "Combine Loops + Math to summarize invoice line items.",
    defaultCode: `Sub InvoiceTotal()\n    Dim i As Integer\n    For i = 1 To 3\n        MsgBox "Row " & i & " = Rs. " & i * 100\n    Next i\nEnd Sub`,
    defaultOut: "Row 1 = Rs. 100 | Row 2 = Rs. 200 | Row 3 = Rs. 300",
  },
  {
    id: 20,
    procName: "SmartReport",
    badge: "Lesson 20 • Grand Capstone",
    title: "GST Invoice & Smart Report App",
    subtitle: "Complete the remaining GST & Date() lines below!",
    defaultCode: `Sub SmartReport()\n    On Error Resume Next\n    Dim fee As Integer\n    fee = 1000\n    ' Complete below: Dim total, calculate fee + 180, and MsgBox with Date()\n\nEnd Sub`,
    defaultOut: "Ready to run your GST Invoice macro...",
  },
  {
    id: 21,
    procName: "TaskListManager",
    badge: "Lesson 21 • Task List Automation",
    title: "Daily Task List Manager",
    subtitle: "Store multiple tasks in an array and loop through your checklist with For ... Next.",
    defaultCode: `Sub TaskListManager()\n    Dim tasks(3) As String\n    Dim i As Integer\n    tasks(1) = "[x] Finish HTML5 Lesson"\n    tasks(2) = "[ ] Practice VBA Macros"\n    tasks(3) = "[ ] Push Code to GitHub"\n    For i = 1 To 3\n        MsgBox "Task " & i & ": " & tasks(i)\n    Next i\nEnd Sub`,
    defaultOut: "Task 1: [x] Finish HTML5 Lesson | Task 2: [ ] Practice VBA Macros | Task 3: [ ] Push Code to GitHub",
  },
  {
    id: 22,
    procName: "PocketExpenseTracker",
    badge: "Lesson 22 • Coding Test",
    title: "Pocket Expense Tracker",
    subtitle: "Test: Complete the expense array loop and Budget Alert condition below!",
    previewImage: "/images/vba/lesson-22-pocket-expense-tracker.jpg",
    defaultCode: `Sub PocketExpenseTracker()\n    Dim expenses(3) As Integer\n    Dim i As Integer\n    Dim total As Integer\n    expenses(1) = 45\n    expenses(2) = 30\n    expenses(3) = 85\n    total = 0\n    ' Complete below: For i = 1 To 3 loop to add expenses(i) to total, then If total > 150 Then MsgBox\n\nEnd Sub`,
    defaultOut: "Ready to test your Pocket Expense Tracker...",
  },
  {
    id: 23,
    procName: "AttendanceCounter",
    badge: "Lesson 23 • Coding Test",
    title: "Student Attendance Counter",
    subtitle: "Test: Count 'P' days with For ... Next and show attendance percentage!",
    previewImage: "/images/vba/lesson-23-student-attendance-counter.jpg",
    defaultCode: `Sub AttendanceCounter()\n    Dim status(4) As String\n    Dim i As Integer\n    Dim present As Integer\n    status(1) = "P"\n    status(2) = "P"\n    status(3) = "A"\n    status(4) = "P"\n    present = 0\n    ' Complete below: For i = 1 To 4, If status(i) = "P" Then increment present, and MsgBox %\n\nEnd Sub`,
    defaultOut: "Ready to test your Attendance Counter...",
  },
  {
    id: 24,
    procName: "MiniQuizEvaluator",
    badge: "Lesson 24 • Coding Test",
    title: "Mini Quiz & Grade Evaluator",
    subtitle: "Test: Compare ans(i) with key(i) in a loop and display Grade A or Practice!",
    previewImage: "/images/vba/lesson-24-mini-quiz-grade-evaluator.jpg",
    defaultCode: `Sub MiniQuizEvaluator()\n    Dim ans(3) As String\n    Dim key(3) As String\n    Dim i As Integer\n    Dim score As Integer\n    ans(1) = "A"\n    key(1) = "A"\n    ans(2) = "B"\n    key(2) = "B"\n    ans(3) = "C"\n    key(3) = "C"\n    score = 0\n    ' Complete below: For i = 1 To 3, If ans(i) = key(i) Then score = score + 1, then MsgBox Grade\n\nEnd Sub`,
    defaultOut: "Ready to test your Mini Quiz Evaluator...",
  },
  {
    id: 25,
    procName: "AutoGstBill",
    badge: "Lesson 25 • Coding Test",
    title: "Auto GST Bill Generator",
    subtitle: "Test: Calculate Subtotal, 18% GST, and Grand Total with MsgBox!",
    previewImage: "/images/vba/lesson-25-auto-gst-bill-generator.jpg",
    defaultCode: `Sub AutoGstBill()\n    Dim price As Integer\n    Dim qty As Integer\n    Dim subtotal As Integer\n    price = 2000\n    qty = 5\n    subtotal = price * qty\n    ' Complete below: Dim gst and grandTotal, calculate 18% GST, and MsgBox Grand Total\n\nEnd Sub`,
    defaultOut: "Ready to test your Auto GST Bill Generator...",
  },
];

export default function VbaLessonClient({ initialLessonId }: { initialLessonId?: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [lessonNo, setLessonNo] = useState<number>(initialLessonId || 1);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [pickerTab, setPickerTab] = useState<string>("all");
  const [animStep, setAnimStep] = useState<number>(0); // 0 = raw, 1..4 = animated steps
  const [recStep, setRecStep] = useState<number>(1); // 1..4 = Lesson 2 screenshots
  const [runStep, setRunStep] = useState<number>(1); // 1..3 = Lesson 3 screenshots
  const [keyStep, setKeyStep] = useState<number>(1); // 1..3 = Lesson 4 screenshots
  const [runDemoDone, setRunDemoDone] = useState<boolean>(false);
  const [keyDemoDone, setKeyDemoDone] = useState<boolean>(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  // Lesson 5, 6 & 7 Editable Code + GitHub Pages Push
  const DEFAULT_L5 = `Sub FormatHeading()\n    MsgBox "Hello, Manoj! Macro Ready."\nEnd Sub`;
  const DEFAULT_L6 = `Sub GreetStudent()\n    Dim userName As String\n    userName = InputBox("Enter your name:")\n    MsgBox "Welcome, " & userName & "!"\nEnd Sub`;
  const DEFAULT_L7 = `Sub CheckResult()\n    Dim marks As Integer\n    marks = 72\n    If marks >= 40 Then\n        MsgBox "PASS! Great Job."\n    Else\n        MsgBox "Try Again!"\n    End If\nEnd Sub`;

  const DEFAULT_L8 = `Sub CountLoop()\n    Dim i As Integer\n    For i = 1 To 5\n        MsgBox "Step " & i\n    Next i\nEnd Sub`;
  const DEFAULT_L9 = `Sub InsertTitle()\n    Dim titleText As String\n    titleText = "NextSem Report 2026"\n    MsgBox "Inserted in Document: " & titleText\nEnd Sub`;
  const DEFAULT_L10 = `Sub CreateCertificate()\n    Dim student As String\n    Dim marks As Integer\n    student = InputBox("Student Name:")\n    ' Complete below: set marks = 85 and write If marks >= 75 Then ... Else ... End If with MsgBox\n\nEnd Sub`;

  const [l5Code, setL5Code] = useState<string>(DEFAULT_L5);
  const [l5Out, setL5Out] = useState<string>("Hello, Manoj! Macro Ready.");
  const [l6Code, setL6Code] = useState<string>(DEFAULT_L6);
  const [l6Out, setL6Out] = useState<string>("Welcome, Student!");
  const [l7Code, setL7Code] = useState<string>(DEFAULT_L7);
  const [l7Out, setL7Out] = useState<string>("PASS! Great Job.");
  const [l8Code, setL8Code] = useState<string>(DEFAULT_L8);
  const [l8Out, setL8Out] = useState<string>("Step 1  |  Step 2  |  Step 3  |  Step 4  |  Step 5");
  const [l9Code, setL9Code] = useState<string>(DEFAULT_L9);
  const [l9Out, setL9Out] = useState<string>("Inserted in Document: NextSem Report 2026");
  const [l10Code, setL10Code] = useState<string>(DEFAULT_L10);
  const [l10Out, setL10Out] = useState<string>("VBA Track Completed by Student!");
  const [advCodeMap, setAdvCodeMap] = useState<Record<number, string>>(() =>
    Object.fromEntries(ADVANCED_LESSONS.map((l) => [l.id, l.defaultCode]))
  );
  const [advOutMap, setAdvOutMap] = useState<Record<number, string>>(() =>
    Object.fromEntries(ADVANCED_LESSONS.map((l) => [l.id, l.defaultOut]))
  );

  const [githubConn, setGithubConn] = useState<GitHubConnection | null>(null);
  const [pushedMap, setPushedMap] = useState<Record<number, string>>({});
  const [pushing, setPushing] = useState<boolean>(false);
  const [pushStageText, setPushStageText] = useState<string>("");
  const [pushError, setPushError] = useState<string | null>(null);
  const [exeReleases, setExeReleases] = useState<Record<number, string>>({});

  // Lesson 7 slider sync
  const [l7Marks, setL7Marks] = useState<number>(72);

  useEffect(() => {
    setPushError(null);
    if (typeof window !== "undefined") {
      const targetPath = `/libre/vba/${getVbaLessonSlug(lessonNo)}/`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
      }
    }
  }, [lessonNo]);

  useEffect(() => {
    setGithubConn(loadSavedGitHubConnection());
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u?.email) {
        let doneList: number[] = [];
        try {
          const raw = localStorage.getItem(`nextsem_vba_completed_${u.email}`);
          if (raw) {
            doneList = JSON.parse(raw);
            setCompletedLessons(doneList);
          }
          const pRaw = localStorage.getItem(`nextsem_vba_pushed_${u.email}`);
          if (pRaw) setPushedMap(JSON.parse(pRaw));
        } catch {
          // ignore
        }

        // Cloud sync fallback + auto-resume at latest/next lesson
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data() as {
              vbaCompletedLessons?: number[];
              vbaPushedUrls?: Record<number, string>;
            };
            if (Array.isArray(data.vbaCompletedLessons) && data.vbaCompletedLessons.length > 0) {
              doneList = Array.from(new Set([...doneList, ...data.vbaCompletedLessons])).sort((a, b) => a - b);
              setCompletedLessons(doneList);
              localStorage.setItem(`nextsem_vba_completed_${u.email}`, JSON.stringify(doneList));
            }
            if (data.vbaPushedUrls) {
              setPushedMap((prev) => {
                const merged = { ...data.vbaPushedUrls, ...prev };
                try {
                  localStorage.setItem(`nextsem_vba_pushed_${u.email}`, JSON.stringify(merged));
                } catch {}
                return merged;
              });
            }
          }
        } catch {
          // ignore offline Firestore error
        }

        if (!initialLessonId && doneList.length > 0) {
          const nextResume = Math.min(25, Math.max(...doneList) + 1);
          setLessonNo(nextResume);
        }
      }
    });
    return () => unsub();
  }, []);

  const markComplete = (doneId: number, nextId?: number) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(doneId) ? prev : [...prev, doneId].sort((a, b) => a - b);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_completed_${user.email}`, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      if (user?.uid) {
        void setDoc(
          doc(db, "users_progress", user.uid),
          {
            displayName: user.displayName || user.email?.split("@")[0] || "Student",
            vbaLessonsCount: next.length,
            vbaCompletedLessons: next,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
    if (nextId) setLessonNo(nextId);
  };

  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LibreAppleAuthGate />;
  }

  const saveExeRelease = (id: number, url: string) => {
    setExeReleases((prev) => {
      const next = { ...prev, [id]: url };
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_exe_${user.email}`, JSON.stringify(next));
        } catch {}
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        void setDoc(
          doc(db, "users_progress", activeUid),
          { vbaExeReleases: next, updatedAt: new Date().toISOString() },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
  };

  const handleGitHubConnect = async () => {
    setPushError(null);
    try {
      const conn = await signInWithGitHubForPages();
      setGithubConn(conn);
    } catch (e: unknown) {
      setPushError(e instanceof Error ? e.message : "GitHub sign-in failed.");
    }
  };

  const pushVbaLesson = async (
    id: number,
    lessonTitle: string,
    code: string,
    outputPreview: string
  ) => {
    if (!githubConn) return;
    const syntaxErr = validateStarBasic(code);
    if (syntaxErr) {
      setPushError(`Fix code before pushing — ${syntaxErr}`);
      return;
    }
    setPushing(true);
    setPushStageText("Starting push...");
    setPushError(null);
    try {
      let activeConn = githubConn;
      let res: Awaited<ReturnType<typeof saveVbaCodeToGitHubPages>>;
      try {
        res = await saveVbaCodeToGitHubPages({
          conn: activeConn,
          lessonId: id,
          lessonTitle,
          code,
          outputPreview,
          completedLessons,
          avatarUrl: activeConn.avatarUrl || user?.photoURL || undefined,
          onProgress: (txt) => setPushStageText(txt),
        });
      } catch (firstErr: unknown) {
        const msg = firstErr instanceof Error ? firstErr.message : String(firstErr);
        if (/GITHUB_TOKEN_EXPIRED|401|Bad credentials/i.test(msg)) {
          saveGitHubConnection(null);
          setGithubConn(null);
          setPushStageText("GitHub session expired — reconnecting...");
          try {
            activeConn = await signInWithGitHubForPages();
            setGithubConn(activeConn);
            res = await saveVbaCodeToGitHubPages({
              conn: activeConn,
              lessonId: id,
              lessonTitle,
              code,
              outputPreview,
              completedLessons,
              avatarUrl: activeConn.avatarUrl || user?.photoURL || undefined,
              onProgress: (txt) => setPushStageText(txt),
            });
          } catch {
            throw new Error("GitHub session expired — click 'Connect GitHub' to sign in again and push.");
          }
        } else {
          throw firstErr;
        }
      }
      const nextPushed = { ...pushedMap, [id]: res.lessonPageUrl };
      setPushedMap(nextPushed);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_pushed_${user.email}`, JSON.stringify(nextPushed));
        } catch {
          // ignore
        }
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        try {
          await setDoc(
            doc(db, "users_progress", activeUid),
            {
              displayName: user?.displayName || activeConn.username,
              githubUsername: activeConn.username,
              githubAvatarUrl: activeConn.avatarUrl || null,
              githubPagesUrl: res.pagesUrl,
              vbaPushedUrls: nextPushed,
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          );
        } catch {
          // Non-fatal: GitHub push already succeeded; localStorage keeps pushed URLs
        }
      }
      markComplete(id);
    } catch (e: unknown) {
      // Save student's code locally & in Firestore so progress is never lost on GitHub errors
      if (user?.email) {
        try {
          const savedRaw = localStorage.getItem(`nextsem_vba_saved_code_${user.email}`);
          const savedMap = savedRaw ? (JSON.parse(savedRaw) as Record<number, string>) : {};
          savedMap[id] = code;
          localStorage.setItem(`nextsem_vba_saved_code_${user.email}`, JSON.stringify(savedMap));
        } catch {}
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        void setDoc(
          doc(db, "users_progress", activeUid),
          {
            [`vbaSavedCode.L${id}`]: code,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      markComplete(id);
      const reason = e instanceof Error ? e.message : `GitHub push paused for Lesson ${id}`;
      setPushError(
        `Do not worry — your code is saved! Continue with the next lesson. (${reason})`
      );
    } finally {
      setPushing(false);
      setPushStageText("");
    }
  };

  const handlePushLesson5 = () =>
    pushVbaLesson(5, "VBA Lesson 5: Peek Inside Recorded Macro & MsgBox", l5Code, l5Out);

  const handlePushLesson6 = () =>
    pushVbaLesson(6, "VBA Lesson 6: Variables (Dim) & InputBox", l6Code, l6Out);

  const handlePushLesson7 = () =>
    pushVbaLesson(7, "VBA Lesson 7: Smart Decisions (If ... Else)", l7Code, l7Out);

  const handlePushLesson8 = () =>
    pushVbaLesson(8, "VBA Lesson 8: Repeat Automatically (For ... Next)", l8Code, l8Out);

  const handlePushLesson9 = () =>
    pushVbaLesson(9, "VBA Lesson 9: Write to Document (ThisComponent)", l9Code, l9Out);

  const handlePushLesson10 = () =>
    pushVbaLesson(10, "VBA Lesson 10: Capstone Auto Certificate Macro", l10Code, l10Out);

  const runVisualMacro = () => {
    if (animStep > 0) {
      setAnimStep(0);
      return;
    }
    setAnimStep(1);
    setTimeout(() => setAnimStep(2), 320);
    setTimeout(() => setAnimStep(3), 640);
    setTimeout(() => setAnimStep(4), 960);
  };

  const runRecordDemo = () => {
    setRecStep(1);
    setTimeout(() => setRecStep(2), 1400);
    setTimeout(() => setRecStep(3), 2800);
    setTimeout(() => setRecStep(4), 4200);
  };

  return (
    <div className="min-h-screen bg-[var(--theme-bg,#0b0f17)] text-[var(--theme-text,#f8fafc)] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Bar (Module & Lesson Picker + Admin/Progress Pills) */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-[var(--theme-border,#1e293b)] pb-4">
          {(() => {
            const curMod =
              VBA_MODULES.find((m) => m.lessons.some((l) => l.id === lessonNo)) ||
              VBA_MODULES[0];
            const curLes =
              curMod.lessons.find((l) => l.id === lessonNo) || curMod.lessons[0];
            return (
              <button
                type="button"
                onClick={() => setPickerOpen((v) => !v)}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-black transition cursor-pointer shadow-sm max-w-full min-w-0"
              >
                <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate">
                  {curMod.name.split("•")[0].trim()} &bull; L{curLes.id}: {curLes.title}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${pickerOpen ? "rotate-180" : ""}`}
                />
              </button>
            );
          })()}

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <LessonFocusToggle />
            {user.email === "nextsem.academy@gmail.com" && (
              <Link
                href="/admin/users"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/50 hover:bg-amber-500/25 text-amber-300 text-xs font-black whitespace-nowrap transition"
              >
                <span>🛡️ Admin Users</span>
              </Link>
            )}
            <span className="inline-flex px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-black whitespace-nowrap">
              {user.displayName?.split(" ")[0] || "Learner"} ({completedLessons.length}/25 ✓)
            </span>
          </div>

          {/* Centered Compact Tabbed Module & Lesson Picker */}
          {pickerOpen && (
            <>
              <div
                className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
                onClick={() => setPickerOpen(false)}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-[95vw] max-w-3xl max-h-[75vh] flex flex-col rounded-2xl border border-slate-700 bg-[#0c1328] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden text-left">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 bg-[#080d1c] shrink-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPickerTab("all")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black cursor-pointer transition ${
                        pickerTab === "all"
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      All (25)
                    </button>
                    {VBA_MODULES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPickerTab(m.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-black cursor-pointer transition ${
                          pickerTab === m.id
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        M{idx + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPickerOpen(false)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-black cursor-pointer"
                  >
                    ✕ Close
                  </button>
                </div>

                <div className="p-4 space-y-4 overflow-y-auto">
                  {VBA_MODULES.filter((m) => pickerTab === "all" || pickerTab === m.id).map((mod) => (
                    <div key={mod.id} className="space-y-2">
                      <div className="text-[11px] font-mono font-black uppercase tracking-wider text-emerald-400 px-1">
                        {mod.name}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mod.lessons.map((les) => {
                          const active = lessonNo === les.id;
                          const done = completedLessons.includes(les.id);
                          const pushed = Boolean(pushedMap[les.id]);
                          return (
                            <button
                              key={les.id}
                              type="button"
                              onClick={() => {
                                setLessonNo(les.id);
                                setPickerOpen(false);
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
                                active
                                  ? "bg-emerald-500 text-slate-950 border-emerald-400"
                                  : "bg-slate-900/70 hover:bg-slate-800/90 text-slate-100 border-slate-800"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`text-[11px] font-mono font-black px-1.5 py-0.5 rounded-md shrink-0 ${
                                    active
                                      ? "bg-slate-950/20 text-slate-950"
                                      : "bg-slate-800 text-emerald-400"
                                  }`}
                                >
                                  L{les.id}
                                </span>
                                <span className="text-xs font-bold truncate">
                                  {les.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {pushed && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                      active
                                        ? "bg-slate-950 text-sky-300"
                                        : "bg-sky-500/20 border border-sky-400/50 text-sky-300"
                                    }`}
                                  >
                                    Pushed
                                  </span>
                                )}
                                {done && (
                                  <span
                                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                      active
                                        ? "bg-slate-950 text-emerald-300"
                                        : "bg-emerald-500/20 border border-emerald-400/50 text-emerald-300"
                                    }`}
                                  >
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {lessonNo === 1 ? (
          /* ================= LESSON 1: ONE IDEA — VISUAL FIRST ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Zap className="w-4 h-4" />
                Lesson 1 • Macro Concept
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                1 Click = 4 Steps Done
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                A Macro remembers your clicks and replays them in 1 second.
              </p>
            </div>

            {/* Visual Animated Pipeline */}
            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Step Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VISUAL_PIPELINE.map((st) => {
                  const active = animStep >= st.id;
                  return (
                    <div
                      key={st.id}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.03] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-65"
                      }`}
                    >
                      <span
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm sm:text-base font-black">
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Live Document Canvas */}
              <div className="rounded-2xl bg-white text-slate-900 p-8 sm:p-10 min-h-[150px] flex items-center justify-center shadow-inner">
                <p
                  className={`transition-all duration-300 ${
                    animStep === 0 ? "text-left text-base font-normal text-slate-500" : ""
                  } ${animStep >= 1 ? "font-black" : ""} ${
                    animStep >= 2 ? "text-center" : ""
                  } ${animStep >= 3 ? "text-2xl sm:text-4xl" : "text-lg"} ${
                    animStep >= 4 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {animStep === 0
                    ? "nextsem academy (raw unformatted text)"
                    : "NextSem Academy"}
                </p>
              </div>

              {/* Big Action Controls */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={runVisualMacro}
                  className="inline-flex items-center gap-3 min-h-[56px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-lg transition cursor-pointer"
                >
                  {animStep > 0 ? (
                    <>
                      <RotateCcw className="w-5 h-5" />
                      <span>Reset</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-current" />
                      <span>Run 1-Click Macro</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(1, 2)}
                  className="inline-flex items-center gap-2 min-h-[56px] px-7 rounded-2xl border-2 border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 2</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 2 ? (
          /* ================= LESSON 2: ZERO CODE — VISUAL MACRO RECORDER ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <svg viewBox="0 0 100 100" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#10b981" strokeWidth="6" />
                  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
                </svg>
                Lesson 2 • Zero Code Needed
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Record Without Writing Code
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                LibreOffice watches your clicks and saves them automatically.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Visual 4-Step Clickable Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {RECORD_STEPS.map((st) => {
                  const active = recStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setRecStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.03] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          st.id === 2 && active
                            ? "bg-rose-500 text-white animate-pulse"
                            : active
                              ? "bg-emerald-500 text-slate-950"
                              : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-xs sm:text-sm font-black">
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Exact LibreOffice Stepwise Screenshot Viewer */}
              {(() => {
                const currentStep =
                  RECORD_STEPS.find((s) => s.id === recStep) || RECORD_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {currentStep.id} of 4: {currentStep.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRecStep((s) => Math.max(1, s - 1))}
                          disabled={recStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecStep((s) => Math.min(4, s + 1))}
                          disabled={recStep >= 4}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={currentStep.img}
                        alt={currentStep.caption}
                        className="w-full h-auto max-h-[480px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(1)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 1</span>
                </button>

                <button
                  type="button"
                  onClick={runRecordDemo}
                  className="inline-flex items-center gap-3 min-h-[54px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-lg transition cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Auto-Play All 4 Steps</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(2, 3)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl border-2 border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 3</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 3 ? (
          /* ================= LESSON 3: RUN YOUR SAVED MACRO (ZERO CODE) ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <svg viewBox="0 0 100 100" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#10b981" strokeWidth="6" />
                  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
                </svg>
                Lesson 3 • Replay Anytime
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Run It Anytime in 1 Click
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Select your text → Pick FormatHeading → Click Run.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* 3 Clickable Step Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {RUN_STEPS.map((st) => {
                  const active = runStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setRunStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.02] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm font-black">{st.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Exact Stepwise Screenshot */}
              {(() => {
                const cur = RUN_STEPS.find((s) => s.id === runStep) || RUN_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {cur.id} of 3: {cur.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRunStep((s) => Math.max(1, s - 1))}
                          disabled={runStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setRunStep((s) => Math.min(3, s + 1))}
                          disabled={runStep >= 3}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cur.img}
                        alt={cur.caption}
                        className="w-full h-auto max-h-[440px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Interactive Replay Simulator */}
              <div className="rounded-2xl bg-white text-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
                <p
                  className={`transition-all duration-300 ${
                    runDemoDone
                      ? "font-black text-2xl text-emerald-700 mx-auto"
                      : "text-base text-slate-500"
                  }`}
                >
                  {runDemoDone ? "My Report Heading" : "my report heading (selected raw text)"}
                </p>
                <button
                  type="button"
                  onClick={() => setRunDemoDone((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black cursor-pointer"
                >
                  {runDemoDone ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{runDemoDone ? "Reset" : "Run FormatHeading"}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(2)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 2</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(3, 4)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 4</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 4 ? (
          /* ================= LESSON 4: 1 KEYBOARD SHORTCUT = INSTANT MACRO ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Keyboard className="w-4 h-4" />
                Lesson 4 • Keyboard Shortcut
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                1 Shortcut = Instant Macro
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Bind <strong className="text-emerald-400">Ctrl + Shift + H</strong> once — skip menus forever.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* 3 Clickable Step Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SHORTCUT_STEPS.map((st) => {
                  const active = keyStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setKeyStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.02] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm font-black">{st.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Exact Stepwise Screenshot */}
              {(() => {
                const cur = SHORTCUT_STEPS.find((s) => s.id === keyStep) || SHORTCUT_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {cur.id} of 3: {cur.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setKeyStep((s) => Math.max(1, s - 1))}
                          disabled={keyStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setKeyStep((s) => Math.min(3, s + 1))}
                          disabled={keyStep >= 3}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cur.img}
                        alt={cur.caption}
                        className="w-full h-auto max-h-[440px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Interactive Keycap Demo */}
              <div className="rounded-2xl bg-white text-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
                <p
                  className={`transition-all duration-300 ${
                    keyDemoDone
                      ? "font-black text-2xl text-emerald-700 mx-auto"
                      : "text-base text-slate-500"
                  }`}
                >
                  {keyDemoDone ? "Shortcut Triggered: NextSem Heading!" : "Press the shortcut keys to test →"}
                </p>
                <button
                  type="button"
                  onClick={() => setKeyDemoDone((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-mono font-black shadow cursor-pointer"
                >
                  <kbd className="px-2 py-0.5 rounded bg-slate-700">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-0.5 rounded bg-slate-700">Shift</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950">H</kbd>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(3)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 3</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(4, 5)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <Check className="w-5 h-5" />
                  <span>Complete &amp; Next: Lesson 5</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 5 ? (
          /* ================= LESSON 5: PEEK INSIDE YOUR RECORDED MACRO + GITHUB PUSH ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 5 • Inside the Macro
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                See What Your Macro Recorded
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Press <strong className="text-emerald-400">Tools → Macros → Edit Macros</strong> to open the code window.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* 3-Part Visual Code Anatomy */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl border border-sky-500/40 bg-sky-500/10 p-4">
                  <div className="font-mono text-sm font-black text-sky-300">Sub MyMacro()</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">1. Start</div>
                </div>
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <div className="font-mono text-sm font-black text-emerald-300">MsgBox &quot;Hello!&quot;</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">2. Your Action</div>
                </div>
                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
                  <div className="font-mono text-sm font-black text-amber-300">End Sub</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">3. Stop</div>
                </div>
              </div>

              {/* Editable Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <Win11BasicIde
                lessonId={5}
                procName="FormatHeading"
                defaultCode={DEFAULT_L5}
                userEmail={user?.email}
                code={l5Code}
                onChangeCode={setL5Code}
                onEvaluatedOutput={setL5Out}
              />

              {/* 1-Click Code -> GitHub Pages Push (Zero Screenshot Needed!) */}
              <div
                className={`rounded-2xl border p-5 space-y-4 ${
                  pushedMap[5]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base sm:text-lg font-black text-emerald-300">
                        1-Click Push to GitHub Pages
                      </h2>
                      {pushedMap[5] && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                          ✓ Pushed
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Pushes <code className="text-emerald-300">Macro.bas</code> + live HTML preview directly to GitHub Pages.
                    </p>
                  </div>
                  {pushedMap[5] && (
                    <a
                      href={pushedMap[5]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black"
                    >
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {!githubConn ? (
                    <button
                      type="button"
                      onClick={handleGitHubConnect}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 text-sm font-black cursor-pointer"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub to Push Code</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson5}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[5]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>
                        {pushing
                          ? pushStageText || "Pushing..."
                          : pushedMap[5]
                            ? `Re-Push / Update (@${githubConn.username})`
                            : `Push My Code to GitHub (@${githubConn.username})`}
                      </span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-slate-400">
                  {pushing
                    ? "Publishing to GitHub Pages CDN (typically takes 35–55 seconds) — please wait..."
                    : "Note: GitHub Pages CDN typically takes 35–55 seconds to go live after each push."}
                </p>
                {pushError && (
                  <p className="text-xs font-bold text-amber-300">{pushError}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(4)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 4</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(5, 6)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 6</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 6 ? (
          /* ================= LESSON 6: VARIABLES (DIM) + INPUTBOX ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 6 • Variables &amp; Input
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Ask Once, Remember Forever
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">Dim</strong> creates a labelled box.{" "}
                <strong className="text-sky-400">InputBox</strong> asks the user and fills it.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* Editable Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <Win11BasicIde
                lessonId={6}
                procName="GreetStudent"
                defaultCode={DEFAULT_L6}
                userEmail={user?.email}
                code={l6Code}
                onChangeCode={setL6Code}
                onEvaluatedOutput={setL6Out}
              />

              {/* 1-Click GitHub Push for Lesson 6 */}
              <div
                className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${
                  pushedMap[6]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 6 to GitHub Pages</h2>
                    {pushedMap[6] && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                        ✓ Pushed
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Publishes <code className="text-emerald-300">libre-vba/lesson-6/Macro.bas</code> live.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[6] && (
                    <a href={pushedMap[6]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson6}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[6]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{pushing ? pushStageText || "Pushing..." : pushedMap[6] ? `Re-Push (@${githubConn.username})` : `Push Lesson 6 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(5)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 5</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(6, 7)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 7</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 7 ? (
          /* ================= LESSON 7: IF ... THEN ... ELSE (DECISION MAKING) ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 7 • Decision Making
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Smart Macros Make Decisions
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">If</strong> condition is true → do A.{" "}
                <strong className="text-amber-400">Else</strong> → do B.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* Visual Decision Fork + Slider */}
              <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="text-sm font-black text-slate-200">
                    Slide Marks: <span className="text-emerald-400 font-mono text-lg">{l7Marks}</span> / 100
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={l7Marks}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setL7Marks(val);
                      setL7Code((prev) => prev.replace(/marks\s*=\s*\d+/, `marks = ${val}`));
                    }}
                    className="w-full sm:w-64 accent-emerald-400 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                  <div
                    className={`rounded-xl border-2 p-3 transition-all ${
                      l7Marks >= 40
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 scale-[1.01]"
                        : "border-slate-800 bg-slate-900/40 text-slate-500 opacity-55"
                    }`}
                  >
                    <div className="text-xs font-mono font-black">If marks &gt;= 40 Then</div>
                    <div className="text-base font-black mt-1">PASS! Great Job.</div>
                  </div>
                  <div
                    className={`rounded-xl border-2 p-3 transition-all ${
                      l7Marks < 40
                        ? "border-amber-400 bg-amber-500/20 text-amber-300 scale-[1.01]"
                        : "border-slate-800 bg-slate-900/40 text-slate-500 opacity-55"
                    }`}
                  >
                    <div className="text-xs font-mono font-black">Else (marks &lt; 40)</div>
                    <div className="text-base font-black mt-1">Try Again!</div>
                  </div>
                </div>
              </div>

              {/* Editable Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <Win11BasicIde
                lessonId={7}
                procName="CheckResult"
                defaultCode={DEFAULT_L7}
                userEmail={user?.email}
                code={l7Code}
                onChangeCode={setL7Code}
                onEvaluatedOutput={setL7Out}
              />

              {/* 1-Click GitHub Push for Lesson 7 */}
              <div
                className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${
                  pushedMap[7]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 7 to GitHub Pages</h2>
                    {pushedMap[7] && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                        ✓ Pushed
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Publishes <code className="text-emerald-300">libre-vba/lesson-7/Macro.bas</code> live.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[7] && (
                    <a href={pushedMap[7]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson7}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[7]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{pushing ? pushStageText || "Pushing..." : pushedMap[7] ? `Re-Push (@${githubConn.username})` : `Push Lesson 7 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(6)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 6</span>
                </button>
                <button
                  type="button"
                  onClick={() => markComplete(7, 8)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 8</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 8 ? (
          /* ================= LESSON 8: FOR ... NEXT LOOPS ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 8 • Loops
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Repeat 5 Times in 3 Lines
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">For i = 1 To 5</strong> repeats your code automatically until <strong className="text-sky-400">Next i</strong>.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              <Win11BasicIde
                lessonId={8}
                procName="CountLoop"
                defaultCode={DEFAULT_L8}
                userEmail={user?.email}
                code={l8Code}
                onChangeCode={setL8Code}
                onEvaluatedOutput={setL8Out}
              />
              <div className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${pushedMap[8] ? "border-sky-500/50 bg-sky-950/20" : "border-emerald-500/35 bg-emerald-950/20"}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 8 to GitHub Pages</h2>
                    {pushedMap[8] && <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">✓ Pushed</span>}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {pushing
                      ? "Publishing to GitHub Pages CDN (typically takes 35–55 seconds) — please wait..."
                      : "Note: GitHub Pages CDN typically takes 35–55 seconds to go live after each push."}
                  </p>
                  {pushError && <p className="text-xs font-bold text-amber-300 mt-1">{pushError}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[8] && (
                    <a href={pushedMap[8]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span><ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" /><span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button type="button" onClick={handlePushLesson8} disabled={pushing} className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${pushedMap[8] ? "bg-sky-500 text-slate-950" : "bg-emerald-500 text-slate-950"}`}>
                      <UploadCloud className="w-4 h-4" /><span>{pushing ? pushStageText || "Pushing..." : pushedMap[8] ? `Re-Push (@${githubConn.username})` : `Push Lesson 8 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button type="button" onClick={() => setLessonNo(7)} className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer">
                  <ArrowLeft className="w-5 h-5" /><span>Back: Lesson 7</span>
                </button>
                <button type="button" onClick={() => markComplete(8, 9)} className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer">
                  <span>Complete &amp; Next: Lesson 9</span><ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 9 ? (
          /* ================= LESSON 9: THISCOMPONENT (WRITER DOCUMENT) ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 9 • Writer Automation
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Type Into Your Document
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">ThisComponent</strong> connects your macro directly to the open Writer page.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              <Win11BasicIde
                lessonId={9}
                procName="InsertTitle"
                defaultCode={DEFAULT_L9}
                userEmail={user?.email}
                code={l9Code}
                onChangeCode={setL9Code}
                onEvaluatedOutput={setL9Out}
              />
              <div className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${pushedMap[9] ? "border-sky-500/50 bg-sky-950/20" : "border-emerald-500/35 bg-emerald-950/20"}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 9 to GitHub Pages</h2>
                    {pushedMap[9] && <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">✓ Pushed</span>}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {pushing
                      ? "Publishing to GitHub Pages CDN (typically takes 35–55 seconds) — please wait..."
                      : "Note: GitHub Pages CDN typically takes 35–55 seconds to go live after each push."}
                  </p>
                  {pushError && <p className="text-xs font-bold text-amber-300 mt-1">{pushError}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[9] && (
                    <a href={pushedMap[9]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span><ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" /><span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button type="button" onClick={handlePushLesson9} disabled={pushing} className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${pushedMap[9] ? "bg-sky-500 text-slate-950" : "bg-emerald-500 text-slate-950"}`}>
                      <UploadCloud className="w-4 h-4" /><span>{pushing ? pushStageText || "Pushing..." : pushedMap[9] ? `Re-Push (@${githubConn.username})` : `Push Lesson 9 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button type="button" onClick={() => setLessonNo(8)} className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer">
                  <ArrowLeft className="w-5 h-5" /><span>Back: Lesson 8</span>
                </button>
                <button type="button" onClick={() => markComplete(9, 10)} className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer">
                  <span>Complete &amp; Next: Lesson 10</span><ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 10 ? (
          /* ================= LESSON 10: CAPSTONE AUTO CERTIFICATE ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Zap className="w-4 h-4" />
                Lesson 10 • Final Capstone
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Build Your Own Certificate Macro
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Combine <strong className="text-emerald-400">Dim + InputBox + MsgBox</strong> and publish your final macro!
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                  🚀 Real-Time App Milestone (After Lesson 10)
                </div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  Build: Student Certificate &amp; ID Card Generator
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Write the code yourself inside the LibreOffice Basic IDE below. All 3 live checks turn green automatically:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {(() => {
                    const activeL10 = l10Code
                      .split(/\r?\n/)
                      .filter((ln) => !ln.trim().startsWith("'") && !/^REM\b/i.test(ln.trim()))
                      .join("\n");
                    return (
                      <>
                        <span className={`px-2.5 py-1 rounded-lg border ${/\bInputBox\s*\(/i.test(activeL10) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                          {/\bInputBox\s*\(/i.test(activeL10) ? "✓" : "○"} 1. InputBox()
                        </span>
                        <span className={`px-2.5 py-1 rounded-lg border ${/\bIf\b[\s\S]*\bThen\b/i.test(activeL10) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                          {/\bIf\b[\s\S]*\bThen\b/i.test(activeL10) ? "✓" : "○"} 2. If ... Then ... Else
                        </span>
                        <span className={`px-2.5 py-1 rounded-lg border ${/\bMsgBox\b/i.test(activeL10) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                          {/\bMsgBox\b/i.test(activeL10) ? "✓" : "○"} 3. MsgBox Output
                        </span>
                      </>
                    );
                  })()}
                </div>
              </div>
              <Win11BasicIde
                lessonId={10}
                procName="CreateCertificate"
                defaultCode={DEFAULT_L10}
                userEmail={user?.email}
                code={l10Code}
                onChangeCode={setL10Code}
                onEvaluatedOutput={setL10Out}
                sampleCodeImg="/images/libre/l10_sample_code.png"
                expectedAppImg="/images/libre/l10_certificate_app_preview.png"
              />
              <div className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${pushedMap[10] ? "border-sky-500/50 bg-sky-950/20" : "border-emerald-500/35 bg-emerald-950/20"}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black text-emerald-300">Publish Final Capstone to GitHub Pages</h2>
                    {pushedMap[10] && <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">✓ Pushed</span>}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {pushing
                      ? "Publishing to GitHub Pages CDN (typically takes 35–55 seconds) — please wait..."
                      : "Note: GitHub Pages CDN typically takes 35–55 seconds to go live after each push."}
                  </p>
                  {pushError && <p className="text-xs font-bold text-amber-300 mt-1">{pushError}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[10] && (
                    <a href={pushedMap[10]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span><ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" /><span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button type="button" onClick={handlePushLesson10} disabled={pushing} className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${pushedMap[10] ? "bg-sky-500 text-slate-950" : "bg-emerald-500 text-slate-950"}`}>
                      <UploadCloud className="w-4 h-4" /><span>{pushing ? pushStageText || "Pushing..." : pushedMap[10] ? `Re-Push (@${githubConn.username})` : `Push Capstone (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>
              <MilestoneExeSection
                lessonId={10}
                appName="Student Certificate & ID Card Generator (.exe)"
                exeFileName="StudentCertificateApp.exe"
                previewTitle="Expected Windows App & Output"
                previewImg="/images/libre/l10_certificate_app_preview.png"
                githubConn={githubConn}
                releaseUrl={exeReleases[10] || ""}
                onVerifiedRelease={(url) => saveExeRelease(10, url)}
                onGitHubReconnected={(c) => setGithubConn(c)}
              />
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button type="button" onClick={() => setLessonNo(9)} className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer">
                  <ArrowLeft className="w-5 h-5" /><span>Back: Lesson 9</span>
                </button>
                <button
                  type="button"
                  disabled={!exeReleases[10]}
                  onClick={() => markComplete(10, 11)}
                  title={!exeReleases[10] ? "Verify your .exe GitHub Release above to unlock Lesson 11" : ""}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <span>{exeReleases[10] ? "Complete & Next: Lesson 11" : "🔒 Verify .exe Release to Unlock L11"}</span><ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (() => {
            const adv = ADVANCED_LESSONS.find((l) => l.id === lessonNo) || ADVANCED_LESSONS[0];
            const advCode = advCodeMap[adv.id] ?? adv.defaultCode;
            const advOut = advOutMap[adv.id] ?? adv.defaultOut;
            return (
              <div className="space-y-8 text-center">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                    <Zap className="w-4 h-4" />
                    {adv.badge}
                  </span>
                  <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                    {adv.title}
                  </h1>
                  <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                    {adv.subtitle}
                  </p>
                </div>

                <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
                  {adv.id >= 22 && adv.id <= 25 && (
                    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 space-y-3">
                      <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                        🧪 Lesson {adv.id} Coding Test • {adv.title}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Complete the missing logic in the editor below. All live test checks turn green automatically:
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        {(() => {
                          const activeTest = advCode
                            .split(/\r?\n/)
                            .filter((ln) => !ln.trim().startsWith("'") && !/^REM\b/i.test(ln.trim()))
                            .join("\n");
                          const thirdLabel = adv.id === 25 ? "3. GST / Math" : "3. If ... Then";
                          const thirdPass =
                            adv.id === 25
                              ? /\b(gst|grandTotal)\b/i.test(activeTest) && /[\*\/\+]/.test(activeTest)
                              : /\bIf\b.+\bThen\b/i.test(activeTest);
                          const secondLabel = adv.id === 25 ? "2. Variables (Dim)" : "2. For ... Next";
                          const secondPass =
                            adv.id === 25
                              ? (activeTest.match(/\bDim\b/gi) || []).length >= 4
                              : /\bFor\b.+\bTo\b/i.test(activeTest) && /\bNext\b/i.test(activeTest);
                          return (
                            <>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bDim\b/i.test(activeTest) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bDim\b/i.test(activeTest) ? "✓" : "○"} 1. Dim
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${secondPass ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {secondPass ? "✓" : "○"} {secondLabel}
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${thirdPass ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {thirdPass ? "✓" : "○"} {thirdLabel}
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bMsgBox\b/i.test(activeTest) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bMsgBox\b/i.test(activeTest) ? "✓" : "○"} 4. MsgBox
                              </span>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                  {adv.id === 20 && (
                    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 space-y-3">
                      <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                        🚀 Real-Time App Milestone (After Lesson 20)
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-white">
                        Build: GST Invoice &amp; Daily Fee Receipt Generator
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Write your own GST Receipt macro below. All 4 live checks turn green automatically:
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        {(() => {
                          const activeL20 = advCode
                            .split(/\r?\n/)
                            .filter((ln) => !ln.trim().startsWith("'") && !/^REM\b/i.test(ln.trim()))
                            .join("\n");
                          return (
                            <>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bOn\s+Error\b/i.test(activeL20) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bOn\s+Error\b/i.test(activeL20) ? "✓" : "○"} 1. On Error
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bDim\b/i.test(activeL20) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bDim\b/i.test(activeL20) ? "✓" : "○"} 2. Dim Variable
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bDate\s*\(/i.test(activeL20) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bDate\s*\(/i.test(activeL20) ? "✓" : "○"} 3. Date()
                              </span>
                              <span className={`px-2.5 py-1 rounded-lg border ${/\bMsgBox\b/i.test(activeL20) ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-slate-900/60 border-slate-700 text-slate-400"}`}>
                                {/\bMsgBox\b/i.test(activeL20) ? "✓" : "○"} 4. MsgBox
                              </span>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                  <Win11BasicIde
                    lessonId={adv.id}
                    procName={adv.procName}
                    defaultCode={adv.defaultCode}
                    userEmail={user?.email}
                    code={advCode}
                    onChangeCode={(val) => setAdvCodeMap((m) => ({ ...m, [adv.id]: val }))}
                    onEvaluatedOutput={(val) => setAdvOutMap((m) => ({ ...m, [adv.id]: val }))}
                    sampleCodeImg={adv.id === 20 ? "/images/libre/l20_sample_code.png" : undefined}
                    expectedAppImg={adv.previewImage ?? (adv.id === 20 ? "/images/libre/l20_gst_invoice_app_preview.png" : undefined)}
                  />

                  <div className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${pushedMap[adv.id] ? "border-sky-500/50 bg-sky-950/20" : "border-emerald-500/35 bg-emerald-950/20"}`}>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-black text-emerald-300">
                          Save Lesson {adv.id} to GitHub Pages
                        </h2>
                        {pushedMap[adv.id] && (
                          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                            ✓ Pushed
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                    {pushing
                      ? "Publishing to GitHub Pages CDN (typically takes 35–55 seconds) — please wait..."
                      : "Note: GitHub Pages CDN typically takes 35–55 seconds to go live after each push."}
                  </p>
                  {pushError && <p className="text-xs font-bold text-amber-300 mt-1">{pushError}</p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {pushedMap[adv.id] && (
                        <a
                          href={pushedMap[adv.id]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black"
                        >
                          <span>View Live Page</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {!githubConn ? (
                        <button
                          type="button"
                          onClick={handleGitHubConnect}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer"
                        >
                          <UploadCloud className="w-4 h-4" />
                          <span>Connect GitHub</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => pushVbaLesson(adv.id, `VBA Lesson ${adv.id}: ${adv.title}`, advCode, advOut)}
                          disabled={pushing}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${pushedMap[adv.id] ? "bg-sky-500 text-slate-950" : "bg-emerald-500 text-slate-950"}`}
                        >
                          <UploadCloud className="w-4 h-4" />
                          <span>
                            {pushing
                              ? pushStageText || "Pushing..."
                              : pushedMap[adv.id]
                              ? `Re-Push (@${githubConn.username})`
                              : `Push Lesson ${adv.id} (@${githubConn.username})`}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {adv.id === 20 && (
                    <MilestoneExeSection
                      lessonId={20}
                      appName="GST Invoice & Daily Fee Receipt App (.exe)"
                      exeFileName="GstInvoiceApp.exe"
                      previewTitle="Expected Windows App & Output"
                      previewImg="/images/libre/l20_gst_invoice_app_preview.png"
                      githubConn={githubConn}
                      releaseUrl={exeReleases[20] || ""}
                      onVerifiedRelease={(url) => saveExeRelease(20, url)}
                      onGitHubReconnected={(c) => setGithubConn(c)}
                    />
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setLessonNo(adv.id - 1)}
                      className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      <span>Back: Lesson {adv.id - 1}</span>
                    </button>
                    {adv.id === 20 ? (
                      <button
                        type="button"
                        disabled={!exeReleases[20]}
                        onClick={() => markComplete(20, 21)}
                        title={!exeReleases[20] ? "Verify your .exe GitHub Release above to unlock Lesson 21" : ""}
                        className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        <span>{exeReleases[20] ? "Complete & Next: Lesson 21" : "🔒 Verify .exe Release to Unlock L21"}</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    ) : adv.id < 25 ? (
                      <button
                        type="button"
                        onClick={() => markComplete(adv.id, adv.id + 1)}
                        className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                      >
                        <span>Complete &amp; Next: Lesson {adv.id + 1}</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markComplete(25)}
                        className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                      >
                        <Check className="w-5 h-5" />
                        <span>
                          {completedLessons.includes(25)
                            ? "All 25 Lessons Completed ✓"
                            : "Complete Final Lesson 25"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
      </div>
    </div>
  );
}
