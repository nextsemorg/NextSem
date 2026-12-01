const fs = require('fs');
const path = require('path');

// Read dotnetPracticalData.ts and parse lessons
const tsContent = fs.readFileSync('C:/Users/Manoj/nextsemorg/nextsem.online/src/data/dotnetPracticalData.ts', 'utf8');

// Use node to require ts by stripping types or evaluate
// Let's create an evaluation script that extracts DOTNET_LESSONS
const outDir = 'C:/Users/Manoj/nextsemorg/nextsem.online/public/worksheets/dotnet';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function generateLessonWorksheet(lesson) {
  const dayStr = lesson.day < 10 ? `0${lesson.day}` : `${lesson.day}`;
  const title = lesson.title.replace(/^Day \d+:\s*/, '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Day ${dayStr}: ${escapeHtml(title)} • .NET Enterprise Practical Worksheet</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 8mm 8mm 8mm 8mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { background-color: #f1f5f9; color: #000; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; line-height: 1.42; }
    .screen-toolbar { position: sticky; top: 0; z-index: 1000; background: #0f172a; color: #fff; padding: 10px 24px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }
    .btn { background: #512bd4; color: #fff; border: none; padding: 7px 16px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
    .btn:hover { background: #3c1fb0; }
    .sheets-wrapper { display: flex; flex-direction: column; align-items: center; gap: 24px; padding: 24px 0 60px 0; }
    .a4-page { width: 210mm; min-height: 297mm; background: #fff; box-shadow: 0 4px 20px rgba(0,0,0,0.12); padding: 10mm 12mm 10mm 12mm; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; page-break-after: always; break-after: page; }
    @media print { body { background: transparent; } .screen-toolbar { display: none !important; } .sheets-wrapper { padding: 0; gap: 0; } .a4-page { box-shadow: none !important; width: 100% !important; min-height: 297mm !important; padding: 5mm 6mm !important; } }
    .master-header { border: 2px solid #000; border-radius: 6px; padding: 8px 12px; margin-bottom: 10px; background: #fff; }
    .top-meta { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #000; padding-bottom: 4px; margin-bottom: 5px; font-size: 11px; font-weight: 800; }
    .course-badge { border: 1.5px solid #000; padding: 2px 8px; border-radius: 4px; background: #f3e8ff; font-family: 'JetBrains Mono', monospace; font-size: 10.5px; }
    .title-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .block-title { font-size: 18px; font-weight: 900; text-transform: uppercase; }
    .laser-box { border: 1.8px solid #000; border-radius: 6px; padding: 8px 10px; margin-bottom: 8px; background: #fff; }
    .laser-box.thick { border-width: 2.2px; }
    .laser-box.callout { border-left: 5px solid #000; }
    .box-title { font-size: 13px; font-weight: 800; text-transform: uppercase; border-bottom: 1.5px dashed #000; padding-bottom: 3px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
    .code-block { background: #fafafa; border: 1.5px solid #000; border-radius: 4px; padding: 6px 8px; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; line-height: 1.35; white-space: pre-wrap; margin: 4px 0; overflow-x: auto; }
    .worksheet-item { border: 1.6px solid #000; border-radius: 5px; padding: 7px 9px; margin-bottom: 8px; background: #fff; }
    .q-header { display: flex; justify-content: space-between; font-weight: 800; font-size: 12.5px; border-bottom: 1px solid #000; padding-bottom: 3px; margin-bottom: 4px; }
    .workspace-area { min-height: 58px; border: 1px dashed #718096; border-radius: 4px; margin-top: 5px; background: #fff; position: relative; }
    .workspace-label { position: absolute; top: 3px; right: 6px; font-size: 9px; color: #718096; font-family: 'JetBrains Mono', monospace; text-transform: uppercase; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 6px; }
    ul.laser-list { list-style-type: none; padding-left: 2px; }
    ul.laser-list li { position: relative; padding-left: 14px; margin-bottom: 3px; font-size: 12px; }
    ul.laser-list li::before { content: "▪"; position: absolute; left: 1px; font-weight: bold; }
    .master-footer { border-top: 1.8px solid #000; padding-top: 5px; margin-top: 6px; display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="screen-toolbar">
    <h1><span>💻</span><span>Day ${dayStr}: ${escapeHtml(title)} • Practical Worksheet</span></h1>
    <button class="btn" onclick="window.print()">🖨️ Print Worksheet / Save PDF</button>
  </div>

  <div class="sheets-wrapper">
    <!-- PAGE 1: Architectural Concept & Teacher Code Architecture -->
    <div class="a4-page">
      <div>
        <div class="master-header">
          <div class="top-meta">
            <span class="course-badge">NextSem .NET Enterprise 50-Day Practical Academy</span>
            <span>nextsem.online/practical/dotnet</span>
          </div>
          <div class="title-row">
            <div>
              <div class="block-title">Day ${dayStr}: ${escapeHtml(title)}</div>
              <div style="font-size:11.5px; font-weight:700;">Sprint ${lesson.sprint} • ${escapeHtml(lesson.category)} • Estimated Lab Time: ${escapeHtml(lesson.estimatedTime)}</div>
            </div>
            <div style="font-size:12px; font-weight:900; border:1.8px solid #000; padding:2px 8px; border-radius:4px;">SHEET 01 / 02</div>
          </div>
        </div>

        <!-- Concept & Architectural Theory -->
        <div class="laser-box thick">
          <div class="box-title">
            <span>1. Core Architectural Overview & Key Rules</span>
            <span style="font-size:10px; font-family:'JetBrains Mono';">Theory Digest</span>
          </div>
          <p style="font-size:12.5px; margin-bottom:6px;"><b>Overview:</b> ${escapeHtml(lesson.concept.overview)}</p>
          <div class="two-col" style="margin-bottom:0;">
            <div>
              <b>Core Objectives & Mastery Points:</b>
              <ul class="laser-list" style="margin-top:3px;">
                ${lesson.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <b>Key Architectural Concepts:</b>
              <ul class="laser-list" style="margin-top:3px;">
                ${lesson.concept.keyPoints.slice(0, 4).map(kp => `<li>${escapeHtml(kp)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Teacher Reference Implementation -->
        <div class="laser-box">
          <div class="box-title">
            <span>2. Teacher Reference Demo (${escapeHtml(lesson.teacherDemo.title)})</span>
            <span style="font-size:10px; font-family:'JetBrains Mono';">${lesson.teacherDemo.language.toUpperCase()}</span>
          </div>
          <p style="font-size:12px; margin-bottom:4px;">${escapeHtml(lesson.teacherDemo.explanation)}</p>
          <div class="code-block">${escapeHtml(lesson.teacherDemo.code)}</div>
        </div>

        <!-- Concept Check Questions -->
        <div class="laser-box callout">
          <div class="box-title">
            <span>3. Concept Verification & Architecture Questions</span>
            <span style="font-size:10px; font-family:'JetBrains Mono';">Answer Workspace</span>
          </div>
          <div class="worksheet-item">
            <div class="q-header">
              <span>Q1. Explain the primary enterprise advantage of this feature and what pitfall it eliminates.</span>
              <span>[5 Marks]</span>
            </div>
            <div class="workspace-area"><span class="workspace-label">Student Explanation Space</span></div>
          </div>
        </div>
      </div>

      <div class="master-footer">
        <div>Day ${dayStr} .NET Practical Worksheet</div>
        <div>NextSem .NET Cloud & Enterprise Series • nextsem.online</div>
        <div>Sheet 1 of 2</div>
      </div>
    </div>

    <!-- PAGE 2: Hands-on Lab, Step-by-Step Tasks & Viva Verification -->
    <div class="a4-page">
      <div>
        <div class="master-header">
          <div class="top-meta">
            <span class="course-badge">Lab Execution & Verification</span>
            <span>CLI Target: ${escapeHtml(lesson.practicalLab.cliCommand)}</span>
          </div>
          <div class="title-row">
            <div>
              <div class="block-title">Day ${dayStr} Lab: ${escapeHtml(lesson.practicalLab.labTitle)}</div>
              <div style="font-size:11.5px; font-weight:700;">Target File: <span style="font-family:'JetBrains Mono';">${escapeHtml(lesson.practicalLab.primaryFile)}</span></div>
            </div>
            <div style="font-size:12px; font-weight:900; border:1.8px solid #000; padding:2px 8px; border-radius:4px;">SHEET 02 / 02</div>
          </div>
        </div>

        <!-- Hands-on Lab Specs -->
        <div class="laser-box thick">
          <div class="box-title">
            <span>1. Hands-on Lab Specifications & CLI Setup</span>
            <span style="font-size:10px; font-family:'JetBrains Mono';">Lab Tasks</span>
          </div>
          <p style="font-size:12px; margin-bottom:4px;">${escapeHtml(lesson.practicalLab.labDescription)}</p>
          <div style="font-size:11.5px; font-family:'JetBrains Mono'; background:#fafafa; border:1.2px solid #000; padding:4px 8px; border-radius:4px; margin-bottom:6px;">
            <b>CLI Command:</b> ${escapeHtml(lesson.practicalLab.cliCommand)}
          </div>
          <div class="two-col" style="margin-bottom:0;">
            <div>
              <b>Step-by-Step Practical Tasks:</b>
              <ul class="laser-list" style="margin-top:3px;">
                ${lesson.practicalLab.tasks.map((t, idx) => `<li><b>Task ${idx+1}:</b> ${escapeHtml(t.title)} - ${escapeHtml(t.instruction)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <b>Starter Code / Template:</b>
              <div class="code-block" style="font-size:10.5px; max-height:140px;">${escapeHtml(lesson.practicalLab.starterCode.slice(0, 320))}...</div>
            </div>
          </div>
        </div>

        <!-- Debugging Challenge & Viva -->
        <div class="two-col">
          <div class="laser-box">
            <div class="box-title">
              <span>2. Debug Challenge (${escapeHtml(lesson.debuggingChallenge ? lesson.debuggingChallenge.title : 'Bug Fix')})</span>
              <span style="font-size:10px; font-family:'JetBrains Mono';">Find Bug</span>
            </div>
            <div class="code-block" style="font-size:10.5px; color:#991b1b; max-height:110px;">${escapeHtml((lesson.debuggingChallenge?.buggyCode || '').slice(0, 260))}</div>
            <p style="font-size:11px; margin-top:3px;"><b>Error Description:</b> ${escapeHtml(lesson.debuggingChallenge?.bugExplanation || 'Fix syntax/runtime exception')}</p>
            <div class="workspace-area" style="min-height:50px;"><span class="workspace-label">Your Bug Fix & Explanation</span></div>
          </div>

          <div class="laser-box">
            <div class="box-title">
              <span>3. Technical Viva Check</span>
              <span style="font-size:10px; font-family:'JetBrains Mono';">Interview Check</span>
            </div>
            <p style="font-size:11.5px; font-weight:700; margin-bottom:4px;">Q: ${escapeHtml(lesson.vivaCheck.question)}</p>
            <ul style="list-style-type:none; padding-left:0; font-size:11px;">
              ${lesson.vivaCheck.options.map((opt, oi) => `<li style="margin-bottom:2px;">[ &nbsp; ] <b>${String.fromCharCode(65 + oi)}.</b> ${escapeHtml(opt)}</li>`).join('')}
            </ul>
            <div class="workspace-area" style="min-height:42px; margin-top:5px;"><span class="workspace-label">Technical Justification Space</span></div>
          </div>
        </div>

        <!-- Student Self Verification Workspace -->
        <div class="worksheet-item" style="margin-bottom:0;">
          <div class="q-header">
            <span>Student Final Verification & GitHub Repository Record</span>
            <span>Checklist</span>
          </div>
          <div style="font-size:11.5px; display:flex; justify-content:space-between; align-items:center;">
            <span>[ &nbsp; ] Code Compiles Successfully (0 Warnings, 0 Errors)</span>
            <span>[ &nbsp; ] Committed to GitHub</span>
            <span>Date: ____________ &nbsp; Signature: ____________</span>
          </div>
        </div>
      </div>

      <div class="master-footer">
        <div>Day ${dayStr} .NET Practical Worksheet</div>
        <div>NextSem .NET Cloud & Enterprise Series • nextsem.online</div>
        <div>Sheet 2 of 2 • Day ${dayStr} Complete</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// Generate an Index HTML page linking all 14 worksheets
function generateWorksheetIndex(lessons) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>.NET Enterprise Practical Worksheets Hub • NextSem</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background-color: #0b0f19; color: #f8fafc; font-family: 'Plus Jakarta Sans', sans-serif; padding: 30px 20px; }
    .max-container { max-width: 1000px; margin: 0 auto; }
    .hub-header { text-align: center; margin-bottom: 30px; border-bottom: 1px solid #1e293b; padding-bottom: 20px; }
    .hub-title { font-size: 28px; font-weight: 900; color: #ffffff; margin-bottom: 8px; }
    .hub-sub { font-size: 14px; color: #94a3b8; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .card { background: #131b2e; border: 1px solid #1e293b; border-radius: 12px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; transition: all 0.2s; }
    .card:hover { border-color: #512bd4; transform: translateY(-2px); }
    .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .badge { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px; background: #512bd4; color: #fff; }
    .sprint-tag { font-size: 11px; color: #64748b; font-weight: 700; }
    .lesson-title { font-size: 15px; font-weight: 800; color: #ffffff; margin-bottom: 12px; line-height: 1.4; }
    .btn-open { background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 800; padding: 8px 14px; border-radius: 6px; text-align: center; display: block; }
    .btn-open:hover { background: #1d4ed8; }
  </style>
</head>
<body>
  <div class="max-container">
    <div class="hub-header">
      <h1 class="hub-title">⚡ .NET Enterprise Practical Worksheets Hub</h1>
      <p class="hub-sub">Laser-printable 2-Page Practice Worksheets with Theory, Teacher Demo, Hands-on Lab Tasks, Debug Challenge & Viva for every lesson.</p>
    </div>
    <div class="grid">
      ${lessons.map(l => {
        const dayStr = l.day < 10 ? `0${l.day}` : `${l.day}`;
        return `
        <div class="card">
          <div>
            <div class="card-top">
              <span class="badge">Day ${dayStr}</span>
              <span class="sprint-tag">Sprint ${l.sprint}</span>
            </div>
            <h3 class="lesson-title">${escapeHtml(l.title)}</h3>
          </div>
          <a href="/worksheets/dotnet/${l.slug}.html" target="_blank" class="btn-open">🖨️ Open Laser Worksheet</a>
        </div>
        `;
      }).join('')}
    </div>
  </div>
</body>
</html>`;
}

module.exports = { generateLessonWorksheet, generateWorksheetIndex };
