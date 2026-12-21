"use client";

import React, { useEffect, useState } from "react";
import { Play, RotateCcw, AlertTriangle, Globe } from "lucide-react";

type Win11HtmlIdeProps = {
  lessonId: number;
  fileName: string;
  defaultCode: string;
  onCodeChange?: (code: string) => void;
  onRunSuccess?: () => void;
};

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

/**
 * Beginner-friendly HTML5 validator for Windows 11 HTML IDE.
 * Checks unclosed angle brackets, missing closing tags on common paired elements, and empty input.
 */
export function validateHtmlCode(code: string): string | null {
  const trimmed = code.trim();
  if (!trimmed) {
    return "Your index.html is empty! Write some HTML or click Reset to Default.";
  }

  const lines = code.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const openAngles = (line.match(/</g) || []).length;
    const closeAngles = (line.match(/>/g) || []).length;
    if (openAngles !== closeAngles) {
      return `Line ${i + 1}: Unclosed '<' or '>' bracket — check your HTML tag.`;
    }
  }

  // Strip comments and doctype before checking paired tags
  const clean = code
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<!DOCTYPE[^>]*>/gi, "");

  const stack: string[] = [];
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^>]*)?\/?>/g;
  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(clean)) !== null) {
    const full = match[0];
    const tag = match[1].toLowerCase();
    if (VOID_TAGS.has(tag) || full.endsWith("/>")) continue;

    if (full.startsWith("</")) {
      if (stack.length === 0) {
        return `Unexpected closing tag </${tag}> with no matching <${tag}>.`;
      }
      const top = stack[stack.length - 1];
      if (top !== tag) {
        return `Expected </${top}> before </${tag}>. Check your tag nesting or click Reset to Default.`;
      }
      stack.pop();
    } else {
      stack.push(tag);
    }
  }

  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    return `Missing closing tag </${unclosed}>. Every <${unclosed}> needs </${unclosed}>.`;
  }

  return null;
}

export default function Win11HtmlIde({
  lessonId,
  fileName,
  defaultCode,
  onCodeChange,
  onRunSuccess,
}: Win11HtmlIdeProps) {
  const storageKey = `nextsem_html_code_l${lessonId}`;
  const [code, setCode] = useState(defaultCode);
  const [renderedDoc, setRenderedDoc] = useState(defaultCode);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasRun, setHasRun] = useState(false);
  const [isCoffee, setIsCoffee] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsCoffee(document.documentElement.classList.contains("coffee-theme"));
    };
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) {
        setCode(saved);
        setRenderedDoc(saved);
        onCodeChange?.(saved);
      } else {
        setCode(defaultCode);
        setRenderedDoc(defaultCode);
        onCodeChange?.(defaultCode);
      }
    } catch {
      setCode(defaultCode);
      setRenderedDoc(defaultCode);
    }
    setErrorMsg(null);
    setHasRun(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, defaultCode]);

  const handleEdit = (val: string) => {
    setCode(val);
    onCodeChange?.(val);
    setErrorMsg(null);
    try {
      localStorage.setItem(storageKey, val);
    } catch {
      // ignore storage quota
    }
  };

  const handleReset = () => {
    setCode(defaultCode);
    setRenderedDoc(defaultCode);
    setErrorMsg(null);
    onCodeChange?.(defaultCode);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const handleRun = () => {
    const err = validateHtmlCode(code);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    setRenderedDoc(code);
    setHasRun(true);
    onRunSuccess?.();
  };

  const lineCount = Math.max(code.split(/\r?\n/).length, 8);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/15 bg-[#191b1f] shadow-[0_24px_70px_rgba(0,0,0,0.65)] text-left">
      {/* Windows 11 Pro Dark Mode Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#202328] border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-black text-emerald-300">
            &lt;/&gt;
          </span>
          <span className="text-xs sm:text-sm font-semibold text-slate-200 truncate">
            {fileName} — Visual Studio Code (Windows 11)
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-400 text-xs select-none">
          <span className="hover:text-white">─</span>
          <span className="hover:text-white">▢</span>
          <span className="hover:text-rose-400">✕</span>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#14161a] border-b border-white/10">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono font-bold">
            HTML5
          </span>
          <span>Editable • Auto-saved</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-bold text-slate-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Default
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#38bdf8] hover:bg-sky-300 text-slate-950 text-xs font-black shadow transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Run in Chrome (F5)
          </button>
        </div>
      </div>

      {/* Split Editor + Live Windows 11 Chrome Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {/* Code Editor */}
        <div className="relative flex bg-[#111317] min-h-[260px] max-h-[360px] overflow-auto font-mono text-xs sm:text-sm leading-6">
          <div
            aria-hidden="true"
            className="select-none py-3 px-3 text-right text-slate-600 bg-[#0d0f12] border-r border-white/5 shrink-0"
          >
            {Array.from({ length: lineCount }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <textarea
            value={code}
            onChange={(e) => handleEdit(e.target.value)}
            spellCheck={false}
            aria-label="HTML5 Code Editor"
            className="w-full flex-1 p-3 bg-transparent text-emerald-300 font-mono text-xs sm:text-sm leading-6 resize-none focus:outline-none min-h-[260px]"
          />
        </div>

        {/* Live Chrome Browser Preview */}
        <div className="flex flex-col bg-[#0b0e12] min-h-[260px] max-h-[360px]">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#1c2026] border-b border-white/10 text-xs text-slate-300">
            <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <div className="flex-1 truncate rounded-full bg-[#0f1216] border border-white/10 px-3 py-0.5 font-mono text-[11px] text-slate-300">
              http://localhost:5500/{fileName}
            </div>
            {hasRun && (
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-wider">
                Live
              </span>
            )}
          </div>
          <iframe
            title={`Chrome Preview ${fileName}`}
            sandbox="allow-forms"
            srcDoc={`<!doctype html><html><head><meta charset="utf-8"><style>body{margin:16px;font-family:system-ui,-apple-system,sans-serif;background:${isCoffee ? "#1c1611" : "#0f141c"};color:${isCoffee ? "#f5ebe0" : "#f1f5f9"};line-height:1.55;}a{color:${isCoffee ? "#f59e0b" : "#38bdf8"};font-weight:600;}hr{border:0;border-top:1px solid ${isCoffee ? "#3a2d21" : "#1e293b"};margin:12px 0;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid ${isCoffee ? "#3a2d21" : "#1e293b"};padding:8px;text-align:left;}th{background:${isCoffee ? "#261e17" : "#161e2b"};}input,button{padding:6px 10px;border-radius:6px;border:1px solid ${isCoffee ? "#4a3a2c" : "#334155"};background:${isCoffee ? "#140f0c" : "#090d14"};color:${isCoffee ? "#f5ebe0" : "#f1f5f9"};font-size:14px;}button{background:${isCoffee ? "#d97706" : "#10b981"};color:#052e16;font-weight:700;border:none;cursor:pointer;}</style></head><body>${renderedDoc}</body></html>`}
            className={`w-full flex-1 min-h-[220px] ${isCoffee ? "bg-[#1c1611]" : "bg-[#0f141c]"}`}
          />
        </div>
      </div>

      {/* Windows 11 Inline Error Dialog */}
      {errorMsg && (
        <div className="px-4 py-3 bg-rose-950/70 border-t border-rose-500/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-rose-200 font-semibold">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-bold text-rose-200 shrink-0 cursor-pointer"
          >
            Fix (Reset)
          </button>
        </div>
      )}
    </div>
  );
}
