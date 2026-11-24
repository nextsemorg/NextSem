# NextSem Workspace Rules & Local Port Registry

## 1. Core Rule: Local Server Policy
- **One Active Server Rule**: Never run multiple dev servers simultaneously in the background unless explicitly requested.
- **Port Collision Prevention**: Before starting any dev server, ensure existing servers on ports `3000`, `3001`, `3002`, `3003`, etc. are identified. Kill stale/orphan background tasks immediately.
- **Background Task Discipline**: Every long-running CLI or daemon command must have a strict timeout or be terminated once its purpose is complete.

---

## 2. Standardized Local Port Allocation

| Subdomain / Project | Directory Path | Tech Stack | Local Port | Local URL | Live Production URL |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Core Ecosystem Hub** | `nextsemorg/nextsem.online` | Next.js (App Router) | **3000** | `http://localhost:3000` | https://nextsem.online |
| **BCA Portal** | `nextsemorg/bca.nextsem.online` | Next.js / Vite | **3001** | `http://localhost:3001` | https://bca.nextsem.online |
| **NCERT StudyGuide** | `nextsemorg/ncert.nextsem.online` | Vite + React + TS | **3002** | `http://localhost:3002` | https://ncert.nextsem.online |
| **MCA Portal** | `nextsemorg/mca.nextsem.online` | Next.js | **3003** | `http://localhost:3003` | https://mca.nextsem.online |
| **Worksheet Studio** | `nextsemorg/worksheet.nextsem.online` | Node / Static / Vite | **3004** | `http://localhost:3004` | https://worksheet.nextsem.online |
| **PDF Tools & Viewer** | `nextsemorg/pdf.nextsem.online` | React / PDF.js | **3005** | `http://localhost:3005` | https://pdf.nextsem.online |

---

## 3. Allowed Local Commands by Repository

### A. `nextsem.online` (Hub)
- **Start Local Server**: `npm run dev` (Runs on Port 3000)
- **Build**: `npm run build`
- **Deploy**: `npm run deploy:prod` or `git push origin main`

### B. `ncert.nextsem.online` (NCERT StudyGuide & Worksheets)
- **Start Local Server**: `npm run dev` (Runs on Port 3002)
- **Build**: `npm run build`
- **Git Push / Deploy**: Push to GitLab authenticated remote or GitHub remote

### C. `worksheet.nextsem.online` (Template & Engine Studio)
- **Generate Worksheets**: `node build_curriculum_iemh205.cjs` or `node build_class9_workbook.cjs`
- **Render Engine**: Uses Chrome Headless (`chrome.exe --headless=new --print-to-pdf`)

---

## 4. Git Push & Authentication Rules
- Always verify remote credentials and remove invalid push URLs in `.git/config`.
- Avoid long-hanging unauthenticated git pushes by applying explicit timeouts.
- When committing changes, maintain clear imperative messages: `feat(...)`, `fix(...)`, `chore(...)`.
