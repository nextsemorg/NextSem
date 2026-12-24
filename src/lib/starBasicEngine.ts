export interface StarBasicDiagnostic {
  lineNumber: number;
  message: string;
  kind: "syntax" | "runtime";
}

export interface StarBasicVarEntry {
  name: string;
  value: string | number | boolean;
  type: string;
}

export interface StarBasicStepResult {
  status: "running" | "input" | "msg" | "done" | "error";
  lineNumber: number; // 1-indexed
  prompt?: string;
  targetVar?: string;
  message?: string;
  error?: string;
  vars: Record<string, string | number>;
  outputs: string[];
}

interface UserFunc {
  name: string;
  params: string[];
  body: string[];
}

interface UserSub {
  name: string;
  startLine: number;
}

/**
 * Splits a physical line into statements by `:` outside of string literals and comments.
 */
export function splitStatements(rawLine: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < rawLine.length; i++) {
    const ch = rawLine[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      cur += ch;
    } else if (ch === "'" && !inQuotes) {
      break;
    } else if (ch === ":" && !inQuotes) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/**
 * Strips inline comment `'` outside string literals.
 */
function stripInlineComment(line: string): string {
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '"') inQuotes = !inQuotes;
    else if (line[i] === "'" && !inQuotes) return line.slice(0, i).trim();
  }
  return line.trim();
}

/**
 * Validates StarBasic / LibreOffice Basic syntax and returns all line-level diagnostics.
 */
export function validateStarBasicDiagnostics(code: string): StarBasicDiagnostic[] {
  const diags: StarBasicDiagnostic[] = [];
  const lines = code.split(/\r?\n/);

  if (!/\bSub\s+[a-zA-Z_]\w*\s*\([^)]*\)/i.test(code)) {
    diags.push({
      lineNumber: 1,
      kind: "syntax",
      message: "BASIC syntax error. Expected: Sub MacroName().",
    });
  }
  if (!/\bEnd\s+Sub\b/i.test(code)) {
    diags.push({
      lineNumber: Math.max(1, lines.length),
      kind: "syntax",
      message: "BASIC syntax error. Expected: End Sub.",
    });
  }

  const ifStack: number[] = [];
  const forStack: number[] = [];
  const doStack: number[] = [];
  const selectStack: number[] = [];
  const funcStack: number[] = [];
  const subStack: number[] = [];
  let definedInScope = new Set<string>();
  let hasOptionExplicit = false;

  for (let i = 0; i < lines.length; i++) {
    const ln = i + 1;
    const rawLine = lines[i].trim();
    if (!rawLine || rawLine.startsWith("'") || /^REM\b/i.test(rawLine)) continue;

    // Unterminated string literal check
    let quoteCount = 0;
    for (let c = 0; c < rawLine.length; c++) {
      if (rawLine[c] === '"') quoteCount++;
      else if (rawLine[c] === "'" && quoteCount % 2 === 0) break;
    }
    if (quoteCount % 2 !== 0) {
      diags.push({
        lineNumber: ln,
        kind: "syntax",
        message: `Line ${ln}: BASIC syntax error. Unterminated string literal (").`,
      });
      continue;
    }

    // Unbalanced parentheses check outside quotes/comments
    let paren = 0;
    let inQ = false;
    let parenErr = false;
    for (let c = 0; c < rawLine.length; c++) {
      const ch = rawLine[c];
      if (ch === '"') inQ = !inQ;
      else if (!inQ) {
        if (ch === "'") break;
        if (ch === "(") paren++;
        else if (ch === ")") {
          paren--;
          if (paren < 0) {
            parenErr = true;
            break;
          }
        }
      }
    }
    if (parenErr || paren !== 0) {
      diags.push({
        lineNumber: ln,
        kind: "syntax",
        message: `Line ${ln}: BASIC syntax error. Unbalanced parentheses '(' / ')'.`,
      });
      continue;
    }

    const stmts = splitStatements(rawLine);
    for (const raw of stmts) {
      if (!raw || raw.startsWith("'") || /^REM\b/i.test(raw)) continue;

      if (/^Option\s+Explicit$/i.test(raw)) {
        hasOptionExplicit = true;
        continue;
      }

      if (/^Sub\s+[a-zA-Z_]\w*\s*\([^)]*\)$/i.test(raw)) {
        subStack.push(ln);
        definedInScope = new Set<string>();
        continue;
      }
      if (/^End\s+Sub$/i.test(raw)) {
        if (subStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'End Sub' without matching 'Sub'.`,
          });
        } else {
          subStack.pop();
        }
        continue;
      }
      if (/^Function\s+[a-zA-Z_]\w*\s*\([^)]*\)(\s+As\s+[a-zA-Z_]\w*)?$/i.test(raw)) {
        funcStack.push(ln);
        definedInScope = new Set<string>();
        continue;
      }
      if (/^End\s+Function$/i.test(raw)) {
        if (funcStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'End Function' without matching 'Function'.`,
          });
        } else {
          funcStack.pop();
        }
        continue;
      }

      const dimM = raw.match(/^Dim\s+(.+?)(?:\s+As\s+([a-zA-Z_]\w*))?$/i);
      if (dimM) {
        const decls = dimM[1].split(",");
        let validDim = true;
        for (const d of decls) {
          const dm = d.trim().match(/^([a-zA-Z_]\w*)(?:\((\d+)\))?$/);
          if (!dm) {
            validDim = false;
            break;
          }
          const vLow = dm[1].toLowerCase();
          if (definedInScope.has(vLow)) {
            diags.push({
              lineNumber: ln,
              kind: "syntax",
              message: `Line ${ln}: BASIC syntax error. Symbol '${dm[1]}' already defined.`,
            });
          } else {
            definedInScope.add(vLow);
          }
        }
        if (!validDim) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. Invalid Dim declaration.`,
          });
        }
        continue;
      }

      if (/^On\s+Error\s+(Resume\s+Next|GoTo\s+\w+|GoTo\s+0)$/i.test(raw)) continue;
      if (/^Do(\s+(While|Until)\s+.+)?$/i.test(raw)) {
        doStack.push(ln);
        continue;
      }
      if (/^Loop(\s+(While|Until)\s+.+)?$/i.test(raw)) {
        if (doStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'Loop' without matching 'Do'.`,
          });
        } else {
          doStack.pop();
        }
        continue;
      }
      if (/^Exit\s+(For|Do|Sub|Function)$/i.test(raw)) continue;
      if (/^Select\s+Case\s+.+$/i.test(raw)) {
        selectStack.push(ln);
        continue;
      }
      if (/^Case(\s+Else|\s+.+)$/i.test(raw)) {
        if (selectStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'Case' without matching 'Select Case'.`,
          });
        }
        continue;
      }
      if (/^End\s+Select$/i.test(raw)) {
        if (selectStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'End Select' without matching 'Select Case'.`,
          });
        } else {
          selectStack.pop();
        }
        continue;
      }

      const ifM = raw.match(/^If\s+(.+?)\s+Then(?:\s+(.*))?$/i);
      if (ifM) {
        const trailing = (ifM[2] || "").trim();
        if (!trailing) ifStack.push(ln);
        continue;
      }
      if (/^If\b/i.test(raw)) {
        diags.push({
          lineNumber: ln,
          kind: "syntax",
          message: `Line ${ln}: BASIC syntax error. Expected 'Then' in If statement.`,
        });
        continue;
      }
      if (/^ElseIf\s+.+\s+Then$/i.test(raw)) {
        if (ifStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'ElseIf' without matching 'If ... Then'.`,
          });
        }
        continue;
      }
      if (/^Else$/i.test(raw)) {
        if (ifStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'Else' without matching 'If ... Then'.`,
          });
        }
        continue;
      }
      if (/^End\s+If$/i.test(raw)) {
        if (ifStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'End If' without matching 'If ... Then'.`,
          });
        } else {
          ifStack.pop();
        }
        continue;
      }

      if (/^For\s+[a-zA-Z_]\w*\s*=\s*.+\s+To\s+.+(\s+Step\s+.+)?$/i.test(raw)) {
        forStack.push(ln);
        continue;
      }
      if (/^For\b/i.test(raw)) {
        diags.push({
          lineNumber: ln,
          kind: "syntax",
          message: `Line ${ln}: BASIC syntax error. Expected 'For var = start To end'.`,
        });
        continue;
      }
      if (/^Next(\s+[a-zA-Z_]\w*)?$/i.test(raw)) {
        if (forStack.length === 0) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. 'Next' without matching 'For'.`,
          });
        } else {
          forStack.pop();
        }
        continue;
      }
      if (/^(MsgBox|Print)\s+.+$/i.test(raw)) continue;
      if (/^(Call\s+)?[a-zA-Z_]\w*\s*(\(\))?$/i.test(raw)) continue;

      const assignCheck = raw.match(/^([a-zA-Z_]\w*)(?:\([^)]+\))?\s*=\s*(.*)$/);
      if (assignCheck) {
        if (!assignCheck[2].trim()) {
          diags.push({
            lineNumber: ln,
            kind: "syntax",
            message: `Line ${ln}: BASIC syntax error. Missing expression after '='.`,
          });
        } else if (hasOptionExplicit && !definedInScope.has(assignCheck[1].toLowerCase())) {
          diags.push({
            lineNumber: ln,
            kind: "runtime",
            message: `Line ${ln}: Variable '${assignCheck[1]}' not defined (Option Explicit).`,
          });
        }
        continue;
      }

      const firstWord = raw.split(/\s+/)[0];
      diags.push({
        lineNumber: ln,
        kind: "syntax",
        message: `Line ${ln}: BASIC syntax error. Unexpected symbol '${firstWord}'.`,
      });
    }
  }

  if (ifStack.length > 0) {
    diags.push({
      lineNumber: ifStack[ifStack.length - 1],
      kind: "syntax",
      message: `Line ${ifStack[ifStack.length - 1]}: BASIC syntax error. Expected: End If.`,
    });
  }
  if (forStack.length > 0) {
    diags.push({
      lineNumber: forStack[forStack.length - 1],
      kind: "syntax",
      message: `Line ${forStack[forStack.length - 1]}: BASIC syntax error. Expected: Next.`,
    });
  }
  if (doStack.length > 0) {
    diags.push({
      lineNumber: doStack[doStack.length - 1],
      kind: "syntax",
      message: `Line ${doStack[doStack.length - 1]}: BASIC syntax error. Expected: Loop.`,
    });
  }
  if (selectStack.length > 0) {
    diags.push({
      lineNumber: selectStack[selectStack.length - 1],
      kind: "syntax",
      message: `Line ${selectStack[selectStack.length - 1]}: BASIC syntax error. Expected: End Select.`,
    });
  }
  if (funcStack.length > 0) {
    diags.push({
      lineNumber: funcStack[funcStack.length - 1],
      kind: "syntax",
      message: `Line ${funcStack[funcStack.length - 1]}: BASIC syntax error. Expected: End Function.`,
    });
  }

  return diags;
}

/**
 * Validates StarBasic / LibreOffice Basic syntax and returns the first error or null.
 */
export function validateStarBasic(code: string): string | null {
  const diags = validateStarBasicDiagnostics(code);
  return diags.length > 0 ? diags[0].message : null;
}

/**
 * Splits expression by top-level operator (outside quotes and parentheses).
 */
function splitTopLevel(expr: string, sepChar: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let inQuotes = false;
  let paren = 0;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      cur += ch;
    } else if (!inQuotes) {
      if (ch === "(") paren++;
      else if (ch === ")") paren = Math.max(0, paren - 1);
      if (ch === sepChar && paren === 0) {
        parts.push(cur.trim());
        cur = "";
        continue;
      }
    }
    cur += ch;
  }
  if (cur.trim() || parts.length > 0) parts.push(cur.trim());
  return parts;
}

function splitArgs(argStr: string): string[] {
  return splitTopLevel(argStr, ",").filter((s) => s.length > 0);
}

/**
 * Case-insensitive variable lookup helper.
 */
function getVar(vars: Record<string, string | number>, key: string): string | number | undefined {
  if (key in vars) return vars[key];
  const low = key.toLowerCase();
  for (const k of Object.keys(vars)) {
    if (k.toLowerCase() === low) return vars[k];
  }
  return undefined;
}

function setVar(vars: Record<string, string | number>, key: string, val: string | number) {
  const low = key.toLowerCase();
  for (const k of Object.keys(vars)) {
    if (k.toLowerCase() === low) {
      vars[k] = val;
      return;
    }
  }
  vars[key] = val;
}

function parseValue(valStr: string): string | number {
  const t = valStr.trim();
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return valStr;
}

/**
 * Evaluates a single StarBasic expression part (literals, built-ins, functions, arrays, math).
 */
export function evalSinglePart(
  rawPart: string,
  vars: Record<string, string | number>,
  funcs: Record<string, UserFunc> = {}
): string {
  const p = rawPart.trim();
  if (!p) return "";

  if ((p.startsWith('"') && p.endsWith('"')) || (p.startsWith("'") && p.endsWith("'"))) {
    return p.slice(1, -1);
  }

  // Built-in constants
  const pLow = p.toLowerCase();
  if (pLow === "vbnewline" || pLow === "vbcrlf") return "\n";
  if (pLow === "vbtab") return "\t";
  if (pLow === "true") return "True";
  if (pLow === "false") return "False";
  if (pLow === "date()") return new Date().toLocaleDateString("en-IN");
  if (pLow === "time()") return new Date().toLocaleTimeString("en-IN");
  if (pLow === "now()") return new Date().toLocaleString("en-IN");

  // Parenthesized sub-expression e.g. (subtotal * 18)
  if (p.startsWith("(") && p.endsWith(")")) {
    let depth = 0;
    let inQ = false;
    let wrapsAll = true;
    for (let i = 0; i < p.length; i++) {
      if (p[i] === '"') inQ = !inQ;
      else if (!inQ) {
        if (p[i] === "(") depth++;
        else if (p[i] === ")") depth--;
        if (depth === 0 && i < p.length - 1) {
          wrapsAll = false;
          break;
        }
      }
    }
    if (wrapsAll) {
      return evalExpr(p.slice(1, -1), vars, funcs);
    }
  }

  // Function or Array call: Name(arg1, arg2, ...)
  const fnCall = p.match(/^([a-zA-Z_]\w*)\((.*)\)$/);
  if (fnCall) {
    // Ensure the opening '(' matches the final ')'
    const fnName = fnCall[1];
    const openIdx = p.indexOf("(");
    let depth = 0;
    let inQ = false;
    let isSingleCall = true;
    for (let i = openIdx; i < p.length; i++) {
      if (p[i] === '"') inQ = !inQ;
      else if (!inQ) {
        if (p[i] === "(") depth++;
        else if (p[i] === ")") depth--;
        if (depth === 0 && i < p.length - 1) {
          isSingleCall = false;
          break;
        }
      }
    }

    if (isSingleCall) {
      const argsRaw = splitArgs(fnCall[2]);
      const argsVal = argsRaw.map((a) => evalExpr(a, vars, funcs));
      const a0 = argsVal[0] ?? "";
      const low = fnName.toLowerCase();

      if (low === "ucase") return a0.toUpperCase();
      if (low === "lcase") return a0.toLowerCase();
      if (low === "trim") return a0.trim();
      if (low === "ltrim") return a0.replace(/^\s+/, "");
      if (low === "rtrim") return a0.replace(/\s+$/, "");
      if (low === "len") return String(a0.length);
      if (low === "left") return a0.slice(0, Math.max(0, Number(argsVal[1] ?? 0)));
      if (low === "right") {
        const n = Math.max(0, Number(argsVal[1] ?? 0));
        return n === 0 ? "" : a0.slice(-n);
      }
      if (low === "mid") {
        const start = Math.max(1, Number(argsVal[1] ?? 1)) - 1;
        const count = argsVal[2] !== undefined ? Number(argsVal[2]) : a0.length;
        return a0.substr(start, Math.max(0, count));
      }
      if (low === "instr") {
        const sub = argsVal[1] ?? "";
        const idx = a0.indexOf(sub);
        return String(idx === -1 ? 0 : idx + 1);
      }
      if (low === "replace") {
        const find = argsVal[1] ?? "";
        const rep = argsVal[2] ?? "";
        return find ? a0.split(find).join(rep) : a0;
      }
      if (low === "val" || low === "cdbl") {
        const n = parseFloat(a0);
        return Number.isNaN(n) ? "0" : String(n);
      }
      if (low === "cint" || low === "clng" || low === "int") {
        const n = Number(a0);
        return Number.isNaN(n) ? "0" : String(Math.floor(n));
      }
      if (low === "cstr") return String(a0);
      if (low === "abs") return String(Math.abs(Number(a0) || 0));
      if (low === "sqr") return String(Math.round(Math.sqrt(Math.max(0, Number(a0) || 0)) * 100) / 100);
      if (low === "round") {
        const dec = Number(argsVal[1] ?? 0);
        const factor = Math.pow(10, dec);
        return String(Math.round((Number(a0) || 0) * factor) / factor);
      }
      if (low === "year") return String(new Date().getFullYear());
      if (low === "month") return String(new Date().getMonth() + 1);
      if (low === "day") return String(new Date().getDate());
      if (low === "format") {
        const n = Number(a0);
        if (!Number.isNaN(n) && (argsVal[1] || "").includes(".")) {
          const dec = (argsVal[1].split(".")[1] || "").length;
          return n.toFixed(dec);
        }
        return a0;
      }

      // Array lookup e.g. items(1) or items(i)
      const arrKey = `${fnName}(${a0})`;
      const arrHit = getVar(vars, arrKey);
      if (arrHit !== undefined) return String(arrHit);

      // User-defined Function lookup
      if (funcs[low]) {
        const fnDef = funcs[low];
        const localVars: Record<string, string | number> = { ...vars };
        fnDef.params.forEach((paramName, idx) => {
          setVar(localVars, paramName, parseValue(argsVal[idx] ?? ""));
        });
        for (const bLine of fnDef.body) {
          const assign = bLine.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
          if (assign) {
            const v = evalExpr(assign[2], localVars, funcs);
            setVar(localVars, assign[1], parseValue(v));
          }
        }
        const ret = getVar(localVars, fnName);
        return ret !== undefined ? String(ret) : "";
      }
    }
  }

  // Binary arithmetic outside quotes & parens (respecting precedence: + - lowest, * / Mod higher, ^ highest)
  const findTopOp = (ops: string[]): { idx: number; op: string } | null => {
    let inQ = false;
    let paren = 0;
    for (let i = p.length - 1; i >= 0; i--) {
      const ch = p[i];
      if (ch === '"') inQ = !inQ;
      else if (!inQ) {
        if (ch === ")") paren++;
        else if (ch === "(") paren = Math.max(0, paren - 1);
        else if (paren === 0) {
          for (const op of ops) {
            if (op === "mod") {
              const slice = p.slice(Math.max(0, i - 2), i + 1).toLowerCase();
              if (
                slice === "mod" &&
                (i - 3 < 0 || /\s|\)/.test(p[i - 3])) &&
                (i + 1 >= p.length || /\s|\(/.test(p[i + 1]))
              ) {
                return { idx: i - 2, op: "mod" };
              }
            } else if (ch === op && i > 0) {
              // Avoid unary minus at start or after another operator
              const prev = p.slice(0, i).trim();
              if ((op === "-" || op === "+") && (!prev || /[+\-*/^(]$/.test(prev))) {
                continue;
              }
              return { idx: i, op };
            }
          }
        }
      }
    }
    return null;
  };

  const opMatch = findTopOp(["+", "-"]) || findTopOp(["*", "/", "mod"]) || findTopOp(["^"]);
  if (opMatch) {
    const leftRaw = p.slice(0, opMatch.idx).trim();
    const rightRaw = p.slice(opMatch.idx + opMatch.op.length).trim();
    const leftStr = evalSinglePart(leftRaw, vars, funcs);
    const rightStr = evalSinglePart(rightRaw, vars, funcs);
    const left = Number(leftStr);
    const right = Number(rightStr);
    if (!Number.isNaN(left) && !Number.isNaN(right)) {
      if (opMatch.op === "+") return String(left + right);
      if (opMatch.op === "-") return String(left - right);
      if (opMatch.op === "*") return String(left * right);
      if (opMatch.op === "/") {
        if (right === 0) throw new Error("BASIC runtime error. Division by zero.");
        return String(Math.round((left / right) * 100) / 100);
      }
      if (opMatch.op === "mod") {
        if (right === 0) throw new Error("BASIC runtime error. Division by zero.");
        return String(left % right);
      }
      if (opMatch.op === "^") return String(Math.pow(left, right));
    } else if (opMatch.op === "+") {
      return leftStr + rightStr;
    }
  }

  const varHit = getVar(vars, p);
  if (varHit !== undefined) return String(varHit);
  if (/^-?\d+(\.\d+)?$/.test(p)) return p;
  return p.replace(/^"|"$/g, "");
}

export function evalExpr(
  expr: string,
  vars: Record<string, string | number>,
  funcs: Record<string, UserFunc> = {}
): string {
  const parts = splitTopLevel(expr, "&");
  return parts.map((p) => evalSinglePart(p, vars, funcs)).join("");
}

/**
 * Evaluates conditions including And / Or / Not and comparison operators.
 */
export function evalCondition(
  cond: string,
  vars: Record<string, string | number>,
  funcs: Record<string, UserFunc> = {}
): boolean {
  const trimmed = cond.trim();

  // Split by top-level Or (case-insensitive)
  const splitLogical = (s: string, kw: "or" | "and"): string[] => {
    const res: string[] = [];
    let cur = "";
    let inQ = false;
    let paren = 0;
    const re = kw === "or" ? /^\s+or\s+/i : /^\s+and\s+/i;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '"') inQ = !inQ;
      else if (!inQ) {
        if (s[i] === "(") paren++;
        else if (s[i] === ")") paren = Math.max(0, paren - 1);
        else if (paren === 0) {
          const m = s.slice(i).match(re);
          if (m) {
            res.push(cur.trim());
            cur = "";
            i += m[0].length - 1;
            continue;
          }
        }
      }
      cur += s[i];
    }
    if (cur.trim()) res.push(cur.trim());
    return res;
  };

  const orParts = splitLogical(trimmed, "or");
  if (orParts.length > 1) {
    return orParts.some((part) => evalCondition(part, vars, funcs));
  }

  const andParts = splitLogical(trimmed, "and");
  if (andParts.length > 1) {
    return andParts.every((part) => evalCondition(part, vars, funcs));
  }

  if (/^Not\s+/i.test(trimmed)) {
    return !evalCondition(trimmed.replace(/^Not\s+/i, ""), vars, funcs);
  }

  const m = trimmed.match(/^(.+?)\s*(>=|<=|<>|=|>|<)\s*(.+)$/);
  if (!m) {
    const val = evalExpr(trimmed, vars, funcs).toLowerCase();
    return val === "true" || (Number(val) !== 0 && !Number.isNaN(Number(val)));
  }

  const [, lhsRaw, op, rhsRaw] = m;
  const lhsStr = evalExpr(lhsRaw, vars, funcs);
  const rhsStr = evalExpr(rhsRaw, vars, funcs);
  const lhsNum = Number(lhsStr);
  const rhsNum = Number(rhsStr);
  const bothNum =
    !Number.isNaN(lhsNum) && !Number.isNaN(rhsNum) && lhsStr !== "" && rhsStr !== "";
  const a = bothNum ? lhsNum : lhsStr;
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

interface FlatStmt {
  lineNumber: number;
  text: string;
}

/**
 * Stateful StarBasic / VBA Runtime Interpreter supporting Run, Step (F8),
 * nested loops/conditionals, InputBox, sequential MsgBox, and live Watch variables.
 */
export class StarBasicRuntime {
  private stmts: FlatStmt[] = [];
  private funcs: Record<string, UserFunc> = {};
  private subs: Record<string, UserSub> = {};
  private vars: Record<string, string | number> = {};
  private varTypes: Record<string, string> = {};
  private arrayBounds: Record<string, number> = {};
  private onErrorResumeNext = false;
  private outputs: string[] = [];
  private ip = 0;
  private callStack: { returnIp: number }[] = [];
  private loopStack: {
    type: "for" | "do";
    startIp: number;
    endIp: number;
    loopVar?: string;
    endVal?: number;
    stepVal?: number;
    cond?: string;
    isUntil?: boolean;
  }[] = [];

  constructor(code: string) {
    const lines = code.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const cleaned = stripInlineComment(lines[i]);
      if (!cleaned || /^REM\b/i.test(cleaned)) continue;
      for (const s of splitStatements(cleaned)) {
        if (s && !/^REM\b/i.test(s)) {
          this.stmts.push({ lineNumber: i + 1, text: s });
        }
      }
    }

    // Pre-scan Functions and Subs
    for (let i = 0; i < this.stmts.length; i++) {
      const t = this.stmts[i].text;
      const fnM = t.match(/^Function\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)/i);
      if (fnM) {
        const name = fnM[1].toLowerCase();
        const params = fnM[2]
          .split(",")
          .map((p) => p.trim().split(/\s+/)[0])
          .filter(Boolean);
        const body: string[] = [];
        for (let g = i + 1; g < this.stmts.length; g++) {
          if (/^End\s+Function$/i.test(this.stmts[g].text)) {
            i = g;
            break;
          }
          body.push(this.stmts[g].text);
        }
        this.funcs[name] = { name, params, body };
        continue;
      }

      const subM = t.match(/^Sub\s+([a-zA-Z_]\w*)\s*\(/i);
      if (subM) {
        this.subs[subM[1].toLowerCase()] = { name: subM[1], startLine: i + 1 };
      }
    }
  }

  public getCurrentLine(): number {
    return this.stmts[this.ip]?.lineNumber ?? 1;
  }

  public getSnapshot(): { vars: Record<string, string | number>; outputs: string[] } {
    return { vars: { ...this.vars }, outputs: [...this.outputs] };
  }

  public provideInput(varName: string, value: string) {
    setVar(this.vars, varName, parseValue(value));
  }

  private findMatchingEndIf(fromIp: number): { elseIfs: number[]; elseIp: number; endIp: number } {
    let depth = 0;
    const elseIfs: number[] = [];
    let elseIp = -1;
    for (let k = fromIp + 1; k < this.stmts.length; k++) {
      const t = this.stmts[k].text;
      const ifM = t.match(/^If\s+.+?\s+Then(?:\s+(.*))?$/i);
      if (ifM && !(ifM[1] || "").trim()) depth++;
      else if (/^End\s+If$/i.test(t)) {
        if (depth === 0) return { elseIfs, elseIp, endIp: k };
        depth--;
      } else if (depth === 0) {
        if (/^ElseIf\s+.+\s+Then$/i.test(t)) elseIfs.push(k);
        else if (/^Else$/i.test(t)) elseIp = k;
      }
    }
    return { elseIfs, elseIp, endIp: this.stmts.length - 1 };
  }

  private findMatchingNext(fromIp: number): number {
    let depth = 0;
    for (let k = fromIp + 1; k < this.stmts.length; k++) {
      const t = this.stmts[k].text;
      if (/^For\s+/i.test(t)) depth++;
      else if (/^Next(\s+[a-zA-Z_]\w*)?$/i.test(t)) {
        if (depth === 0) return k;
        depth--;
      }
    }
    return -1;
  }

  private findMatchingLoop(fromIp: number): number {
    let depth = 0;
    for (let k = fromIp + 1; k < this.stmts.length; k++) {
      const t = this.stmts[k].text;
      if (/^Do\b/i.test(t)) depth++;
      else if (/^Loop\b/i.test(t)) {
        if (depth === 0) return k;
        depth--;
      }
    }
    return -1;
  }

  private findMatchingEndSelect(fromIp: number): number {
    let depth = 0;
    for (let k = fromIp + 1; k < this.stmts.length; k++) {
      const t = this.stmts[k].text;
      if (/^Select\s+Case\b/i.test(t)) depth++;
      else if (/^End\s+Select$/i.test(t)) {
        if (depth === 0) return k;
        depth--;
      }
    }
    return -1;
  }

  private skipFunctionBlock(fromIp: number): number {
    for (let k = fromIp + 1; k < this.stmts.length; k++) {
      if (/^End\s+Function$/i.test(this.stmts[k].text)) return k + 1;
    }
    return fromIp + 1;
  }

  private guardSteps = 0;

  /**
   * Executes one statement (or advances to next pause point) and returns status.
   */
  public step(): StarBasicStepResult {
    if (this.guardSteps++ > 2000) {
      return {
        status: "error",
        lineNumber: this.getCurrentLine(),
        error: "Execution stopped: Infinite loop guard (2000 steps exceeded).",
        ...this.getSnapshot(),
      };
    }

    if (this.ip >= this.stmts.length) {
      return { status: "done", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    const stmt = this.stmts[this.ip];
    const raw = stmt.text;

    if (/^Function\s+/i.test(raw)) {
      this.ip = this.skipFunctionBlock(this.ip);
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^End\s+Sub$/i.test(raw)) {
      if (this.callStack.length > 0) {
        const ret = this.callStack.pop()!;
        this.ip = ret.returnIp;
        return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
      }
      this.ip = this.stmts.length;
      return { status: "done", lineNumber: stmt.lineNumber, ...this.getSnapshot() };
    }

    if (/^Exit\s+Sub$/i.test(raw)) {
      if (this.callStack.length > 0) {
        this.ip = this.callStack.pop()!.returnIp;
        return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
      }
      this.ip = this.stmts.length;
      return { status: "done", lineNumber: stmt.lineNumber, ...this.getSnapshot() };
    }

    if (/^(Sub\s+|Dim\s+|Option\s+Explicit|On\s+Error\s+)/i.test(raw)) {
      if (/^On\s+Error\s+Resume\s+Next$/i.test(raw)) {
        this.onErrorResumeNext = true;
      } else if (/^On\s+Error\s+GoTo\s+0$/i.test(raw)) {
        this.onErrorResumeNext = false;
      }
      // Initialize Dim variables to 0 or "" for Watch window visibility
      const dimM = raw.match(/^Dim\s+(.+?)(?:\s+As\s+(\w+))?$/i);
      if (dimM) {
        const typeName = (dimM[2] || "").toLowerCase();
        const defaultVal = typeName === "string" ? "" : 0;
        for (const v of dimM[1].split(",")) {
          const arrDecl = v.trim().match(/^([a-zA-Z_]\w*)(?:\((\d+)\))?$/);
          if (arrDecl) {
            const cleanName = arrDecl[1];
            const lowName = cleanName.toLowerCase();
            if (typeName) this.varTypes[lowName] = typeName;
            if (arrDecl[2] !== undefined) {
              this.arrayBounds[lowName] = Number(arrDecl[2]);
            }
            if (getVar(this.vars, cleanName) === undefined) {
              setVar(this.vars, cleanName, defaultVal);
            }
          }
        }
      }
      this.ip++;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // If ... Then [optional single-line statement]
    const ifM = raw.match(/^If\s+(.+?)\s+Then(?:\s+(.*))?$/i);
    if (ifM) {
      const condOk = evalCondition(ifM[1], this.vars, this.funcs);
      const inlineStmt = (ifM[2] || "").trim();
      if (inlineStmt) {
        this.ip++;
        if (condOk) {
          return this.execSimpleStmt(inlineStmt, stmt.lineNumber);
        }
        return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
      }

      const { elseIfs, elseIp, endIp } = this.findMatchingEndIf(this.ip);
      if (condOk) {
        this.ip++;
      } else {
        let jumped = false;
        for (const eIp of elseIfs) {
          const eM = this.stmts[eIp].text.match(/^ElseIf\s+(.+?)\s+Then$/i);
          if (eM && evalCondition(eM[1], this.vars, this.funcs)) {
            this.ip = eIp + 1;
            jumped = true;
            break;
          }
        }
        if (!jumped) {
          this.ip = elseIp !== -1 ? elseIp + 1 : endIp + 1;
        }
      }
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // If execution reaches ElseIf or Else naturally, skip to End If
    if (/^(ElseIf\b|Else$)/i.test(raw)) {
      const { endIp } = this.findMatchingEndIf(this.ip);
      this.ip = endIp + 1;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^End\s+If$/i.test(raw)) {
      this.ip++;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // For var = start To end [Step s]
    const forM = raw.match(/^For\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s+To\s+(.+?)(?:\s+Step\s+(.+))?$/i);
    if (forM) {
      const loopVar = forM[1];
      const startVal = Number(evalExpr(forM[2], this.vars, this.funcs)) || 0;
      const endVal = Number(evalExpr(forM[3], this.vars, this.funcs)) || 0;
      const stepVal = forM[4] ? Number(evalExpr(forM[4], this.vars, this.funcs)) || 1 : 1;
      const nextIp = this.findMatchingNext(this.ip);
      setVar(this.vars, loopVar, startVal);

      const shouldRun = stepVal >= 0 ? startVal <= endVal : startVal >= endVal;
      if (!shouldRun || nextIp === -1) {
        this.ip = nextIp !== -1 ? nextIp + 1 : this.ip + 1;
      } else {
        this.loopStack.push({
          type: "for",
          startIp: this.ip + 1,
          endIp: nextIp,
          loopVar,
          endVal,
          stepVal,
        });
        this.ip++;
      }
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^Next(\s+[a-zA-Z_]\w*)?$/i.test(raw)) {
      const top = this.loopStack[this.loopStack.length - 1];
      if (top && top.type === "for" && top.loopVar) {
        const cur = Number(getVar(this.vars, top.loopVar) ?? 0) + (top.stepVal ?? 1);
        setVar(this.vars, top.loopVar, cur);
        const cont = (top.stepVal ?? 1) >= 0 ? cur <= (top.endVal ?? 0) : cur >= (top.endVal ?? 0);
        if (cont) {
          this.ip = top.startIp;
        } else {
          this.loopStack.pop();
          this.ip++;
        }
      } else {
        this.ip++;
      }
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^Exit\s+For$/i.test(raw)) {
      while (this.loopStack.length > 0) {
        const popped = this.loopStack.pop()!;
        if (popped.type === "for") {
          this.ip = popped.endIp + 1;
          return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
        }
      }
      this.ip++;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // Do [While|Until cond]
    const doM = raw.match(/^Do(?:\s+(While|Until)\s+(.+))?$/i);
    if (doM) {
      const kw = (doM[1] || "").toLowerCase();
      const cond = (doM[2] || "").trim();
      const loopIp = this.findMatchingLoop(this.ip);
      const isUntil = kw === "until";
      const ok = !cond ? true : isUntil ? !evalCondition(cond, this.vars, this.funcs) : evalCondition(cond, this.vars, this.funcs);
      if (!ok || loopIp === -1) {
        this.ip = loopIp !== -1 ? loopIp + 1 : this.ip + 1;
      } else {
        this.loopStack.push({
          type: "do",
          startIp: this.ip + 1,
          endIp: loopIp,
          cond,
          isUntil,
        });
        this.ip++;
      }
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    const loopM = raw.match(/^Loop(?:\s+(While|Until)\s+(.+))?$/i);
    if (loopM) {
      const top = this.loopStack[this.loopStack.length - 1];
      if (top && top.type === "do") {
        const cond = top.cond || (loopM[2] || "").trim();
        const isUntil = top.cond ? Boolean(top.isUntil) : (loopM[1] || "").toLowerCase() === "until";
        const ok = !cond ? true : isUntil ? !evalCondition(cond, this.vars, this.funcs) : evalCondition(cond, this.vars, this.funcs);
        if (ok) {
          this.ip = top.startIp;
        } else {
          this.loopStack.pop();
          this.ip++;
        }
      } else {
        this.ip++;
      }
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^Exit\s+Do$/i.test(raw)) {
      while (this.loopStack.length > 0) {
        const popped = this.loopStack.pop()!;
        if (popped.type === "do") {
          this.ip = popped.endIp + 1;
          return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
        }
      }
      this.ip++;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // Select Case
    const selM = raw.match(/^Select\s+Case\s+(.+)$/i);
    if (selM) {
      const targetVal = evalExpr(selM[1], this.vars, this.funcs);
      const endSel = this.findMatchingEndSelect(this.ip);
      let jumpTo = endSel + 1;
      for (let k = this.ip + 1; k < endSel; k++) {
        const sRaw = this.stmts[k].text;
        if (/^Case\s+Else$/i.test(sRaw)) {
          jumpTo = k + 1;
          break;
        }
        const caseM = sRaw.match(/^Case\s+(.+)$/i);
        if (caseM) {
          const choices = splitArgs(caseM[1]);
          if (choices.some((c) => evalExpr(c, this.vars, this.funcs) === String(targetVal))) {
            jumpTo = k + 1;
            break;
          }
        }
      }
      this.ip = jumpTo;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^Case\b/i.test(raw)) {
      this.ip = this.findMatchingEndSelect(this.ip) + 1;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    if (/^End\s+Select$/i.test(raw)) {
      this.ip++;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    this.ip++;
    try {
      return this.execSimpleStmt(raw, stmt.lineNumber);
    } catch (err: unknown) {
      if (this.onErrorResumeNext) {
        return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
      }
      const msg = err instanceof Error ? err.message : "BASIC runtime error.";
      return {
        status: "error",
        lineNumber: stmt.lineNumber,
        error: `Line ${stmt.lineNumber}: ${msg}`,
        ...this.getSnapshot(),
      };
    }
  }

  private execSimpleStmt(raw: string, lineNumber: number): StarBasicStepResult {
    // InputBox
    const inputM = raw.match(/^([a-zA-Z_]\w*)\s*=\s*InputBox\((.+)\)$/i);
    if (inputM) {
      const varName = inputM[1];
      const promptText = evalExpr(splitArgs(inputM[2])[0] || '"Enter value:"', this.vars, this.funcs);
      return {
        status: "input",
        lineNumber,
        targetVar: varName,
        prompt: promptText || "Enter value:",
        ...this.getSnapshot(),
      };
    }

    // Array assignment: arr(idx) = val
    const arrM = raw.match(/^([a-zA-Z_]\w*)\(([^)]+)\)\s*=\s*(.+)$/);
    if (arrM) {
      const idxVal = evalExpr(arrM[2], this.vars, this.funcs);
      const idxNum = Number(idxVal);
      const bound = this.arrayBounds[arrM[1].toLowerCase()];
      if (bound !== undefined && (Number.isNaN(idxNum) || idxNum < 0 || idxNum > bound)) {
        throw new Error(`Index out of defined range (0..${bound}).`);
      }
      const valStr = evalExpr(arrM[3], this.vars, this.funcs);
      const parsed = parseValue(valStr);
      const expectedType = this.varTypes[arrM[1].toLowerCase()];
      if (
        (expectedType === "integer" || expectedType === "long" || expectedType === "double") &&
        typeof parsed !== "number" &&
        valStr.trim() !== ""
      ) {
        throw new Error(`Data type mismatch for '${arrM[1]}' (expected ${expectedType}).`);
      }
      setVar(this.vars, `${arrM[1]}(${idxVal})`, parsed);
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // Variable assignment: x = expr
    const assignM = raw.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assignM) {
      const valStr = evalExpr(assignM[2], this.vars, this.funcs);
      const parsed = parseValue(valStr);
      const expectedType = this.varTypes[assignM[1].toLowerCase()];
      if (
        (expectedType === "integer" || expectedType === "long" || expectedType === "double") &&
        typeof parsed !== "number" &&
        valStr.trim() !== ""
      ) {
        throw new Error(`Data type mismatch for '${assignM[1]}' (expected ${expectedType}).`);
      }
      setVar(this.vars, assignM[1], parsed);
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    // MsgBox / Print
    const msgM = raw.match(/^(?:MsgBox|Print)\s+(.+)$/i);
    if (msgM) {
      const out = evalExpr(msgM[1], this.vars, this.funcs);
      this.outputs.push(out);
      return {
        status: "msg",
        lineNumber,
        message: out,
        ...this.getSnapshot(),
      };
    }

    // Sub call
    const callM = raw.match(/^(?:Call\s+)?([a-zA-Z_]\w*)\s*(?:\(\))?$/i);
    if (callM && this.subs[callM[1].toLowerCase()]) {
      this.callStack.push({ returnIp: this.ip });
      this.ip = this.subs[callM[1].toLowerCase()].startLine;
      return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
    }

    return { status: "running", lineNumber: this.getCurrentLine(), ...this.getSnapshot() };
  }

  /**
   * Runs continuously until InputBox, MsgBox, Done, or Error.
   */
  public runUntilPause(): StarBasicStepResult {
    while (true) {
      const res = this.step();
      if (res.status !== "running") return res;
    }
  }
}
