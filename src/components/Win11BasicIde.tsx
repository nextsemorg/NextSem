"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bug, Eye, FolderTree, Play, RotateCcw, Square, StepForward, Terminal } from "lucide-react";
import { StarBasicRuntime, validateStarBasic, validateStarBasicDiagnostics } from "@/lib/starBasicEngine";

export { validateStarBasic };

interface Win11BasicIdeProps {
  lessonId: number;
  procName: string;
  defaultCode: string;
  userEmail?: string | null;
  code: string;
  onChangeCode: (nextCode: string) => void;
  onEvaluatedOutput?: (output: string) => void;
  sampleCodeImg?: string;
  expectedAppImg?: string;
}

const KEYWORD_RE =
  /\b(Sub|End\s+Sub|Function|End\s+Function|Dim|As|Integer|String|Double|Boolean|Long|Variant|If|Then|ElseIf|Else|End\s+If|For|To|Step|Next|Do|While|Until|Loop|Select|Case|End\s+Select|Exit|Call|On\s+Error|Resume\s+Next|GoTo|Option\s+Explicit|And|Or|Not|Mod|True|False)\b/gi;
const BUILTIN_RE =
  /\b(MsgBox|InputBox|Print|Date|Time|Now|Year|Month|Day|UCase|LCase|Trim|LTrim|RTrim|Len|Left|Right|Mid|InStr|Replace|Val|CInt|CDbl|CStr|CLng|Int|Round|Abs|Sqr|Format|vbNewLine|vbCrLf|vbTab)\b/gi;

function renderHighlightedLine(line: string): React.ReactNode {
  if (!line) return "\u00A0";
  // Split comment outside quotes
  let inQ = false;
  let commentIdx = -1;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '"') inQ = !inQ;
    else if (line[i] === "'" && !inQ) {
      commentIdx = i;
      break;
    }
  }
  const codePart = commentIdx === -1 ? line : line.slice(0, commentIdx);
  const commentPart = commentIdx === -1 ? "" : line.slice(commentIdx);

  if (/^\s*REM\b/i.test(codePart)) {
    return <span className="text-[#6a9955] italic">{line}</span>;
  }

  // Tokenize strings vs code
  const tokens: React.ReactNode[] = [];
  const strRe = /"[^"]*"/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let keyIdx = 0;
  while ((m = strRe.exec(codePart)) !== null) {
    if (m.index > last) {
      tokens.push(highlightCodeChunk(codePart.slice(last, m.index), `c-${keyIdx++}`));
    }
    tokens.push(
      <span key={`s-${keyIdx++}`} className="text-[#ce9178]">
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < codePart.length) {
    tokens.push(highlightCodeChunk(codePart.slice(last), `c-${keyIdx++}`));
  }

  return (
    <>
      {tokens}
      {commentPart && <span className="text-[#6a9955] italic">{commentPart}</span>}
    </>
  );
}

function highlightCodeChunk(chunk: string, baseKey: string): React.ReactNode {
  const combinedRe = new RegExp(
    `(${KEYWORD_RE.source}|${BUILTIN_RE.source}|\\b\\d+(?:\\.\\d+)?\\b)`,
    "gi"
  );
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = combinedRe.exec(chunk)) !== null) {
    if (m.index > last) {
      parts.push(chunk.slice(last, m.index));
    }
    const tok = m[0];
    if (/^\d/.test(tok)) {
      parts.push(
        <span key={`${baseKey}-n-${idx++}`} className="text-[#b5cea8]">
          {tok}
        </span>
      );
    } else if (new RegExp(`^(${BUILTIN_RE.source})$`, "i").test(tok)) {
      parts.push(
        <span key={`${baseKey}-b-${idx++}`} className="text-[#dcdcaa] font-semibold">
          {tok}
        </span>
      );
    } else {
      parts.push(
        <span key={`${baseKey}-k-${idx++}`} className="text-[#569cd6] font-semibold">
          {tok}
        </span>
      );
    }
    last = m.index + tok.length;
  }
  if (last < chunk.length) {
    parts.push(chunk.slice(last));
  }
  return <React.Fragment key={baseKey}>{parts}</React.Fragment>;
}

export default function Win11BasicIde({
  lessonId,
  procName,
  defaultCode,
  userEmail,
  code,
  onChangeCode,
  onEvaluatedOutput,
  sampleCodeImg,
  expectedAppImg,
}: Win11BasicIdeProps) {
  const [showSampleImg, setShowSampleImg] = useState(false);
  const [showExpectedImg, setShowExpectedImg] = useState(false);
  const [showWatch, setShowWatch] = useState(true);
  const [showCatalog, setShowCatalog] = useState(false);
  const [stage, setStage] = useState<"idle" | "input" | "msg" | "err">("idle");
  const [isStepping, setIsStepping] = useState(false);
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [runtimeErrorLine, setRuntimeErrorLine] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState<{ ln: number; col: number }>({ ln: 1, col: 1 });
  const [inputPrompt, setInputPrompt] = useState("Enter value:");
  const [inputTargetVar, setInputTargetVar] = useState("userName");
  const [inputVal, setInputVal] = useState("Riya");
  const [msgText, setMsgText] = useState("");
  const [watchVars, setWatchVars] = useState<Record<string, string | number>>({});
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const runtimeRef = useRef<StarBasicRuntime | null>(null);
  const stepModeRef = useRef<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);

  const storageKey = userEmail
    ? `nextsem_vba_code_${userEmail}_L${lessonId}`
    : `nextsem_vba_code_guest_L${lessonId}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && saved.trim()) {
        onChangeCode(saved);
      } else {
        onChangeCode(defaultCode);
      }
    } catch {
      onChangeCode(defaultCode);
    }
    setStage("idle");
    setIsStepping(false);
    setActiveLine(null);
    setWatchVars({});
    setConsoleLogs([]);
    runtimeRef.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, storageKey]);

  const diagnostics = useMemo(() => validateStarBasicDiagnostics(code), [code]);
  const liveSyntaxError = diagnostics[0]?.message ?? null;
  const errorLineSet = useMemo(() => {
    const s = new Set<number>(diagnostics.map((d) => d.lineNumber));
    if (runtimeErrorLine) s.add(runtimeErrorLine);
    return s;
  }, [diagnostics, runtimeErrorLine]);

  const jumpToLine = (ln: number) => {
    const el = textareaRef.current;
    if (!el) return;
    const lines = code.split(/\r?\n/);
    let offset = 0;
    for (let i = 0; i < Math.min(ln - 1, lines.length); i++) {
      offset += lines[i].length + 1;
    }
    el.focus();
    el.setSelectionRange(offset, offset + (lines[ln - 1]?.length ?? 0));
    setCursorPos({ ln, col: 1 });
  };

  const handleEdit = (val: string) => {
    setRuntimeErrorLine(null);
    onChangeCode(val);
    try {
      localStorage.setItem(storageKey, val);
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    onChangeCode(defaultCode);
    handleStopDebug();
    setConsoleLogs([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const handleStopDebug = () => {
    runtimeRef.current = null;
    stepModeRef.current = false;
    setIsStepping(false);
    setActiveLine(null);
    setStage("idle");
  };

  const applyRuntimeResult = (res: ReturnType<StarBasicRuntime["step"]>) => {
    setWatchVars(res.vars);
    setConsoleLogs(res.outputs);
    setActiveLine(res.lineNumber);

    if (res.outputs.length > 0) {
      onEvaluatedOutput?.(res.outputs.join(" | "));
    }

    if (res.status === "input") {
      setInputTargetVar(res.targetVar || "val");
      setInputPrompt(res.prompt || "Enter value:");
      setStage("input");
    } else if (res.status === "msg") {
      setMsgText(res.message ?? "");
      setStage("msg");
    } else if (res.status === "error") {
      setRuntimeErrorLine(res.lineNumber);
      setMsgText(res.error || "Runtime error");
      setStage("err");
      setIsStepping(false);
      runtimeRef.current = null;
    } else if (res.status === "done") {
      setIsStepping(false);
      setActiveLine(null);
      runtimeRef.current = null;
    }
  };

  const handleRun = () => {
    if (diagnostics.length > 0) {
      setRuntimeErrorLine(diagnostics[0].lineNumber);
      setMsgText(diagnostics[0].message);
      setStage("err");
      return;
    }
    setRuntimeErrorLine(null);
    stepModeRef.current = false;
    setIsStepping(false);
    if (!runtimeRef.current) {
      runtimeRef.current = new StarBasicRuntime(code);
    }
    const res = runtimeRef.current.runUntilPause();
    applyRuntimeResult(res);
  };

  const handleStep = () => {
    if (diagnostics.length > 0) {
      setRuntimeErrorLine(diagnostics[0].lineNumber);
      setMsgText(diagnostics[0].message);
      setStage("err");
      return;
    }
    setRuntimeErrorLine(null);
    stepModeRef.current = true;
    setIsStepping(true);
    if (!runtimeRef.current) {
      runtimeRef.current = new StarBasicRuntime(code);
      setActiveLine(runtimeRef.current.getCurrentLine());
      setWatchVars({});
      setConsoleLogs([]);
      return;
    }
    const res = runtimeRef.current.step();
    applyRuntimeResult(res);
  };

  const continueAfterDialog = () => {
    setStage("idle");
    const rt = runtimeRef.current;
    if (!rt) return;
    if (stepModeRef.current) {
      const snap = rt.getSnapshot();
      setWatchVars(snap.vars);
      setActiveLine(rt.getCurrentLine());
    } else {
      const res = rt.runUntilPause();
      applyRuntimeResult(res);
    }
  };

  const handleInputOk = () => {
    const rt = runtimeRef.current;
    if (rt) {
      rt.provideInput(inputTargetVar, inputVal.trim() || "Student");
    }
    continueAfterDialog();
  };

  const updateCursorInfo = (el: HTMLTextAreaElement) => {
    const pos = el.selectionStart || 0;
    const before = el.value.slice(0, pos);
    const lines = before.split("\n");
    setCursorPos({ ln: lines.length, col: (lines[lines.length - 1] || "").length + 1 });
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "F5") {
      e.preventDefault();
      handleRun();
      return;
    }
    if (e.key === "F8") {
      e.preventDefault();
      handleStep();
      return;
    }
    const el = e.currentTarget;
    if (e.key === "Tab") {
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = code.slice(0, start) + "    " + code.slice(end);
      handleEdit(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const start = el.selectionStart;
      const before = code.slice(0, start);
      const currentLine = before.split("\n").pop() || "";
      const baseIndent = (currentLine.match(/^\s*/) || [""])[0];
      const shouldIndentMore = /^\s*(Sub\b|Function\b|If\b.+\bThen\s*$|ElseIf\b|Else\s*$|For\b|Do\b|Select\s+Case\b|Case\b)/i.test(
        currentLine
      );
      const insert = "\n" + baseIndent + (shouldIndentMore ? "    " : "");
      const next = code.slice(0, start) + insert + code.slice(el.selectionEnd);
      handleEdit(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + insert.length;
      });
    }
  };

  const syncScroll = () => {
    if (textareaRef.current && preRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const codeLines = code.split(/\r?\n/);
  const lineCount = Math.max(6, codeLines.length);
  const watchEntries = Object.entries(watchVars);

  return (
    <div className="rounded-lg border border-[#3d3d3d] bg-[#1f1f1f] text-[#f3f3f3] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] font-sans text-left">
      {/* Win11 App Title Bar */}
      <div className="flex items-center justify-between pl-3.5 bg-[#181818] border-b border-[#2e2e2e] select-none">
        <div className="flex items-center gap-2 py-2">
          <span className="w-4 h-4 rounded-[3px] bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-[9px] font-black text-emerald-300">
            L
          </span>
          <span className="text-xs font-medium text-[#e5e5e5] truncate">
            My Macros.Standard — LibreOffice Basic IDE
          </span>
        </div>
        <div className="flex items-center">
          <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2212;</span>
          <span className="w-11 h-8 flex items-center justify-center text-[11px] text-[#cccccc]">&#x25A1;</span>
          <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2715;</span>
        </div>
      </div>

      {/* Win11 Menu Bar */}
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#202020] border-b border-[#2e2e2e] text-[11px] text-[#cccccc]">
        <div className="flex items-center gap-4">
          <span>File</span>
          <span className="text-white font-semibold">Edit</span>
          <span>View</span>
          <span>Tools</span>
          <span>Run</span>
          <span>Help</span>
        </div>
        <span className="hidden sm:inline text-[10px] text-[#8a8a8a]">
          F5 Run &bull; F8 Step &bull; Tab Indent
        </span>
      </div>

      {/* Toolbar: Module Badge + Preview + Step + Run + Watch */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#252525] border-b border-[#333333]">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-[#323232] border border-[#444] font-mono text-[11px] text-emerald-300">
            Module1 &bull; {procName}
          </span>
          <span className="hidden md:inline text-[11px] text-[#9e9e9e]">
            Editable • Auto-saved
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {sampleCodeImg && (
            <button
              type="button"
              onMouseEnter={() => setShowSampleImg(true)}
              onMouseLeave={() => setShowSampleImg(false)}
              onClick={() => setShowSampleImg((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-200 text-xs font-semibold cursor-pointer transition"
            >
              <span>📷 Sample Code</span>
            </button>
          )}
          {expectedAppImg && (
            <button
              type="button"
              onMouseEnter={() => setShowExpectedImg(true)}
              onMouseLeave={() => setShowExpectedImg(false)}
              onClick={() => setShowExpectedImg((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-200 text-xs font-semibold cursor-pointer transition"
            >
              <img
                src={expectedAppImg}
                alt="Expected Windows App"
                className="w-5 h-3.5 object-cover rounded-[2px] border border-sky-400/40"
              />
              <span>🪟 Expected App</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowCatalog((v) => !v)}
            title="Toggle Object Catalog sidebar"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border text-xs font-semibold cursor-pointer transition ${showCatalog
              ? "bg-sky-500/20 border-sky-400/60 text-sky-200"
              : "bg-[#333333] border-[#555555] text-[#cccccc]"
              }`}
          >
            <FolderTree className="w-3 h-3" />
            <span>Catalog</span>
          </button>
          <button
            type="button"
            onClick={() => setShowWatch((v) => !v)}
            title="Toggle Watch & Output Console"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border text-xs font-semibold cursor-pointer transition ${showWatch
              ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200"
              : "bg-[#333333] border-[#555555] text-[#cccccc]"
              }`}
          >
            <Eye className="w-3 h-3" />
            <span>Watch</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset code to lesson default"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#333333] hover:bg-[#444444] border border-[#555555] text-[#e5e5e5] text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleStep}
            title="Step Into (F8) — execute line by line"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/50 text-amber-200 text-xs font-semibold cursor-pointer"
          >
            {isStepping ? <StepForward className="w-3 h-3" /> : <Bug className="w-3 h-3" />}
            <span>{isStepping ? "Step (F8)" : "Debug (F8)"}</span>
          </button>
          {isStepping && (
            <button
              type="button"
              onClick={handleStopDebug}
              title="Stop Debugging"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/50 text-rose-200 text-xs font-semibold cursor-pointer"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Stop</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold shadow-sm cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isStepping ? "Continue (F5)" : "Run BASIC (F5)"}</span>
          </button>
        </div>
      </div>

      {/* Centered, Unclipped High-Res Hover/Click Preview Panel */}
      {(showSampleImg || showExpectedImg) && (
        <div className="border-b border-[#333333] bg-[#0f1117] p-3 sm:p-4">
          <div className="max-w-2xl mx-auto rounded-xl border border-slate-700 bg-[#141720] p-2.5 shadow-2xl">
            <img
              src={showExpectedImg && expectedAppImg ? expectedAppImg : sampleCodeImg}
              alt={showExpectedImg ? `Lesson ${lessonId} Expected Windows App` : `Lesson ${lessonId} Sample Code`}
              className="w-full max-h-[380px] object-contain rounded-lg"
            />
            <div className="px-2 pt-2 text-[11px] font-bold flex items-center justify-between text-slate-300">
              <span>{showExpectedImg ? "🪟 Expected Windows App & Output" : "📷 Sample Code Reference"}</span>
              <span className="text-[10px] text-slate-400">Move mouse away to auto-close</span>
            </div>
          </div>
        </div>
      )}

      {/* Split IDE Body */}
      <div className="relative grid grid-cols-1 sm:grid-cols-12 min-h-[240px] bg-[#1b1b1b]">
        {showCatalog && (
          <div className="sm:col-span-3 border-b sm:border-b-0 sm:border-r border-[#2e2e2e] bg-[#202020] p-3 text-xs font-mono text-[#cccccc] space-y-1">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-2">
              Object Catalog
            </div>
            <div>&#x25BE; My Macros</div>
            <div className="pl-3">&#x25BE; Standard</div>
            <div className="pl-6 py-0.5 px-1.5 rounded bg-[#2d3b4e] text-[#60cdff] font-bold">
              Module1
            </div>
            <div className="pl-9 text-[#9cdcfe] truncate">{procName}</div>
          </div>
        )}

        {/* Syntax-Highlighted Code Editor */}
        <div className={`${showCatalog ? "sm:col-span-9" : "sm:col-span-12"} p-3 font-mono text-sm leading-6 flex gap-3 overflow-hidden`}>
          <div className="text-right text-[#6e7681] select-none pt-1 pb-6 min-w-[24px]">
            {Array.from({ length: lineCount }, (_, idx) => {
              const ln = idx + 1;
              const isActive = activeLine === ln;
              const hasErr = errorLineSet.has(ln);
              return (
                <div
                  key={idx}
                  className={
                    hasErr
                      ? "text-rose-400 font-black"
                      : isActive
                      ? "text-amber-300 font-black"
                      : ""
                  }
                >
                  {hasErr ? "!" : isActive ? "▶" : ln}
                </div>
              );
            })}
          </div>

          <div className="relative flex-1 min-w-0">
            <pre
              ref={preRef}
              aria-hidden="true"
              className="pointer-events-none m-0 pt-1 pb-6 font-mono text-sm leading-6 whitespace-pre overflow-hidden text-[#d4d4d4]"
            >
              {codeLines.map((lnText, idx) => {
                const ln = idx + 1;
                const isActive = activeLine === ln;
                const hasErr = errorLineSet.has(ln);
                return (
                  <div
                    key={idx}
                    className={
                      hasErr
                        ? "bg-rose-500/20 border-l-2 border-rose-500 -mx-1 px-1 rounded-r underline decoration-rose-400 decoration-wavy underline-offset-4"
                        : isActive
                        ? "bg-amber-500/20 -mx-1 px-1 rounded"
                        : ""
                    }
                  >
                    {renderHighlightedLine(lnText)}
                  </div>
                );
              })}
            </pre>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => {
                handleEdit(e.target.value);
                updateCursorInfo(e.target);
              }}
              onKeyDown={handleEditorKeyDown}
              onKeyUp={(e) => updateCursorInfo(e.currentTarget)}
              onClick={(e) => updateCursorInfo(e.currentTarget)}
              onScroll={syncScroll}
              spellCheck={false}
              rows={lineCount}
              className="absolute inset-0 w-full h-full bg-transparent text-transparent caret-white font-mono text-sm leading-6 resize-none focus:outline-none pt-1 pb-6 whitespace-pre overflow-auto selection:bg-sky-500/35"
              aria-label="LibreOffice Basic Code Editor"
            />
          </div>
        </div>

              {/* Win11 InputBox Dialog */}
              {stage === "input" && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3 z-20">
                  <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                      <span className="text-[11px] font-semibold">LibreOffice 24.8 — Input</span>
                      <button type="button" onClick={handleStopDebug} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
                    </div>
                    <div className="p-4 space-y-3">
                      <label className="block text-xs font-medium text-[#e5e5e5]">{inputPrompt}</label>
                      <input
                        type="text"
                        autoFocus
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleInputOk();
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[4px] bg-[#1a1a1a] border border-[#60cdff] text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end gap-2">
                      <button type="button" onClick={handleStopDebug} className="px-3 py-1 rounded-[4px] bg-[#333] text-xs font-semibold cursor-pointer">Cancel</button>
                      <button type="button" onClick={handleInputOk} className="px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer">OK</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Win11 MsgBox / Error Dialog */}
              {(stage === "msg" || stage === "err") && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3 z-20">
                  <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-sm shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                      <span className="text-[11px] font-semibold">LibreOffice 24.8</span>
                      <button type="button" onClick={() => setStage("idle")} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
                    </div>
                    <div className="px-4 py-5 flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${stage === "err" ? "bg-[#f1707a] text-[#1a1a1a]" : "bg-[#60cdff] text-[#1a1a1a]"
                          }`}
                      >
                        {stage === "err" ? "!" : "i"}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-white whitespace-pre-wrap break-words">{msgText}</p>
                    </div>
                    <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end">
                      <button
                        type="button"
                        onClick={stage === "err" ? () => setStage("idle") : continueAfterDialog}
                        className="min-w-[84px] px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Watch Variables + Output Console Dock */}
            {showWatch && (
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#2e2e2e] bg-[#181818] text-xs font-mono">
                <div className="p-2.5 border-b sm:border-b-0 sm:border-r border-[#2e2e2e]">
                  <div className="flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-1.5">
                    <Eye className="w-3 h-3 text-emerald-400" />
                    <span>Watch (Variables)</span>
                  </div>
                  {watchEntries.length === 0 ? (
                    <div className="text-[11px] text-[#6e7681]">Run (F5) or Step (F8) to inspect variables...</div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                      {watchEntries.map(([k, v]) => (
                        <span
                          key={k}
                          className="px-2 py-0.5 rounded bg-[#252526] border border-[#333] text-[11px]"
                        >
                          <span className="text-[#9cdcfe]">{k}</span>
                          <span className="text-[#888]"> = </span>
                          <span className={typeof v === "number" ? "text-[#b5cea8]" : "text-[#ce9178]"}>
                            {typeof v === "string" ? `"${v}"` : v}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-1.5">
                    <Terminal className="w-3 h-3 text-sky-400" />
                    <span>Immediate / MsgBox Log</span>
                  </div>
                  {consoleLogs.length === 0 ? (
                    <div className="text-[11px] text-[#6e7681]">No output yet.</div>
                  ) : (
                    <div className="space-y-1 max-h-24 overflow-y-auto text-[11px] text-[#e5e5e5]">
                      {consoleLogs.map((log, i) => (
                        <div key={i} className="truncate" title={log}>
                          <span className="text-sky-400 mr-1.5">[{i + 1}]</span>
                          {log}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Live Real-Time Syntax Diagnostics & Cursor Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-1.5 bg-[#007acc]/15 border-t border-[#2e2e2e] text-[11px]">
              <div className="flex items-center gap-2 font-medium">
                {liveSyntaxError ? (
                  <button
                    type="button"
                    onClick={() => jumpToLine(diagnostics[0]?.lineNumber || 1)}
                    title="Click to jump to error line"
                    className="text-rose-300 hover:text-rose-200 underline decoration-dotted cursor-pointer text-left"
                  >
                    ⚠ {diagnostics.length > 1 ? `(${diagnostics.length} errors) ` : ""}{liveSyntaxError}
                  </button>
                ) : (
                  <span className="text-emerald-300">✓ Ready &bull; 0 Syntax Errors</span>
                )}
              </div>
              <div className="text-[#9e9e9e] font-mono">
                Ln {cursorPos.ln}, Col {cursorPos.col} &bull; StarBasic
              </div>
            </div>
          </div>
          );
}
