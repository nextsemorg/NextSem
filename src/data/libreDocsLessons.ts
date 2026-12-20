export interface LibreDocLesson {
  id: number;
  tag: string;
  title: string;
  pageTask: string;
  summary: string;
  steps: string[];
  codeExample?: {
    title: string;
    language: string;
    code: string;
  };
  shortcuts: { action: string; keys: string }[];
  quickCheck: { q: string; a: string }[];
}

export const LIBRE_DOCS_LESSONS: LibreDocLesson[] = [
  {
    id: 1,
    tag: "Lesson 1 • Windows Setup",
    title: "Download & Install LibreOffice on Your Windows PC",
    pageTask: "Task: Download and install LibreOffice on Windows, take a screenshot of the completed setup (or LibreOffice Writer search), and upload it to unlock Lesson 2.",
    summary:
      "Before writing documents, install the free, open-source LibreOffice suite on Windows 11/10 from the official website and verify the installation.",
    steps: [
      "Open https://www.libreoffice.org/download/download-libreoffice/ in Chrome or Edge and click Download (Windows 64-bit).",
      "Run the downloaded .msi installer → click Next → Typical → Install, then click Finish when setup completes.",
      "Press the Windows key and type \"LibreOffice Writer\" to confirm it is installed on your PC.",
      "Take a screenshot (Win + Shift + S) of your LibreOffice install/search screen and upload it on the right to verify, save to your GitHub libre-writer/ folder, and unlock Lesson 2.",
    ],
    shortcuts: [
      { action: "Open Start / Search", keys: "Windows Key" },
      { action: "Take Screenshot (Snipping Tool)", keys: "Win + Shift + S" },
      { action: "Open Downloads Folder", keys: "Ctrl + J (in Browser)" },
    ],
    quickCheck: [
      { q: "Where should you download LibreOffice safely?", a: "From the official website: libreoffice.org." },
      { q: "Which shortcut captures a screenshot on Windows 11?", a: "Win + Shift + S." },
      { q: "What is LibreOffice Writer's default file format?", a: ".odt (OpenDocument Text)." },
    ],
  },
  {
    id: 2,
    tag: "Lesson 2 • Create & Save",
    title: "Open LibreOffice Writer, Create a New Document & Save It (.odt)",
    pageTask: "Task: Open LibreOffice Writer, create a new document (Ctrl+N), type a heading, save it as a .odt file (Ctrl+S), and upload a screenshot to unlock Lesson 3.",
    summary:
      "Launch LibreOffice Writer, create your first blank document, type your name/heading, and save it safely as an .odt file on your PC.",
    steps: [
      "Open LibreOffice Writer from Windows Start Menu (or press Ctrl + N inside LibreOffice to open a new Text Document).",
      "Type a short title on the page, such as: My First LibreOffice Writer Document - <Your Name>.",
      "Press Ctrl + S (or File → Save As), choose Documents, name it my-first-doc.odt, and click Save.",
      "Take a screenshot (Win + Shift + S) showing your saved .odt filename in the LibreOffice Writer title bar and upload it on the right to verify, save to your GitHub libre-writer/ folder, and unlock Lesson 3.",
    ],
    shortcuts: [
      { action: "New Text Document", keys: "Ctrl + N" },
      { action: "Save Document", keys: "Ctrl + S" },
      { action: "Save As (.odt / .docx)", keys: "Ctrl + Shift + S" },
    ],
    quickCheck: [
      { q: "Which shortcut creates a new document in LibreOffice Writer?", a: "Ctrl + N." },
      { q: "Which shortcut saves the current document?", a: "Ctrl + S." },
      { q: "Where can you see the saved filename in LibreOffice Writer?", a: "In the top window title bar (e.g. my-first-doc.odt — LibreOffice Writer)." },
    ],
  },
  {
    id: 3,
    tag: "Formatting • Clean Text",
    title: "Font Formatting, Alignment & Clear Direct Formatting",
    pageTask: "Task: Center your title (Ctrl+E), bold key words (Ctrl+B), and fix messy paste with Ctrl+M.",
    summary:
      "Make documents readable with clean fonts, spacing, alignment, and Ctrl + M to strip messy formatting pasted from the web.",
    steps: [
      "Select text → pick a clean font (Liberation Sans / Inter, 11–12 pt for body text).",
      "Use Bold (Ctrl + B), Italic (Ctrl + I), and Underline (Ctrl + U) sparingly for key terms.",
      "Align text cleanly: Left (Ctrl + L), Center (Ctrl + E), Right (Ctrl + R), or Justify (Ctrl + J).",
      "Pasted messy text from a website? Select it and press Ctrl + M (Clear Direct Formatting) or Ctrl + Shift + V (Unformatted Text).",
    ],
    shortcuts: [
      { action: "Bold / Italic / Underline", keys: "Ctrl + B / I / U" },
      { action: "Align Left / Center / Justify", keys: "Ctrl + L / E / J" },
      { action: "Clear Direct Formatting", keys: "Ctrl + M" },
      { action: "Paste Unformatted Text", keys: "Ctrl + Shift + V" },
    ],
    quickCheck: [
      { q: "Which shortcut removes messy formatting from selected text?", a: "Ctrl + M (Clear Direct Formatting)." },
      { q: "Which shortcut centers a heading?", a: "Ctrl + E." },
      { q: "How do you paste text without keeping website fonts and colors?", a: "Ctrl + Shift + V (Paste Special → Unformatted Text)." },
    ],
  },
  {
    id: 4,
    tag: "Structure • Styles & TOC",
    title: "Paragraph Styles, Headings & Auto Table of Contents",
    pageTask: "Task: Apply Heading 1 (Ctrl+1) & Heading 2 (Ctrl+2), then insert an Auto Table of Contents.",
    summary:
      "Instead of manually resizing every heading, apply Heading 1–3 Styles so LibreOffice builds an automatic Table of Contents in seconds.",
    steps: [
      "Press F11 (or open Styles in the Sidebar) to view Paragraph Styles.",
      "Place your cursor on a chapter title and apply Heading 1 (Ctrl + 1); use Heading 2 (Ctrl + 2) for sub-sections.",
      "Go to the start of your document → Insert → Table of Contents and Index → Table of Contents, Index or Bibliography.",
      "Right-click the Table of Contents anytime and click Update Index whenever you add new pages.",
    ],
    shortcuts: [
      { action: "Open Styles Sidebar", keys: "F11" },
      { action: "Apply Heading 1 / 2 / 3", keys: "Ctrl + 1 / 2 / 3" },
      { action: "Apply Body Text Style", keys: "Ctrl + 0" },
    ],
    quickCheck: [
      { q: "Which key toggles the Styles Sidebar in Writer?", a: "F11." },
      { q: "What must you apply to titles so Auto Table of Contents detects them?", a: "Heading Styles (Heading 1, Heading 2, Heading 3)." },
      { q: "How do you refresh page numbers in an existing Table of Contents?", a: "Right-click the TOC → Update Index." },
    ],
  },
  {
    id: 5,
    tag: "Layout • Lists & Pages",
    title: "Lists, Page Breaks, Headers, Footers & Page Numbers",
    pageTask: "Task: Add a numbered list (F12), insert a Page Break (Ctrl+Enter), and add Page Numbers in Footer.",
    summary:
      "Keep multi-page assignments and notes organized using real Page Breaks, running Headers/Footers, and automatic Page X of Y numbering.",
    steps: [
      "Start a bulleted list (Shift + F12) or numbered list (F12); press Tab to indent a sub-item and Shift + Tab to outdent.",
      "Never press Enter 10 times to start a new page — press Ctrl + Enter to insert a clean Page Break.",
      "Click Insert → Header and Footer → Header / Footer → Default Page Style.",
      "Inside the Footer, click Insert → Page Number and Insert → Field → Page Count to show Page X of Y.",
    ],
    shortcuts: [
      { action: "Insert Page Break", keys: "Ctrl + Enter" },
      { action: "Toggle Numbered List", keys: "F12" },
      { action: "Toggle Bulleted List", keys: "Shift + F12" },
    ],
    quickCheck: [
      { q: "What is the proper shortcut to start a new page in Writer?", a: "Ctrl + Enter (Page Break)." },
      { q: "Which key toggles a Numbered List?", a: "F12." },
      { q: "Where do you add automatic Page Numbers?", a: "Insert → Header and Footer → Footer, then Insert → Page Number." },
    ],
  },
  {
    id: 6,
    tag: "Media & Page Setup",
    title: "Tables, Images & A4 Page Setup",
    pageTask: "Task: Insert a 2×3 Table (Ctrl+F12) and set Page Size to A4 Portrait with 1.6 cm Left Margin.",
    summary:
      "Insert crisp data tables, wrap images cleanly around text, and configure A4 or A5 page size and margins for spiral printing.",
    steps: [
      "Press Ctrl + F12 (or Table → Insert Table) to choose rows and columns; use Tab to jump between cells.",
      "Click Insert → Image to add a picture, then right-click → Wrap → Optimal Page Wrap so text flows neatly.",
      "Open Format → Page Style → Page tab to switch between A4 (210×297 mm) and A5 (148×210 mm).",
      "Increase Left Margin (e.g., 1.6 cm / 0.63 in) when printing spiral-bound notebooks.",
    ],
    shortcuts: [
      { action: "Insert Table", keys: "Ctrl + F12" },
      { action: "Next Table Cell / New Row", keys: "Tab" },
      { action: "Page Setup Dialog", keys: "Format → Page Style" },
    ],
    quickCheck: [
      { q: "Which shortcut inserts a Table in LibreOffice Writer?", a: "Ctrl + F12." },
      { q: "What are the dimensions of an A5 page?", a: "148 × 210 mm (half of A4)." },
      { q: "Which margin should be wider for spiral-bound left-edge printing?", a: "Left margin." },
    ],
  },
  {
    id: 7,
    tag: "Review & Export",
    title: "Find & Replace, Spell Check, Track Changes & Print Preview",
    pageTask: "Task: Run Find & Replace (Ctrl+H), check spelling (F7), and preview before printing (Ctrl+Shift+O).",
    summary:
      "Proofread and finalize any document fast using Find & Replace, F7 Spell Check, Track Changes, and Print Preview before exporting.",
    steps: [
      "Press Ctrl + H to open Find & Replace and fix repeated spelling or term changes across the whole document.",
      "Press F7 to run Spelling and Grammar check.",
      "Turn on Edit → Track Changes → Record when reviewing a classmate's or team member's document.",
      "Press Ctrl + Shift + O for Print Preview, then Ctrl + P to print or export a clean PDF.",
    ],
    shortcuts: [
      { action: "Find & Replace", keys: "Ctrl + H" },
      { action: "Spelling Check", keys: "F7" },
      { action: "Print Preview", keys: "Ctrl + Shift + O" },
      { action: "Print", keys: "Ctrl + P" },
    ],
    quickCheck: [
      { q: "Which shortcut opens Find & Replace in LibreOffice Writer?", a: "Ctrl + H." },
      { q: "Which function key starts Spell Check?", a: "F7." },
      { q: "Which shortcut opens Print Preview before printing?", a: "Ctrl + Shift + O." },
    ],
  },
  {
    id: 8,
    tag: "Macros • Record & Run",
    title: "Record & Run Your First Macro in LibreOffice Writer",
    pageTask: "Task: Enable Macro Recording, record a formatting macro (Bold + Center), save it in Module1, and upload a screenshot of the Macro dialog to unlock Lesson 9.",
    summary:
      "Automate repetitive formatting or header insertion with one click by recording a macro in LibreOffice Writer.",
    steps: [
      "Enable recording: Tools → Options → LibreOffice → Advanced → check \"Enable macro recording (may be limited)\" → click OK.",
      "Click Tools → Macros → Record Macro (a small floating Stop Recording window appears).",
      "Perform the steps you want to automate (e.g. type a heading, press Ctrl + E to center, Ctrl + B to bold), then click Stop Recording.",
      "Save the macro inside My Macros → Standard → Module1 (e.g. FormatHeading), run it via Tools → Macros → Run Macro, take a screenshot (Win + Shift + S), and upload to verify & save to GitHub libre-writer/.",
    ],
    shortcuts: [
      { action: "Open Options (Enable Recording)", keys: "Alt + F12" },
      { action: "Record Macro", keys: "Tools → Macros → Record Macro" },
      { action: "Run Saved Macro", keys: "Tools → Macros → Run Macro" },
    ],
    quickCheck: [
      { q: "Where do you turn on macro recording in LibreOffice?", a: "Tools → Options → LibreOffice → Advanced → Enable macro recording." },
      { q: "Where are personal macros saved by default?", a: "My Macros → Standard → Module1." },
      { q: "Which button ends recording and opens the Save Macro dialog?", a: "Stop Recording." },
    ],
  },
  {
    id: 9,
    tag: "LibreOffice Basic • Language",
    title: "Learn LibreOffice Basic (StarBasic) — The Macro Programming Language",
    pageTask: "Task: Open Tools → Macros → Edit Macros, write a Sub GreetStudent() macro using Dim, InputBox, If...Else, and MsgBox, press F5 to run it, and upload a screenshot to unlock Lesson 10.",
    summary:
      "LibreOffice macros are programmed in LibreOffice Basic (StarBasic). Learn Sub/End Sub blocks, variables (Dim), user input (InputBox), conditions (If/Else), loops (For/Next), and popup messages (MsgBox).",
    steps: [
      "1. Structure (Sub ... End Sub): Every macro starts with Sub MacroName() and ends with End Sub. Comments start with a single quote (') or REM.",
      "2. Variables (Dim): Declare variables using Dim studentName As String or Dim marks As Integer.",
      "3. Input & Output: Use InputBox(\"Prompt\") to ask the user for text, and MsgBox \"Hello \" & studentName to show a popup.",
      "4. Conditions & Loops: Use If marks >= 40 Then ... Else ... End If for decisions, and For i = 1 To 3 ... Next i to repeat actions. Open Tools → Macros → Edit Macros, paste the code below into Module1, press F5, and upload a screenshot.",
    ],
    codeExample: {
      title: "LibreOffice Basic (StarBasic) — Variables, InputBox, If/Else & Loop",
      language: "LibreOffice Basic",
      code: `Sub GreetStudent()
  ' 1. Declare variables
  Dim studentName As String
  Dim copies As Integer
  Dim i As Integer

  ' 2. Take input from user
  studentName = InputBox("Enter your name:", "NextSem Macro")
  If studentName = "" Then
    MsgBox "No name entered!"
    Exit Sub
  End If

  ' 3. Loop 2 times & show message
  copies = 2
  For i = 1 To copies
    MsgBox "Welcome " & studentName & " (Step " & i & " of " & copies & ")"
  Next i
End Sub`,
    },
    shortcuts: [
      { action: "Open Basic IDE", keys: "Tools → Macros → Edit Macros" },
      { action: "Run Current Macro", keys: "F5" },
      { action: "Step Into Next Line (Debug)", keys: "F8" },
    ],
    quickCheck: [
      { q: "Which programming language is built into LibreOffice for writing macros?", a: "LibreOffice Basic (also called StarBasic)." },
      { q: "Which keyword declares a variable in LibreOffice Basic?", a: "Dim (e.g. Dim name As String)." },
      { q: "How do you ask a user for text input inside a Basic macro?", a: "InputBox(\"Enter text:\")." },
    ],
  },
  {
    id: 10,
    tag: "LibreOffice Basic • Document API",
    title: "Write a Writer Document Macro (ThisComponent) & Bind a Shortcut",
    pageTask: "Task: Write a Basic macro using ThisComponent.Text to insert a formatted header into your document, bind it to Ctrl+Shift+M in Tools → Customize, and upload a screenshot.",
    summary:
      "Go beyond popups: use LibreOffice's UNO object ThisComponent to insert text, headings, and timestamps directly into your active Writer document, then assign it to a keyboard shortcut.",
    steps: [
      "1. Active Document (ThisComponent): In LibreOffice Basic, ThisComponent refers to your currently open Writer document.",
      "2. Text & Cursor: Get the document body with oText = ThisComponent.Text, then create a cursor at the top: oCursor = oText.createTextCursor().",
      "3. Insert Text: Call oText.insertString(oCursor, \"NextSem Assignment\" & Chr(10), False) — Chr(10) adds a new line.",
      "4. Assign Shortcut: Test with F5, then go to Tools → Customize → Keyboard → Category: LibreOffice Macros → My Macros → Standard → Module1 → select InsertHeader → pick Ctrl + Shift + M → Modify → OK. Upload a screenshot to verify & save to GitHub libre-writer/.",
    ],
    codeExample: {
      title: "LibreOffice Basic — Insert Header Directly into Writer Document",
      language: "LibreOffice Basic",
      code: `Sub InsertAssignmentHeader()
  Dim oDoc As Object
  Dim oText As Object
  Dim oCursor As Object
  Dim studentName As String

  studentName = InputBox("Student Name:", "Auto Header Macro")
  If studentName = "" Then Exit Sub

  oDoc = ThisComponent
  oText = oDoc.Text
  oCursor = oText.createTextCursor()
  oCursor.gotoStart(False)

  oText.insertString(oCursor, "=================================" & Chr(10), False)
  oText.insertString(oCursor, "NextSem Academy • Practical Report" & Chr(10), False)
  oText.insertString(oCursor, "Submitted by: " & studentName & Chr(10), False)
  oText.insertString(oCursor, "=================================" & Chr(10) & Chr(10), False)

  MsgBox "Header inserted at top of document!"
End Sub`,
    },
    shortcuts: [
      { action: "Run Macro in Basic IDE", keys: "F5" },
      { action: "Insert Newline in Basic String", keys: "Chr(10)" },
      { action: "Bind Keyboard Shortcut", keys: "Tools → Customize → Keyboard" },
    ],
    quickCheck: [
      { q: "What does ThisComponent represent in a LibreOffice Writer Basic macro?", a: "The currently active/open Writer document." },
      { q: "Which method inserts text at a cursor position in Writer Basic?", a: "oText.insertString(oCursor, \"text\", False)." },
      { q: "Where do you bind your Basic macro to a keyboard shortcut?", a: "Tools → Customize → Keyboard tab." },
    ],
  },
];
