"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

const LIBRE_SCREENSHOTS: Record<number, { src: string; title: string; caption: string }> = {
  1: {
    src: "/images/libre/l1_interface.png",
    title: "Search & Launch LibreOffice Writer on Windows 11",
    caption: "Install LibreOffice, then search 'LibreOffice Writer' in Windows Search to launch.",
  },
  2: {
    src: "/images/libre/l1_interface.png",
    title: "Create New Document (Ctrl + N) & Save (.odt) (Ctrl + S)",
    caption: "Open LibreOffice Writer, type a title, and save it as a .odt file (shown in the title bar).",
  },
  3: {
    src: "/images/libre/l2_formatting.png",
    title: "Font Formatting, Alignment & Clear Direct Formatting",
    caption: "Formatting Toolbar controls and Ctrl + M Clear Direct Formatting.",
  },
  4: {
    src: "/images/libre/l3_styles_toc.png",
    title: "Styles Sidebar (F11) & Auto Table of Contents",
    caption: "Apply Heading 1–3 styles and insert an automatic Table of Contents.",
  },
  5: {
    src: "/images/libre/l4_lists_pagebreak.png",
    title: "Lists, Page Break (Ctrl + Enter) & Page X of Y Footer",
    caption: "Clean page breaks and automatic Page Number + Page Count fields.",
  },
  6: {
    src: "/images/libre/l5_table_a4.png",
    title: "Insert Table (Ctrl + F12) & A4 Page Setup",
    caption: "Format → Page Style configured for A4 Portrait with 1.6 cm left margin.",
  },
  7: {
    src: "/images/libre/l6_find_replace.png",
    title: "Find & Replace (Ctrl + H) & Spelling Check (F7)",
    caption: "Proofread and batch-replace text cleanly before exporting PDF.",
  },
  8: {
    src: "/images/libre/l2_formatting.png",
    title: "Record & Run a Macro (Tools → Macros → Record Macro)",
    caption: "Enable macro recording in Options → Advanced, record formatting steps, and save in Module1.",
  },
  9: {
    src: "/images/libre/l3_styles_toc.png",
    title: "LibreOffice Basic Language (Sub, Dim, InputBox, If/Else, Loop)",
    caption: "Write your first StarBasic Sub in Tools → Macros → Edit Macros and press F5 to run.",
  },
  10: {
    src: "/images/libre/l4_lists_pagebreak.png",
    title: "Edit Document with ThisComponent & Bind Shortcut (Tools → Customize)",
    caption: "Use ThisComponent.Text.insertString(...) to automate Writer documents and bind Ctrl + Shift + M.",
  },
};

export default function LibreWriterVisualSim({ lessonId }: { lessonId: number }) {
  const shot = LIBRE_SCREENSHOTS[lessonId] || LIBRE_SCREENSHOTS[1];
  const [missing, setMissing] = useState(false);

  return (
    <section
      className="rounded-2xl p-5 space-y-3 border"
      style={{
        backgroundColor: "var(--lw-card, #0c1328)",
        borderColor: "var(--lw-accent-border, rgba(16,185,129,0.35))",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <h3
          className="text-lg sm:text-xl font-black"
          style={{ color: "var(--lw-text, #f1f5f9)" }}
        >
          Visual Guide (LibreOffice Writer)
        </h3>
        <span
          className="text-xs font-mono font-bold"
          style={{ color: "var(--lw-accent, #34d399)" }}
        >
          REAL SCREENSHOT
        </span>
      </div>

      {!missing ? (
        <div
          className="rounded-2xl overflow-hidden border"
          style={{
            backgroundColor: "var(--lw-card-alt, #090f20)",
            borderColor: "var(--lw-border, #1e293b)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot.src}
            alt={shot.title}
            onError={() => setMissing(true)}
            className="w-full h-auto max-h-[420px] object-contain bg-[#040812] block"
          />
          <div className="p-4 space-y-1">
            <div
              className="text-base font-extrabold"
              style={{ color: "var(--lw-text, #f1f5f9)" }}
            >
              {shot.title}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--lw-muted, #94a3b8)" }}
            >
              {shot.caption}
            </p>
          </div>
        </div>
      ) : (
        <div
          className="p-5 rounded-xl border border-dashed text-center space-y-2"
          style={{
            backgroundColor: "var(--lw-card-alt, #090f20)",
            borderColor: "var(--lw-border, #334155)",
          }}
        >
          <ImageIcon
            className="w-7 h-7 mx-auto"
            style={{ color: "var(--lw-accent, #34d399)" }}
          />
          <div
            className="text-sm sm:text-base font-bold"
            style={{ color: "var(--lw-text, #e2e8f0)" }}
          >
            Save screenshot as{" "}
            <code className="font-mono" style={{ color: "var(--lw-accent, #34d399)" }}>
              {shot.src}
            </code>
          </div>
          <p className="text-sm" style={{ color: "var(--lw-muted, #94a3b8)" }}>
            Capture in LibreOffice Writer (<code>Win + Shift + S</code>) and drop into{" "}
            <code className="font-mono">public\images\libre\</code>.
          </p>
        </div>
      )}
    </section>
  );
}
