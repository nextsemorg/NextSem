"use client";

import React, { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

interface Win11BasicIdeProps {
  lessonId: number;
  procName: string;
  defaultCode: string;
  userEmail?: string | null;
  code: string;
  onChangeCode: (nextCode: string) => void;
  onEvaluatedOutput?: (output: string) => void;
}

export function validateStarBasic(code: string): string | null {
  if (!/\bSub\s+[a-zA-Z_]\w*\s*\(\)/i.test(code)) {
    return "Line 1: Missing 'Sub MacroName()' at the start.";
  }
  if (!/\bEnd\s+Sub\b/i.test(code)) {
    return "Missing 'End Sub' at the end of your macro.";
  }
  const lines = code.split(/\r?\n/);
  let ifDepth = 0;
  let forDepth = 0;
  let doDepth = 0;
  let selectDepth = 0;
  let funcDepth = 0;
  let hasMsgBox = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    const ln = i + 1;
    if (!raw || raw.startsWith("'") || /^REM\b/i.test(raw)) continue;

    // Unclosed double quotes check
    const quoteCount = (raw.match(/"/g) || []).length;
    if (quoteCount % 2 !== 0) {
      return `Line ${ln}: Unclosed quote (") — check your string.`;
    }

    if (/^(Sub\s+[a-zA-Z_]\w*\s*\(\)|End\s+Sub)$/i.test(raw)) continue;
    if (/^Function\s+[a-zA-Z_]\w*\s*\([^)]*\)(\s+As\s+[a-zA-Z_]\w*)?$/i.test(raw)) {
      funcDepth++;
      continue;
    }
    if (/^End\s+Function$/i.test(raw)) {
      if (funcDepth <= 0) return `Line ${ln}: 'End Function' without matching 'Function'.`;
      funcDepth--;
      continue;
    }
    if (/^Dim\s+[a-zA-Z_]\w*(\(\d+\))?(\s+As\s+[a-zA-Z_]\w*)?$/i.test(raw)) continue;
    if (/^On\s+Error\s+(Resume\s+Next|GoTo\s+\w+)$/i.test(raw)) continue;
    if (/^Do\s+While\s+.+$/i.test(raw)) {
      doDepth++;
      continue;
    }
    if (/^Loop$/i.test(raw)) {
      if (doDepth <= 0) return `Line ${ln}: 'Loop' without matching 'Do While'.`;
      doDepth--;
      continue;
    }
    if (/^Select\s+Case\s+.+$/i.test(raw)) {
      selectDepth++;
      continue;
    }
    if (/^Case(\s+Else|\s+.+)$/i.test(raw)) {
      if (selectDepth <= 0) return `Line ${ln}: 'Case' without matching 'Select Case'.`;
      continue;
    }
    if (/^End\s+Select$/i.test(raw)) {
      if (selectDepth <= 0) return `Line ${ln}: 'End Select' without matching 'Select Case'.`;
      selectDepth--;
      continue;
    }
    if (/^If\s+.+\s+Then$/i.test(raw)) {
      ifDepth++;
      continue;
    }
    if (/^Else$/i.test(raw)) {
      if (ifDepth <= 0) return `Line ${ln}: 'Else' without matching 'If ... Then'.`;
      continue;
    }
    if (/^End\s+If$/i.test(raw)) {
      if (ifDepth <= 0) return `Line ${ln}: 'End If' without matching 'If ... Then'.`;
      ifDepth--;
      continue;
    }
    if (/^For\s+[a-zA-Z_]\w*\s*=\s*-?\d+\s+To\s+-?\d+$/i.test(raw)) {
      forDepth++;
      continue;
    }
    if (/^Next(\s+[a-zA-Z_]\w*)?$/i.test(raw)) {
      if (forDepth <= 0) return `Line ${ln}: 'Next' without matching 'For ... To ...'.`;
      forDepth--;
      continue;
    }
    if (/^MsgBox\s+.+$/i.test(raw)) {
      hasMsgBox = true;
      continue;
    }
    if (/^[a-zA-Z_]\w*(\([^)]+\))?\s*=\s*.+$/.test(raw)) continue;

    const firstWord = raw.split(/\s+/)[0];
    return `Line ${ln}: Unknown command '${firstWord}'. Check spelling or click Reset to Default.`;
  }

  if (ifDepth > 0) {
    return "Missing 'End If' for your 'If ... Then' block.";
  }
  if (forDepth > 0) {
    return "Missing 'Next' for your 'For ... To ...' loop.";
  }
  if (doDepth > 0) {
    return "Missing 'Loop' for your 'Do While' loop.";
  }
  if (selectDepth > 0) {
    return "Missing 'End Select' for your 'Select Case' block.";
  }
  if (funcDepth > 0) {
    return "Missing 'End Function' for your 'Function' block.";
  }
  if (!hasMsgBox) {
    return "Add a MsgBox line so your macro shows an output!";
  }
  return null;
}

type UserFunc = { param: string; body: string[] };

function evalSinglePart(
  rawPart: string,
  vars: Record<string, string | number>,
  funcs: Record<string, UserFunc> = {}
): string {
  const p = rawPart.trim();
  if ((p.startsWith('"') && p.endsWith('"')) || (p.startsWith("'") && p.endsWith("'"))) {
    return p.slice(1, -1);
  }
  if (/^Date\(\)$/i.test(p)) return new Date().toLocaleDateString("en-IN");
  if (/^Time\(\)$/i.test(p)) return new Date().toLocaleTimeString("en-IN");
  if (/^Now\(\)$/i.test(p)) return new Date().toLocaleString("en-IN");

  const fnCall = p.match(/^([a-zA-Z_]\w*)\((.+)\)$/);
  if (fnCall) {
    const fnName = fnCall[1];
    const argRaw = fnCall[2].trim();
    const argVal = evalSinglePart(argRaw, vars, funcs);
    const low = fnName.toLowerCase();
    if (low === "ucase") return argVal.toUpperCase();
    if (low === "lcase") return argVal.toLowerCase();
    if (low === "trim") return argVal.trim();
    if (low === "len") return String(argVal.length);

    // Array lookup e.g. items(1) or items(i)
    const arrKey = `${fnName}(${argVal})`;
    if (arrKey in vars) return String(vars[arrKey]);

    // User-defined Function lookup
    if (funcs[low]) {
      const fnDef = funcs[low];
      const localVars: Record<string, string | number> = {
        ...vars,
        [fnDef.param]: /^-?\d+(\.\d+)?$/.test(argVal) ? Number(argVal) : argVal,
      };
      for (const bLine of fnDef.body) {
        const assign = bLine.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
        if (assign) {
          const v = evalExpr(assign[2], localVars, funcs);
          localVars[assign[1]] = /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v;
        }
      }
      return String(localVars[fnName] ?? localVars[low] ?? "");
    }
  }

  // Simple binary arithmetic: a + b, a - b, a * b, a / b, a Mod b
  const mathMatch = p.match(/^(.+?)\s*(\+|-|\*|\/|\bMod\b)\s*(.+)$/i);
  if (mathMatch) {
    const left = Number(evalSinglePart(mathMatch[1], vars, funcs));
    const right = Number(evalSinglePart(mathMatch[3], vars, funcs));
    const op = mathMatch[2].toLowerCase();
    if (!Number.isNaN(left) && !Number.isNaN(right)) {
      if (op === "+") return String(left + right);
      if (op === "-") return String(left - right);
      if (op === "*") return String(left * right);
      if (op === "/") return right === 0 ? "0" : String(Math.round((left / right) * 100) / 100);
      if (op === "mod") return right === 0 ? "0" : String(left % right);
    }
  }

  if (p in vars) return String(vars[p]);
  if (/^-?\d+(\.\d+)?$/.test(p)) return p;
  return p.replace(/^"|"$/g, "");
}

function evalExpr(
  expr: string,
  vars: Record<string, string | number>,
  funcs: Record<string, UserFunc> = {}
): string {
  const parts = expr.split("&").map((p) => p.trim());
  return parts.map((p) => evalSinglePart(p, vars, funcs)).join("");
}

function evalCondition(cond: string, vars: Record<string, string | number>): boolean {
  const m = cond.match(/^([a-zA-Z_]\w*)\s*(>=|<=|<>|=|>|<)\s*(.+)$/);
  if (!m) return false;
  const [, vName, op, rhsRaw] = m;
  const lhsVal = vars[vName] ?? 0;
  const rhsStr = evalExpr(rhsRaw, vars);
  const lhsNum = Number(lhsVal);
  const rhsNum = Number(rhsStr);
  const bothNum = !Number.isNaN(lhsNum) && !Number.isNaN(rhsNum) && rhsStr !== "";
  const a = bothNum ? lhsNum : String(lhsVal);
  const b = bothNum ? rhsNum : rhsStr;
  switch (op) {
    case ">=": return a >= b;
    case "<=": return a <= b;
    case ">": return a > b;
    case "<": return a < b;
    case "=": return a === b;
    case "<>": return a !== b;
    default: return false;
  }
}

export default function Win11BasicIde({
  lessonId,
  procName,
  defaultCode,
  userEmail,
  code,
  onChangeCode,
  onEvaluatedOutput,
}: Win11BasicIdeProps) {
  const [stage, setStage] = useState<"idle" | "input" | "msg" | "err">("idle");
  const [inputPrompt, setInputPrompt] = useState("Enter value:");
  const [inputTargetVar, setInputTargetVar] = useState("userName");
  const [inputVal, setInputVal] = useState("Riya");
  const [msgText, setMsgText] = useState("");
  const [pendingLines, setPendingLines] = useState<string[]>([]);
  const [pendingVars, setPendingVars] = useState<Record<string, string | number>>({});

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, storageKey]);

  const handleEdit = (val: string) => {
    onChangeCode(val);
    try {
      localStorage.setItem(storageKey, val);
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    onChangeCode(defaultCode);
    setStage("idle");
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const executeLines = (lines: string[], startIdx: number, vars: Record<string, string | number>) => {
    // Pre-scan any Function definitions in the module
    const funcs: Record<string, UserFunc> = {};
    for (let f = 0; f < lines.length; f++) {
      const fTrim = lines[f].trim();
      const fnM = fTrim.match(/^Function\s+([a-zA-Z_]\w*)\s*\(\s*([a-zA-Z_]\w*)/i);
      if (fnM) {
        const fnName = fnM[1].toLowerCase();
        const param = fnM[2];
        const body: string[] = [];
        for (let g = f + 1; g < lines.length; g++) {
          const gTrim = lines[g].trim();
          if (/^End\s+Function$/i.test(gTrim)) {
            f = g;
            break;
          }
          body.push(gTrim);
        }
        funcs[fnName] = { param, body };
      }
    }

    let skipElse = false;
    let inIfBlock = false;
    let condResult = false;
    let inFunction = false;

    for (let i = startIdx; i < lines.length; i++) {
      const raw = lines[i].trim();
      if (!raw || raw.startsWith("'") || raw.toUpperCase().startsWith("REM")) continue;
      if (/^Function\s+/i.test(raw)) {
        inFunction = true;
        continue;
      }
      if (/^End\s+Function$/i.test(raw)) {
        inFunction = false;
        continue;
      }
      if (inFunction) continue;
      if (/^(Sub\s+|End\s+Sub|Dim\s+|On\s+Error\s+)/i.test(raw)) continue;

      const ifMatch = raw.match(/^If\s+(.+?)\s+Then$/i);
      if (ifMatch) {
        inIfBlock = true;
        condResult = evalCondition(ifMatch[1], vars);
        skipElse = condResult;
        continue;
      }
      if (/^Else$/i.test(raw)) {
        if (inIfBlock) condResult = !skipElse;
        continue;
      }
      if (/^End\s+If$/i.test(raw)) {
        inIfBlock = false;
        continue;
      }
      if (inIfBlock && !condResult) continue;

      const forMatch = raw.match(/^For\s+([a-zA-Z_]\w*)\s*=\s*(-?\d+)\s+To\s+(-?\d+)$/i);
      if (forMatch) {
        const loopVar = forMatch[1];
        const startVal = Number(forMatch[2]);
        const endVal = Number(forMatch[3]);
        let nextIdx = -1;
        for (let k = i + 1; k < lines.length; k++) {
          if (/^Next(\s+[a-zA-Z_]\w*)?$/i.test(lines[k].trim())) {
            nextIdx = k;
            break;
          }
        }
        if (nextIdx !== -1) {
          const loopMsgs: string[] = [];
          const maxIter = Math.min(endVal, startVal + 50);
          for (let v = startVal; v <= maxIter; v++) {
            vars[loopVar] = v;
            for (let k = i + 1; k < nextIdx; k++) {
              const bRaw = lines[k].trim();
              if (!bRaw || bRaw.startsWith("'") || /^REM\b/i.test(bRaw)) continue;
              const bAssign = bRaw.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
              if (bAssign) {
                const valStr = evalExpr(bAssign[2], vars);
                vars[bAssign[1]] = /^-?\d+(\.\d+)?$/.test(valStr) ? Number(valStr) : valStr;
                continue;
              }
              const bMsg = bRaw.match(/^MsgBox\s+(.+)$/i);
              if (bMsg) {
                loopMsgs.push(evalExpr(bMsg[1], vars));
              }
            }
          }
          if (loopMsgs.length > 0) {
            const joined = loopMsgs.join(" | ");
            setMsgText(joined);
            onEvaluatedOutput?.(joined);
            setStage("msg");
            return;
          }
          i = nextIdx;
          continue;
        }
      }

      const doMatch = raw.match(/^Do\s+While\s+(.+)$/i);
      if (doMatch) {
        let loopEnd = -1;
        for (let k = i + 1; k < lines.length; k++) {
          if (/^Loop$/i.test(lines[k].trim())) {
            loopEnd = k;
            break;
          }
        }
        if (loopEnd !== -1) {
          const loopMsgs: string[] = [];
          let guard = 0;
          while (evalCondition(doMatch[1], vars) && guard < 50) {
            guard++;
            for (let k = i + 1; k < loopEnd; k++) {
              const bRaw = lines[k].trim();
              if (!bRaw || bRaw.startsWith("'") || /^REM\b/i.test(bRaw)) continue;
              const bAssign = bRaw.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
              if (bAssign) {
                const valStr = evalExpr(bAssign[2], vars, funcs);
                vars[bAssign[1]] = /^-?\d+(\.\d+)?$/.test(valStr) ? Number(valStr) : valStr;
                continue;
              }
              const bMsg = bRaw.match(/^MsgBox\s+(.+)$/i);
              if (bMsg) {
                loopMsgs.push(evalExpr(bMsg[1], vars, funcs));
              }
            }
          }
          if (loopMsgs.length > 0) {
            const joined = loopMsgs.join(" | ");
            setMsgText(joined);
            onEvaluatedOutput?.(joined);
            setStage("msg");
            return;
          }
          i = loopEnd;
          continue;
        }
      }

      const selMatch = raw.match(/^Select\s+Case\s+(.+)$/i);
      if (selMatch) {
        const targetVal = evalExpr(selMatch[1], vars, funcs);
        let endSel = -1;
        for (let k = i + 1; k < lines.length; k++) {
          if (/^End\s+Select$/i.test(lines[k].trim())) {
            endSel = k;
            break;
          }
        }
        if (endSel !== -1) {
          let activeBranch = false;
          let matchedAny = false;
          for (let k = i + 1; k < endSel; k++) {
            const sRaw = lines[k].trim();
            if (/^Case\s+Else$/i.test(sRaw)) {
              activeBranch = !matchedAny;
              continue;
            }
            const caseM = sRaw.match(/^Case\s+(.+)$/i);
            if (caseM) {
              if (matchedAny) {
                activeBranch = false;
              } else {
                const cmpVal = evalExpr(caseM[1], vars, funcs);
                activeBranch = String(targetVal) === String(cmpVal);
                if (activeBranch) matchedAny = true;
              }
              continue;
            }
            if (!activeBranch) continue;
            const sAssign = sRaw.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
            if (sAssign) {
              const valStr = evalExpr(sAssign[2], vars, funcs);
              vars[sAssign[1]] = /^-?\d+(\.\d+)?$/.test(valStr) ? Number(valStr) : valStr;
              continue;
            }
            const sMsg = sRaw.match(/^MsgBox\s+(.+)$/i);
            if (sMsg) {
              const out = evalExpr(sMsg[1], vars, funcs);
              setMsgText(out);
              onEvaluatedOutput?.(out);
              setStage("msg");
              return;
            }
          }
          i = endSel;
          continue;
        }
      }

      const inputMatch = raw.match(/^([a-zA-Z_]\w*)\s*=\s*InputBox\((.+)\)$/i);
      if (inputMatch) {
        const varName = inputMatch[1];
        const promptText = evalExpr(inputMatch[2].split(",")[0], vars, funcs);
        setInputTargetVar(varName);
        setInputPrompt(promptText || "Enter value:");
        setPendingVars({ ...vars });
        setPendingLines(lines.slice(i + 1));
        setStage("input");
        return;
      }

      const arrAssign = raw.match(/^([a-zA-Z_]\w*)\(([^)]+)\)\s*=\s*(.+)$/);
      if (arrAssign) {
        const idxVal = evalExpr(arrAssign[2], vars, funcs);
        const valStr = evalExpr(arrAssign[3], vars, funcs);
        vars[`${arrAssign[1]}(${idxVal})`] = /^-?\d+(\.\d+)?$/.test(valStr) ? Number(valStr) : valStr;
        continue;
      }

      const assignMatch = raw.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assignMatch) {
        const valStr = evalExpr(assignMatch[2], vars, funcs);
        vars[assignMatch[1]] = /^-?\d+(\.\d+)?$/.test(valStr) ? Number(valStr) : valStr;
        continue;
      }

      const msgMatch = raw.match(/^MsgBox\s+(.+)$/i);
      if (msgMatch) {
        const out = evalExpr(msgMatch[1], vars, funcs);
        setMsgText(out);
        onEvaluatedOutput?.(out);
        setStage("msg");
        return;
      }
    }
  };

  const handleRun = () => {
    const err = validateStarBasic(code);
    if (err) {
      setMsgText(err);
      setStage("err");
      return;
    }
    const lines = code.split(/\r?\n/);
    executeLines(lines, 0, {});
  };

  const handleInputOk = () => {
    const nextVars: Record<string, string | number> = {
      ...pendingVars,
      [inputTargetVar]: inputVal.trim() || "Student",
    };
    setStage("idle");
    executeLines(pendingLines, 0, nextVars);
  };

  const lineCount = Math.max(4, code.split(/\r?\n/).length);

  return (
    <div className="rounded-lg border border-[#3d3d3d] bg-[#1f1f1f] text-[#f3f3f3] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] font-sans text-left">
      {/* Win11 App Title Bar */}
      <div className="flex items-center justify-between pl-3.5 bg-[#181818] border-b border-[#2e2e2e] select-none">
        <div className="flex items-center gap-2 py-2">
          <span className="w-4 h-4 rounded-[3px] bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-[9px] font-black text-emerald-300">
            L
          </span>
          <span className="text-xs font-medium text-[#e5e5e5] truncate">
            My Macros.Standard — LibreOffice Basic
          </span>
        </div>
        <div className="flex items-center">
          <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2212;</span>
          <span className="w-11 h-8 flex items-center justify-center text-[11px] text-[#cccccc]">&#x25A1;</span>
          <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2715;</span>
        </div>
      </div>

      {/* Win11 Menu Bar */}
      <div className="flex items-center gap-4 px-3.5 py-1.5 bg-[#202020] border-b border-[#2e2e2e] text-[11px] text-[#cccccc]">
        <span>File</span>
        <span className="text-white font-semibold">Edit</span>
        <span>View</span>
        <span>Tools</span>
        <span>Run</span>
        <span>Help</span>
      </div>

      {/* Toolbar: Module Badge + Reset + Run BASIC (F5) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#252525] border-b border-[#333333]">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-[#323232] border border-[#444] font-mono text-[11px] text-emerald-300">
            Module1 &bull; {procName}
          </span>
          <span className="hidden sm:inline text-[11px] text-[#9e9e9e]">
            Editable • Auto-saved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            title="Reset code to lesson default"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-[#333333] hover:bg-[#444444] border border-[#555555] text-[#e5e5e5] text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset to Default</span>
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold shadow-sm cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Run BASIC (F5)</span>
          </button>
        </div>
      </div>

      {/* Split IDE Body */}
      <div className="relative grid grid-cols-1 sm:grid-cols-12 min-h-[220px] bg-[#1b1b1b]">
        <div className="hidden sm:block sm:col-span-4 border-r border-[#2e2e2e] bg-[#202020] p-3 text-xs font-mono text-[#cccccc] space-y-1">
          <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-2">
            Object Catalog
          </div>
          <div>&#x25BE; My Macros</div>
          <div className="pl-3">&#x25BE; Standard</div>
          <div className="pl-6 py-0.5 px-1.5 rounded bg-[#2d3b4e] text-[#60cdff] font-bold">
            Module1
          </div>
          <div className="pl-9 text-[#9cdcfe]">{procName}</div>
        </div>

        <div className="sm:col-span-8 p-3 font-mono text-sm leading-relaxed flex gap-3">
          <div className="text-right text-[#6e7681] select-none pt-1">
            {Array.from({ length: lineCount }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <textarea
            value={code}
            onChange={(e) => handleEdit(e.target.value)}
            spellCheck={false}
            rows={Math.max(6, lineCount)}
            className="flex-1 w-full bg-transparent text-[#dcdcaa] font-mono text-sm leading-relaxed resize-none focus:outline-none pt-1"
            aria-label="LibreOffice Basic Code Editor"
          />
        </div>

        {/* Win11 InputBox Dialog */}
        {stage === "input" && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3">
            <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                <span className="text-[11px] font-semibold">LibreOffice 24.8 — Input</span>
                <button type="button" onClick={() => setStage("idle")} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
              </div>
              <div className="p-4 space-y-3">
                <label className="block text-xs font-medium text-[#e5e5e5]">{inputPrompt}</label>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-[4px] bg-[#1a1a1a] border border-[#60cdff] text-xs text-white focus:outline-none"
                />
              </div>
              <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end gap-2">
                <button type="button" onClick={() => setStage("idle")} className="px-3 py-1 rounded-[4px] bg-[#333] text-xs font-semibold cursor-pointer">Cancel</button>
                <button type="button" onClick={handleInputOk} className="px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer">OK</button>
              </div>
            </div>
          </div>
        )}

        {/* Win11 MsgBox / Error Dialog */}
        {(stage === "msg" || stage === "err") && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3">
            <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                <span className="text-[11px] font-semibold">LibreOffice 24.8</span>
                <button type="button" onClick={() => setStage("idle")} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
              </div>
              <div className="px-4 py-5 flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    stage === "err" ? "bg-[#f1707a] text-[#1a1a1a]" : "bg-[#60cdff] text-[#1a1a1a]"
                  }`}
                >
                  {stage === "err" ? "!" : "i"}
                </span>
                <p className="text-xs sm:text-sm font-medium text-white">{msgText}</p>
              </div>
              <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end">
                <button type="button" onClick={() => setStage("idle")} className="min-w-[84px] px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer">OK</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
