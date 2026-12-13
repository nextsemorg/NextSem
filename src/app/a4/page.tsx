"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText, Printer } from "lucide-react";

const PLAIN_ID = "1IDvx5TbxeWkoJkHueoN1_gsC1f_wKm8I";
const RULED_ID = "1aLc8xSkaTHFU-sdTSjteTnGTGq-Z4txM";

export default function BlankA4Page() {
  const [selected, setSelected] = useState<"plain" | "ruled">("plain");
  const activeId = selected === "plain" ? PLAIN_ID : RULED_ID;
  const activeName =
    selected === "plain"
      ? "NextSem_Blank_A4_Plain.pdf"
      : "NextSem_Blank_A4_Ruled_Notebook.pdf";

  return (
    <div className="min-h-screen bg-[#070912] text-slate-100 pb-16">
      {/* Screen UI */}
      <div className="print:hidden">
        <header className="border-b border-slate-800 bg-[#0d1020]/95 px-4 py-4 sm:px-8">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>NextSem</span>
              </Link>
              <div>
                <h1 className="text-base sm:text-lg font-black text-white">
                  Blank A4 Size PDF (210mm × 297mm)
                </h1>
                <p className="text-xs font-mono text-slate-400">
                  nextsem.online/a4 • Print-Ready Plain &amp; Ruled A4 Templates
                </p>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>1-Click Print A4</span>
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-8 pt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => setSelected("plain")}
              className={`p-4 rounded-2xl border cursor-pointer transition space-y-3 ${
                selected === "plain"
                  ? "bg-emerald-950/30 border-emerald-400/60"
                  : "bg-[#0e1224] border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Blank A4 Plain PDF</span>
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  595 × 842 pt
                </span>
              </div>
              <p className="text-xs text-slate-400">
                100% pure blank white A4 page for printing, cover dividers, or blank sheet insertion.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://drive.google.com/file/d/${PLAIN_ID}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-400/40 text-emerald-200 text-xs font-mono font-bold inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={`https://drive.google.com/uc?export=download&id=${PLAIN_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div
              onClick={() => setSelected("ruled")}
              className={`p-4 rounded-2xl border cursor-pointer transition space-y-3 ${
                selected === "ruled"
                  ? "bg-emerald-950/30 border-emerald-400/60"
                  : "bg-[#0e1224] border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-sky-400" />
                  <span>Blank A4 Ruled Notebook PDF</span>
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  A4 Ruled
                </span>
              </div>
              <p className="text-xs text-slate-400">
                A4 ruled sheet with light horizontal lines and red notebook margin for assignments &amp; notes.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://drive.google.com/file/d/${RULED_ID}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/35 border border-sky-400/40 text-sky-200 text-xs font-mono font-bold inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={`https://drive.google.com/uc?export=download&id=${RULED_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="rounded-2xl border border-slate-800 bg-[#0e1224] p-3 space-y-2">
            <div className="flex items-center justify-between px-1 text-xs font-mono text-slate-400">
              <span>Preview: {activeName}</span>
              <a
                href={`https://drive.google.com/file/d/${activeId}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                <span>Full Screen</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <iframe
              src={`https://drive.google.com/file/d/${activeId}/preview`}
              className="w-full h-[540px] rounded-xl bg-white border border-slate-700"
              title={activeName}
            />
          </div>
        </main>
      </div>

      {/* Print-only pure A4 sheet */}
      <div className="hidden print:block w-[210mm] h-[297mm] bg-white" />
    </div>
  );
}
