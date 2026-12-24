export interface VbaLessonMeta {
  id: number;
  slug: string;
  title: string;
}

export const VBA_LESSONS_META: VbaLessonMeta[] = [
  { id: 1, slug: "lesson-1-what-does-a-macro-do", title: "What Does a Macro Do?" },
  { id: 2, slug: "lesson-2-record-without-writing-code", title: "Record Without Writing Code" },
  { id: 3, slug: "lesson-3-run-saved-macro-in-1-click", title: "Run Saved Macro in 1 Click" },
  { id: 4, slug: "lesson-4-bind-keyboard-shortcut", title: "Bind Keyboard Shortcut (Ctrl+Shift+H)" },
  { id: 5, slug: "lesson-5-peek-inside-macro-and-msgbox", title: "Peek Inside Macro & MsgBox" },
  { id: 6, slug: "lesson-6-variables-dim-and-inputbox", title: "Variables (Dim) & InputBox" },
  { id: 7, slug: "lesson-7-smart-decisions-if-else", title: "Smart Decisions (If ... Else)" },
  { id: 8, slug: "lesson-8-repeat-automatically-for-next", title: "Repeat Automatically (For ... Next)" },
  { id: 9, slug: "lesson-9-write-to-document-thiscomponent", title: "Write to Document (ThisComponent)" },
  { id: 10, slug: "lesson-10-capstone-auto-certificate-macro", title: "Capstone: Auto Certificate Macro" },
  { id: 11, slug: "lesson-11-math-and-arithmetic", title: "Math & Arithmetic (+, -, *, /, Mod)" },
  { id: 12, slug: "lesson-12-string-magic-ucase-lcase-len", title: "String Magic (UCase, LCase, Len)" },
  { id: 13, slug: "lesson-13-do-while-loop", title: "Do While ... Loop" },
  { id: 14, slug: "lesson-14-reusable-functions", title: "Reusable Functions (Function)" },
  { id: 15, slug: "lesson-15-select-case-multi-branching", title: "Select Case Multi-Branching" },
  { id: 16, slug: "lesson-16-date-and-time-stamps", title: "Date & Time Stamps (Date, Time)" },
  { id: 17, slug: "lesson-17-arrays-and-lists", title: "Arrays & Lists (Dim items(3))" },
  { id: 18, slug: "lesson-18-error-safe-macros-on-error", title: "Error-Safe Macros (On Error)" },
  { id: 19, slug: "lesson-19-auto-invoice-and-table-summary", title: "Auto Invoice & Table Summary" },
  { id: 20, slug: "lesson-20-grand-capstone-smart-report-macro", title: "Grand Capstone: Smart Report Macro" },
  { id: 21, slug: "lesson-21-daily-task-list-manager", title: "Daily Task List Manager" },
  { id: 22, slug: "lesson-22-pocket-expense-tracker", title: "Pocket Expense Tracker" },
  { id: 23, slug: "lesson-23-student-attendance-counter", title: "Student Attendance Counter" },
  { id: 24, slug: "lesson-24-mini-quiz-and-grade-evaluator", title: "Mini Quiz & Grade Evaluator" },
  { id: 25, slug: "lesson-25-auto-gst-bill-generator", title: "Auto GST Bill Generator" },
];

export function getVbaLessonSlug(id: number): string {
  return VBA_LESSONS_META.find((l) => l.id === id)?.slug || `lesson-${id}`;
}

export function findVbaLessonBySlug(slug: string): VbaLessonMeta | undefined {
  return VBA_LESSONS_META.find((l) => l.slug === slug);
}
