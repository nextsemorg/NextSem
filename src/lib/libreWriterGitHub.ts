import { GithubAuthProvider, linkWithPopup, signInWithPopup, type UserCredential } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export interface OcrAnalysisResult {
  ok: boolean;
  confidence: number;
  detectedKeywords: string[];
  rawTextExcerpt: string;
  message: string;
}

export interface GitHubConnection {
  accessToken: string;
  username: string;
  avatarUrl?: string;
  profileUrl: string;
}

export interface GitHubPagesRecord {
  username: string;
  repoName: string;
  pagesUrl: string;
  repoUrl: string;
  updatedAt: string;
  lessons: Record<
    number,
    {
      filePath: string;
      lessonTitle: string;
      uploadedAt: string;
    }
  >;
}

const GITHUB_PAGES_STORAGE_KEY = "nextsem_github_pages_profile";
const GITHUB_CONN_STORAGE_KEY = "nextsem_github_connection";

export function loadSavedGitHubConnection(): GitHubConnection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(GITHUB_CONN_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GitHubConnection) : null;
  } catch {
    return null;
  }
}

export function saveGitHubConnection(conn: GitHubConnection | null): void {
  if (typeof window === "undefined") return;
  try {
    if (conn) {
      localStorage.setItem(GITHUB_CONN_STORAGE_KEY, JSON.stringify(conn));
    } else {
      localStorage.removeItem(GITHUB_CONN_STORAGE_KEY);
    }
  } catch {
    // ignore quota errors
  }
}

export function loadSavedGitHubPages(): GitHubPagesRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(GITHUB_PAGES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GitHubPagesRecord) : null;
  } catch {
    return null;
  }
}

export function saveGitHubPagesRecord(record: GitHubPagesRecord): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(GITHUB_PAGES_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // ignore quota errors
  }
}

function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image file."));
    };
    img.src = url;
  });
}

/**
 * Analyses a student's uploaded screenshot client-side using Tesseract.js OCR.
 * Lesson 1 specifically verifies a search for "LibreOffice Writer".
 */
export async function analyzeLibreScreenshot(
  file: File,
  lessonId: number,
  onProgress?: (pct: number) => void
): Promise<OcrAnalysisResult> {
  const { width, height } = await getImageDimensions(file);
  if (width < 250 || height < 150) {
    return {
      ok: false,
      confidence: 0,
      detectedKeywords: [],
      rawTextExcerpt: "",
      message: `Image is too small (${width}×${height}px). Please upload a full screenshot.`,
    };
  }

  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng", 1, {
    logger: (m: { status?: string; progress?: number }) => {
      if (m.status === "recognizing text" && typeof m.progress === "number") {
        onProgress?.(Math.round(m.progress * 100));
      }
    },
  });

  try {
    const { data } = await worker.recognize(file);
    const raw = (data.text || "").trim();
    const normalized = raw.toLowerCase().replace(/\s+/g, " ");
    const excerpt = raw.slice(0, 180);

    if (lessonId === 1) {
      const searchTerms = [
        "libreoffice",
        "libre",
        "writer",
        "iibreoffice",
        "libre0ffice",
        "install",
        "wizard",
        "setup",
        "download",
        "document foundation",
      ];
      const matched = searchTerms.filter((t) => normalized.includes(t));
      const hasInstallOrSearch =
        matched.includes("libreoffice") ||
        matched.includes("libre") ||
        matched.includes("iibreoffice") ||
        matched.includes("libre0ffice") ||
        matched.includes("writer") ||
        matched.includes("document foundation") ||
        (matched.includes("install") && matched.includes("wizard"));

      if (hasInstallOrSearch) {
        return {
          ok: true,
          confidence: Math.round(data.confidence || 0),
          detectedKeywords: matched,
          rawTextExcerpt: excerpt,
          message:
            "Screenshot verified! Detected LibreOffice installation/search. Moving you to Lesson 2!",
        };
      }

      return {
        ok: false,
        confidence: Math.round(data.confidence || 0),
        detectedKeywords: [],
        rawTextExcerpt: excerpt,
        message:
          'Could not detect LibreOffice in this screenshot. Take a screenshot of the LibreOffice download/installer or searching "LibreOffice Writer" in Windows Search and upload it.',
      };
    }

    if (lessonId === 2) {
      const saveTerms = [
        "libreoffice",
        "libre",
        "writer",
        ".odt",
        "odt",
        "untitled",
        "save",
        "file",
        "edit",
        "view",
        "insert",
        "format",
      ];
      const matched = saveTerms.filter((t) => normalized.includes(t));
      const hasDocEvidence =
        matched.includes(".odt") ||
        matched.includes("odt") ||
        matched.includes("libreoffice") ||
        matched.includes("writer") ||
        matched.includes("untitled") ||
        (matched.includes("file") && matched.includes("edit"));

      if (hasDocEvidence) {
        return {
          ok: true,
          confidence: Math.round(data.confidence || 0),
          detectedKeywords: matched,
          rawTextExcerpt: excerpt,
          message:
            "Screenshot verified! Detected your saved LibreOffice Writer document. Moving you to Lesson 3!",
        };
      }

      return {
        ok: false,
        confidence: Math.round(data.confidence || 0),
        detectedKeywords: [],
        rawTextExcerpt: excerpt,
        message:
          "Could not detect your LibreOffice Writer document window. Open LibreOffice Writer, save your .odt file (Ctrl+S), and upload a full screenshot showing the title bar & menu.",
      };
    }

    if (lessonId === 8 || lessonId === 9 || lessonId === 10) {
      const macroTerms = [
        "macro",
        "macros",
        "module1",
        "standard",
        "basic",
        "sub",
        "end sub",
        "msgbox",
        "inputbox",
        "thiscomponent",
        "insertstring",
        "dispatcher",
        "customize",
        "keyboard",
        "libreoffice",
        "record",
      ];
      const matched = macroTerms.filter((t) => normalized.includes(t));
      const hasMacroEvidence =
        matched.includes("macro") ||
        matched.includes("macros") ||
        matched.includes("module1") ||
        matched.includes("dispatcher") ||
        matched.includes("thiscomponent") ||
        matched.includes("insertstring") ||
        matched.includes("end sub") ||
        matched.includes("msgbox") ||
        matched.includes("inputbox") ||
        (matched.includes("customize") && matched.includes("keyboard"));

      if (hasMacroEvidence) {
        return {
          ok: true,
          confidence: Math.round(data.confidence || 0),
          detectedKeywords: matched,
          rawTextExcerpt: excerpt,
          message:
            lessonId === 8
              ? "Screenshot verified! Detected LibreOffice Macro recording/dialog. Moving you to Lesson 9!"
              : lessonId === 9
                ? "Screenshot verified! Detected LibreOffice Basic code. Moving you to Lesson 10!"
                : "Screenshot verified! Detected LibreOffice Basic Document Macro / Shortcut customization. All Macro lessons complete!",
        };
      }

      return {
        ok: false,
        confidence: Math.round(data.confidence || 0),
        detectedKeywords: [],
        rawTextExcerpt: excerpt,
        message:
          lessonId === 8
            ? "Could not detect the LibreOffice Macro dialog. Open Tools → Macros → Run Macro (or Record Macro) and upload a full screenshot."
            : "Could not detect the LibreOffice Basic IDE or Customize Keyboard dialog. Open Tools → Macros → Edit Macros (or Tools → Customize) and upload a full screenshot.",
      };
    }

    const lessonTerms = [
      "libreoffice",
      "libre",
      "writer",
      "file",
      "edit",
      "view",
      "insert",
      "format",
      "styles",
      "table",
      "tools",
      "untitled",
      "heading",
      "find",
      "replace",
      "page",
      "font",
    ];
    const matched = lessonTerms.filter((t) => normalized.includes(t));
    if (matched.length >= 2 || normalized.includes("libre") || normalized.includes("writer")) {
      return {
        ok: true,
        confidence: Math.round(data.confidence || 0),
        detectedKeywords: matched.slice(0, 5),
        rawTextExcerpt: excerpt,
        message: `Screenshot verified! Detected LibreOffice Writer workspace (${matched.slice(0, 3).join(", ")}).`,
      };
    }

    return {
      ok: false,
      confidence: Math.round(data.confidence || 0),
      detectedKeywords: matched,
      rawTextExcerpt: excerpt,
      message:
        "Could not verify LibreOffice Writer in this screenshot. Please capture your LibreOffice Writer window clearly and upload again.",
    };
  } finally {
    await worker.terminate();
  }
}

async function fetchGitHubUser(accessToken: string): Promise<GitHubConnection> {
  const res = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
    },
  });
  if (!res.ok) {
    throw new Error("GitHub authentication failed or token lacks permissions.");
  }
  const data = (await res.json()) as {
    login: string;
    avatar_url?: string;
    html_url: string;
  };
  const conn: GitHubConnection = {
    accessToken,
    username: data.login,
    avatarUrl: data.avatar_url,
    profileUrl: data.html_url,
  };
  saveGitHubConnection(conn);
  return conn;
}

export async function signInWithGitHubForPages(): Promise<GitHubConnection> {
  const provider = new GithubAuthProvider();
  provider.addScope("public_repo");

  let result: UserCredential | null = null;
  try {
    if (auth.currentUser) {
      try {
        result = await linkWithPopup(auth.currentUser, provider);
      } catch (linkErr: unknown) {
        const code = (linkErr as { code?: string })?.code || "";
        if (code === "auth/credential-already-in-use" || code === "auth/provider-already-linked") {
          result = await signInWithPopup(auth, provider);
        } else {
          throw linkErr;
        }
      }
    } else {
      result = await signInWithPopup(auth, provider);
    }
  } catch (err: unknown) {
    // Even if Firebase throws account-exists-with-different-credential, the GitHub accessToken may be on the error
    const errCred = GithubAuthProvider.credentialFromError(err as never);
    if (errCred?.accessToken) {
      return fetchGitHubUser(errCred.accessToken);
    }
    throw err;
  }

  const cred = GithubAuthProvider.credentialFromResult(result);
  if (!cred?.accessToken) {
    throw new Error("GitHub access token was not returned. Please try again.");
  }
  return fetchGitHubUser(cred.accessToken);
}

export async function connectGitHubWithToken(token: string): Promise<GitHubConnection> {
  return fetchGitHubUser(token.trim());
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to read screenshot file."));
    reader.readAsDataURL(file);
  });
}

function textToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function upsertGitHubFile(
  token: string,
  owner: string,
  repo: string,
  path: string,
  base64Content: string,
  message: string,
  branch: string
) {
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;

  for (let attempt = 0; attempt < 3; attempt++) {
    let existingSha: string | undefined;

    const getRes = await fetch(
      `${apiUrl}?ref=${encodeURIComponent(branch)}&_t=${Date.now()}`,
      {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
        },
      }
    );
    if (getRes.status === 401) {
      throw new Error("GITHUB_TOKEN_EXPIRED: GitHub session expired. Please reconnect GitHub.");
    }
    if (getRes.ok) {
      const existing = (await getRes.json()) as { sha?: string };
      existingSha = existing.sha;
    }

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        content: base64Content,
        branch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });

    if (putRes.ok) return;

    if (putRes.status === 401) {
      throw new Error("GITHUB_TOKEN_EXPIRED: GitHub session expired. Please reconnect GitHub.");
    }
    if (putRes.status === 409 && attempt < 2) {
      await new Promise((r) => setTimeout(r, 350));
      continue;
    }

    const errBody = await putRes.text().catch(() => "");
    throw new Error(`GitHub upload failed for ${path}: ${putRes.status} ${errBody}`);
  }
}

function buildLibreWriterIndexHtml(
  username: string,
  lessons: GitHubPagesRecord["lessons"]
): string {
  const entries = Object.entries(lessons).sort((a, b) => Number(a[0]) - Number(b[0]));
  const cards = entries
    .map(([id, item]) => {
      const fileName = item.filePath.replace(/^libre-writer\//, "");
      return `
      <article class="card">
        <div class="meta">Lesson ${id} &bull; ${new Date(item.uploadedAt).toLocaleDateString()}</div>
        <h2>${item.lessonTitle.replace(/</g, "&lt;")}</h2>
        <img src="./${fileName}" alt="Lesson ${id} screenshot" loading="lazy" />
      </article>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${username} — LibreOffice Writer Portfolio | NextSem</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #060c18; color: #e2e8f0; padding: 32px 16px; }
    .wrap { max-width: 920px; margin: 0 auto; }
    header { margin-bottom: 28px; border-bottom: 1px solid #1e293b; padding-bottom: 16px; }
    .badge { display: inline-block; font-size: 12px; font-weight: 700; color: #34d399; text-transform: uppercase; letter-spacing: .06em; }
    h1 { margin: 6px 0 4px; font-size: 28px; color: #fff; }
    p { margin: 0; color: #94a3b8; font-size: 14px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; }
    .card { background: #0c1328; border: 1px solid #1e293b; border-radius: 14px; padding: 16px; }
    .meta { font-size: 12px; color: #34d399; font-weight: 700; margin-bottom: 6px; }
    h2 { margin: 0 0 12px; font-size: 16px; color: #fff; }
    img { width: 100%; border-radius: 10px; border: 1px solid #1e293b; display: block; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="badge">NextSem • LibreOffice Writer</span>
      <h1>${username}'s LibreOffice Writer Work</h1>
      <p>Verified practice screenshots published automatically from nextsem.online/libre/writer</p>
    </header>
    <section class="grid">
      ${cards}
    </section>
  </div>
</body>
</html>`;
}

/**
 * Ensures `<username>.github.io` exists, uploads the screenshot into `libre-writer/`,
 * generates `libre-writer/index.html`, enables GitHub Pages, and persists the public URL.
 */
export async function saveScreenshotToGitHubPages(params: {
  conn: GitHubConnection;
  file: File;
  lessonId: number;
  lessonTitle: string;
}): Promise<GitHubPagesRecord> {
  const { conn, file, lessonId, lessonTitle } = params;
  const { accessToken: token, username } = conn;
  const repoName = `${username}.github.io`;

  let defaultBranch = "main";
  const repoRes = await fetch(`https://api.github.com/repos/${username}/${repoName}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (repoRes.status === 404) {
    const createRes = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: repoName,
        description: "My NextSem Learning Portfolio & LibreOffice Writer Screenshots",
        private: false,
        auto_init: true,
      }),
    });
    if (!createRes.ok) {
      throw new Error(`Could not create repository ${repoName}.`);
    }
    const created = (await createRes.json()) as { default_branch?: string };
    defaultBranch = created.default_branch || "main";
  } else if (repoRes.ok) {
    const existing = (await repoRes.json()) as { default_branch?: string };
    defaultBranch = existing.default_branch || "main";
  } else if (repoRes.status === 401) {
    throw new Error("GITHUB_TOKEN_EXPIRED: GitHub session expired. Please reconnect GitHub.");
  } else {
    throw new Error(`Could not access GitHub repository ${repoName}.`);
  }

  const extMatch = file.name.toLowerCase().match(/\.(png|jpg|jpeg|webp)$/);
  const ext = extMatch ? extMatch[1] : "png";
  const filePath = `libre-writer/lesson-${lessonId}-${lessonId === 1 ? "install" : "practice"}.${ext}`;
  const imgBase64 = await fileToBase64(file);

  await upsertGitHubFile(
    token,
    username,
    repoName,
    filePath,
    imgBase64,
    `Add LibreOffice Writer Lesson ${lessonId} screenshot`,
    defaultBranch
  );

  const prev = loadSavedGitHubPages();
  const mergedLessons: GitHubPagesRecord["lessons"] = {
    ...(prev?.username === username ? prev.lessons : {}),
    [lessonId]: {
      filePath,
      lessonTitle,
      uploadedAt: new Date().toISOString(),
    },
  };

  const libreIndexHtml = buildLibreWriterIndexHtml(username, mergedLessons);
  await upsertGitHubFile(
    token,
    username,
    repoName,
    "libre-writer/index.html",
    textToBase64(libreIndexHtml),
    `Publish LibreOffice Writer portfolio page (Lesson ${lessonId})`,
    defaultBranch
  );

  // Create root index.html only if none exists so we never overwrite a user's homepage
  const rootCheck = await fetch(
    `https://api.github.com/repos/${username}/${repoName}/contents/index.html?ref=${encodeURIComponent(defaultBranch)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
    }
  );
  if (rootCheck.status === 404) {
    const rootHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=./libre-writer/" /><title>${username} | NextSem Portfolio</title></head><body><a href="./libre-writer/">View LibreOffice Writer Portfolio</a></body></html>`;
    await upsertGitHubFile(
      token,
      username,
      repoName,
      "index.html",
      textToBase64(rootHtml),
      "Add root redirect to /libre-writer/",
      defaultBranch
    );
  }

  // Enable GitHub Pages on root `/` of defaultBranch (ignore 409 if already enabled)
  await fetch(`https://api.github.com/repos/${username}/${repoName}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: {
        branch: defaultBranch,
        path: "/",
      },
    }),
  }).catch(() => {});

  const record: GitHubPagesRecord = {
    username,
    repoName,
    pagesUrl: `https://${username}.github.io/libre-writer/`,
    repoUrl: `https://github.com/${username}/${repoName}/tree/${defaultBranch}/libre-writer`,
    updatedAt: new Date().toISOString(),
    lessons: mergedLessons,
  };

  saveGitHubPagesRecord(record);

  if (auth.currentUser?.uid) {
    try {
      await setDoc(
        doc(db, "users_progress", auth.currentUser.uid),
        {
          githubUsername: username,
          githubAvatarUrl: conn.avatarUrl || auth.currentUser.photoURL || null,
          githubPagesUrl: record.pagesUrl,
          githubLibreWriterRepoUrl: record.repoUrl,
          libreWriterLessonsCount: Object.keys(mergedLessons).length,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch {
      // ignore Firestore offline errors
    }
  }

  return record;
}

/**
 * Builds & upserts the unified student landing page at `<username>.github.io/home/index.html`
 * with live status cards for all NextSem courses (HTML5, VBA, LibreWriter, 50-Day Practicals).
 */
async function upsertUnifiedStudentHome(params: {
  token: string;
  username: string;
  repoName: string;
  defaultBranch: string;
  avatarUrl?: string;
  vbaDoneCount?: number;
  htmlDoneCount?: number;
  writerDoneCount?: number;
  practicalDoneCount?: number;
}) {
  const {
    token,
    username,
    repoName,
    defaultBranch,
    avatarUrl = "",
    vbaDoneCount,
    htmlDoneCount,
    writerDoneCount,
    practicalDoneCount,
  } = params;

  const toB64 = (s: string) => btoa(unescape(encodeURIComponent(s)));
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const homeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${esc(username)} — NextSem Unified Coding Home</title>
  <style>
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:#030712; color:#f8fafc; padding:32px 16px; }
    .wrap { max-width:960px; margin:0 auto; }
    .hero { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px; background:#0b1120; border:1px solid #1e293b; border-radius:24px; padding:24px 28px; margin-bottom:24px; }
    .user { display:flex; align-items:center; gap:16px; }
    .avatar { width:60px; height:60px; border-radius:999px; border:2px solid #10b981; object-fit:cover; background:#1e293b; }
    h1 { margin:0; font-size:24px; font-weight:900; }
    .sub { color:#94a3b8; font-size:14px; margin-top:4px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:16px; }
    .card { background:#0b1120; border:1px solid #1e293b; border-radius:20px; padding:20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; }
    .tag { font-size:11px; font-weight:800; color:#34d399; letter-spacing:.06em; text-transform:uppercase; }
    .title { font-size:19px; font-weight:800; margin:4px 0 0; }
    .stat { font-size:13px; color:#cbd5e1; }
    .actions { display:flex; flex-wrap:wrap; gap:8px; }
    .btn { display:inline-block; background:#10b981; color:#052e16; font-weight:800; font-size:12px; padding:8px 14px; border-radius:999px; text-decoration:none; }
    .btn-sec { display:inline-block; border:1px solid #334155; color:#cbd5e1; font-weight:700; font-size:12px; padding:7px 12px; border-radius:999px; text-decoration:none; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="hero">
      <div class="user">
        ${avatarUrl ? `<img class="avatar" src="${esc(avatarUrl)}" alt="${esc(username)}" referrerpolicy="no-referrer" />` : ""}
        <div>
          <h1>@${esc(username)} • NextSem Portfolio Home</h1>
          <div class="sub">Unified Coding Dashboard across all NextSem Courses</div>
        </div>
      </div>
      <a class="btn" href="https://nextsem.online/practical/">Open NextSem Academy &#8594;</a>
    </div>
    <div class="grid">
      <div class="card">
        <div>
          <div class="tag">Track 1 • Web</div>
          <div class="title">HTML5 Interactive</div>
          <div class="stat">${htmlDoneCount !== undefined ? `${htmlDoneCount} / 10 Lessons Completed` : "Live Chrome IDE & Pages"}</div>
        </div>
        <div class="actions">
          <a class="btn" href="../html-track/">Live Pages &#8599;</a>
          <a class="btn-sec" href="https://nextsem.online/html/">Continue</a>
        </div>
      </div>
      <div class="card">
        <div>
          <div class="tag">Track 2 • Automation</div>
          <div class="title">LibreOffice VBA</div>
          <div class="stat">${vbaDoneCount !== undefined ? `${vbaDoneCount} / 20 Lessons Completed` : "StarBasic Macros & Loops"}</div>
        </div>
        <div class="actions">
          <a class="btn" href="../libre-vba/">Live Pages &#8599;</a>
          <a class="btn-sec" href="https://nextsem.online/libre/vba/">Continue</a>
        </div>
      </div>
      <div class="card">
        <div>
          <div class="tag">Track 3 • Office</div>
          <div class="title">LibreOffice Writer</div>
          <div class="stat">${writerDoneCount !== undefined ? `${writerDoneCount} / 10 Macros Saved` : "GUI Macro Recorder"}</div>
        </div>
        <div class="actions">
          <a class="btn" href="../libre-writer/">Live Pages &#8599;</a>
          <a class="btn-sec" href="https://nextsem.online/libre/writer/">Continue</a>
        </div>
      </div>
      <div class="card">
        <div>
          <div class="tag">Track 4 • Full-Stack</div>
          <div class="title">50-Day BCA Practicals</div>
          <div class="stat">${practicalDoneCount !== undefined ? `${practicalDoneCount} / 50 Days Verified` : "CSS, JS, React, Node, Git"}</div>
        </div>
        <div class="actions">
          <a class="btn" href="../bca-practical/">Live Pages &#8599;</a>
          <a class="btn-sec" href="https://nextsem.online/practical/">Continue</a>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

  await upsertGitHubFile(
    token,
    username,
    repoName,
    "home/index.html",
    toB64(homeHtml),
    `Update unified /home portfolio (${username})`,
    defaultBranch
  );
}

/**
 * Publishes a student's VBA/StarBasic (.bas) code + live HTML showcase page
 * directly to `<username>.github.io/libre-vba/lesson-<id>/` with zero screenshot needed.
 */
export async function saveVbaCodeToGitHubPages(params: {
  conn: GitHubConnection;
  lessonId: number;
  lessonTitle: string;
  code: string;
  outputPreview: string;
  completedLessons?: number[];
  avatarUrl?: string;
  onProgress?: (stageText: string) => void;
}): Promise<{ pagesUrl: string; lessonPageUrl: string; repoUrl: string; basUrl: string }> {
  const { conn, lessonId, lessonTitle, code, outputPreview, completedLessons = [], avatarUrl, onProgress } = params;
  const { accessToken: token, username } = conn;
  const repoName = `${username}.github.io`;
  onProgress?.("Checking GitHub repository...");

  let defaultBranch = "main";
  const repoRes = await fetch(`https://api.github.com/repos/${username}/${repoName}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (repoRes.status === 404) {
    const createRes = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: repoName,
        description: "My NextSem VBA & LibreOffice Learning Portfolio",
        private: false,
        auto_init: true,
      }),
    });
    if (!createRes.ok) {
      throw new Error(`Could not create repository ${repoName}.`);
    }
    const created = (await createRes.json()) as { default_branch?: string };
    defaultBranch = created.default_branch || "main";
  } else if (repoRes.ok) {
    const existing = (await repoRes.json()) as { default_branch?: string };
    defaultBranch = existing.default_branch || "main";
  } else if (repoRes.status === 401) {
    throw new Error("GITHUB_TOKEN_EXPIRED: GitHub session expired. Please reconnect GitHub.");
  } else {
    throw new Error(`Could not access GitHub repository ${repoName}.`);
  }

  const folder = `libre-vba/lesson-${lessonId}`;
  const basPath = `${folder}/Macro.bas`;
  const htmlPath = `${folder}/index.html`;

  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(lessonTitle)} — @${esc(username)}</title>
<style>
  body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#0b0f17; color:#f8fafc; padding:32px 16px; }
  .wrap { max-width:780px; margin:0 auto; background:#111827; border:1px solid #1e293b; border-radius:20px; padding:28px; }
  .badge { display:inline-block; font-size:12px; font-weight:800; color:#34d399; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.4); padding:4px 12px; border-radius:999px; }
  h1 { margin:12px 0 6px; font-size:26px; }
  pre { background:#060c18; border:1px solid #1e293b; border-radius:12px; padding:18px; overflow-x:auto; color:#a7f3d0; font-size:14px; line-height:1.5; }
  .out { margin-top:16px; background:#f1f5f9; color:#0f172a; border-radius:12px; padding:16px; font-weight:700; }
  .nav { display:flex; flex-wrap:wrap; gap:10px; margin-top:20px; padding-top:16px; border-top:1px solid #1e293b; }
  .nav-btn { display:inline-block; background:#1e293b; color:#e2e8f0; text-decoration:none; padding:9px 15px; border-radius:10px; font-size:13px; font-weight:800; border:1px solid #334155; }
  .nav-btn-pri { display:inline-block; background:#10b981; color:#052e16; text-decoration:none; padding:9px 15px; border-radius:10px; font-size:13px; font-weight:800; }
</style>
</head>
<body>
  <div class="wrap">
    <span class="badge">NextSem VBA • Lesson ${lessonId} • @${esc(username)}</span>
    <h1>${esc(lessonTitle)}</h1>
    <pre><code>${esc(code)}</code></pre>
    <div class="out">MsgBox Output: ${esc(outputPreview)}</div>
    <div class="nav">
      <a class="nav-btn-pri" href="../">&#8592; Portfolio Index</a>
      <a class="nav-btn" href="https://nextsem.online/libre/vba/">&#8592; Back to NextSem Lesson</a>
    </div>
  </div>
</body>
</html>`;

  const toB64 = (txt: string) => btoa(unescape(encodeURIComponent(txt)));

  onProgress?.("Pushing Macro.bas to GitHub...");
  await upsertGitHubFile(
    token,
    username,
    repoName,
    basPath,
    toB64(code),
    `Add VBA Lesson ${lessonId} Macro.bas`,
    defaultBranch
  );

  onProgress?.("Pushing lesson page to GitHub...");
  await upsertGitHubFile(
    token,
    username,
    repoName,
    htmlPath,
    toB64(html),
    `Publish VBA Lesson ${lessonId} GitHub Page`,
    defaultBranch
  );

  // Build & upsert Professional Master Portfolio Index at libre-vba/index.html
  const allDone = Array.from(new Set([...completedLessons, lessonId])).sort((a, b) => a - b);
  const avatar = avatarUrl || conn.avatarUrl || "";
  const CATALOG = [
    { id: 1, title: "What Does a Macro Do? (1 Click = 4 Steps)", kind: "Concept" },
    { id: 2, title: "Record Without Writing Code", kind: "GUI Recorder" },
    { id: 3, title: "Run Saved Macro in 1 Click", kind: "Replay" },
    { id: 4, title: "Bind Keyboard Shortcut (Ctrl+Shift+H)", kind: "Shortcut" },
    { id: 5, title: "Peek Inside Macro & MsgBox", kind: "Code + Push" },
    { id: 6, title: "Variables (Dim) & InputBox", kind: "Code + Push" },
    { id: 7, title: "Smart Decisions (If ... Else)", kind: "Code + Push" },
    { id: 8, title: "Repeat Automatically (For ... Next)", kind: "Code + Push" },
    { id: 9, title: "Write to Document (ThisComponent)", kind: "Code + Push" },
    { id: 10, title: "Capstone: Auto Certificate Macro", kind: "Code + Push" },
    { id: 11, title: "Math & Arithmetic (+, -, *, /, Mod)", kind: "Code + Push" },
    { id: 12, title: "String Functions (UCase, LCase, Len)", kind: "Code + Push" },
    { id: 13, title: "Do While ... Loop", kind: "Code + Push" },
    { id: 14, title: "Reusable Functions (Function ... End Function)", kind: "Code + Push" },
    { id: 15, title: "Select Case Multi-Branching", kind: "Code + Push" },
    { id: 16, title: "Date & Time Stamps (Date, Time, Now)", kind: "Code + Push" },
    { id: 17, title: "Arrays & Lists (Dim items(3))", kind: "Code + Push" },
    { id: 18, title: "Error-Safe Macros (On Error Resume Next)", kind: "Code + Push" },
    { id: 19, title: "Auto Invoice & Table Summary", kind: "Code + Push" },
    { id: 20, title: "Grand Capstone: Smart Report Generator", kind: "Final Project" },
  ];

  const rowsHtml = CATALOG.map((item) => {
    const isDone = allDone.includes(item.id) || item.id <= Math.max(...allDone, 0);
    const hasPush = item.id >= 5 && (item.id === lessonId || allDone.includes(item.id));
    return `
      <tr>
        <td style="font-weight:800;color:#34d399;">L${item.id}</td>
        <td><strong>${esc(item.title)}</strong><div style="font-size:12px;color:#94a3b8;">${esc(item.kind)}</div></td>
        <td>${isDone ? '<span class="pill-ok">✓ Completed</span>' : '<span class="pill-wait">Pending</span>'}</td>
        <td>${
          hasPush
            ? `<a class="btn" href="./lesson-${item.id}/">Live Page ↗</a> <a class="btn-sec" href="https://github.com/${esc(username)}/${esc(repoName)}/blob/${esc(defaultBranch)}/libre-vba/lesson-${item.id}/Macro.bas" target="_blank">Macro.bas</a>`
            : '<span style="color:#64748b;font-size:12px;">Concept / GUI</span>'
        }</td>
      </tr>`;
  }).join("");

  const indexHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>@${esc(username)} — NextSem VBA Portfolio Index</title>
<style>
  body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#060c18; color:#f8fafc; padding:32px 16px; }
  .wrap { max-width:920px; margin:0 auto; background:#0c1328; border:1px solid #1e293b; border-radius:24px; padding:28px; box-shadow:0 24px 60px rgba(0,0,0,0.45); }
  .hero { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:20px; border-bottom:1px solid #1e293b; padding-bottom:22px; margin-bottom:22px; }
  .user { display:flex; align-items:center; gap:16px; }
  .ring { padding:3px; border-radius:999px; background:linear-gradient(135deg,#fbbf24,#ec4899,#22d3ee); }
  .avatar { width:72px; height:72px; border-radius:999px; object-fit:cover; display:block; background:#0f172a; border:3px solid #0c1328; }
  .fallback { width:72px; height:72px; border-radius:999px; background:#0f172a; border:3px solid #0c1328; display:flex; align-items:center; justify-content:center; font-size:26px; font-weight:900; color:#34d399; }
  .stat { background:rgba(16,185,129,0.14); border:1px solid rgba(16,185,129,0.4); color:#34d399; padding:8px 16px; border-radius:999px; font-weight:800; font-size:13px; }
  table { width:100%; border-collapse:collapse; font-size:14px; }
  th { text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:0.06em; color:#94a3b8; padding:10px 12px; border-bottom:1px solid #1e293b; }
  td { padding:12px; border-bottom:1px solid #1e293b; vertical-align:middle; }
  .pill-ok { background:rgba(16,185,129,0.18); color:#34d399; border:1px solid rgba(16,185,129,0.4); padding:3px 10px; border-radius:999px; font-size:12px; font-weight:800; white-space:nowrap; }
  .pill-wait { background:#1e293b; color:#94a3b8; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  .btn { display:inline-block; background:#10b981; color:#052e16; text-decoration:none; padding:5px 11px; border-radius:8px; font-size:12px; font-weight:800; }
  .btn-sec { display:inline-block; background:#1e293b; color:#e2e8f0; text-decoration:none; padding:5px 11px; border-radius:8px; font-size:12px; font-weight:700; margin-left:6px; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="hero">
      <div class="user">
        <div class="ring">
          ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="@${esc(username)}" />` : `<div class="fallback">${esc(username.slice(0, 1).toUpperCase())}</div>`}
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:#34d399;text-transform:uppercase;letter-spacing:0.08em;">NextSem VBA &amp; Macro Portfolio</div>
          <h1 style="margin:4px 0 2px;font-size:24px;">@${esc(username)}</h1>
          <div style="font-size:13px;color:#94a3b8;">Verified LibreOffice Basic / VBA Progress Index</div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
        <div class="stat">V${allDone.length} &bull; ${allDone.length} / ${CATALOG.length} Lessons Completed</div>
        <a class="btn" href="../home/">&#127968; Unified Home</a>
        <a class="btn" href="https://nextsem.online/libre/vba/">&#8592; Back to NextSem VBA</a>
      </div>
    </div>
    <table>
      <thead><tr><th>Lesson</th><th>Topic</th><th>Status</th><th>Published Work</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  </div>
</body>
</html>`;

  onProgress?.("Updating Portfolio Index...");
  await upsertGitHubFile(
    token,
    username,
    repoName,
    "libre-vba/index.html",
    toB64(indexHtml),
    `Update VBA Portfolio Index (through Lesson ${lessonId})`,
    defaultBranch
  );

  onProgress?.("Updating Unified /home Portfolio...");
  await upsertUnifiedStudentHome({
    token,
    username,
    repoName,
    defaultBranch,
    avatarUrl: avatar,
    vbaDoneCount: allDone.length,
  });

  onProgress?.("Triggering GitHub Pages build...");
  await fetch(`https://api.github.com/repos/${username}/${repoName}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ source: { branch: defaultBranch, path: "/" } }),
  }).catch(() => {});

  const lessonPageUrl = `https://${username}.github.io/${folder}/`;

  // Wait for GitHub Pages CDN build to finish so clicking "View Live Page" NEVER gives 404
  for (let attempt = 0; attempt < 14; attempt++) {
    onProgress?.(`Building on GitHub Pages CDN (${attempt + 1}/14)...`);
    try {
      const checkRes = await fetch(`${lessonPageUrl}?_t=${Date.now()}`, {
        method: "GET",
        cache: "no-store",
      });
      if (checkRes.ok) {
        onProgress?.("Live on GitHub Pages!");
        break;
      }
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 2500));
  }

  return {
    pagesUrl: `https://${username}.github.io/libre-vba/`,
    lessonPageUrl,
    repoUrl: `https://github.com/${username}/${repoName}/tree/${defaultBranch}/libre-vba`,
    basUrl: `https://github.com/${username}/${repoName}/blob/${defaultBranch}/${basPath}`,
  };
}


/**
 * Publishes a student's HTML5 code + live showcase page
 * directly to `<username>.github.io/html-track/lesson-<id>/` with live CDN polling.
 */
export async function saveHtmlCodeToGitHubPages(params: {
  conn: GitHubConnection;
  lessonId: number;
  lessonTitle: string;
  code: string;
  completedLessons?: number[];
  avatarUrl?: string;
  onProgress?: (stageText: string) => void;
}): Promise<{ pagesUrl: string; lessonPageUrl: string; repoUrl: string; sourceUrl: string }> {
  const { conn, lessonId, lessonTitle, code, completedLessons = [], avatarUrl, onProgress } = params;
  const { accessToken: token, username } = conn;
  const repoName = `${username}.github.io`;
  onProgress?.("Checking GitHub repository...");

  let defaultBranch = "main";
  const repoRes = await fetch(`https://api.github.com/repos/${username}/${repoName}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (repoRes.status === 404) {
    const createRes = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: repoName,
        description: "My NextSem HTML5 & Web Development Portfolio",
        private: false,
        auto_init: true,
      }),
    });
    if (!createRes.ok) {
      throw new Error(`Could not create repository ${repoName}.`);
    }
    const created = (await createRes.json()) as { default_branch?: string };
    defaultBranch = created.default_branch || "main";
  } else if (repoRes.ok) {
    const existing = (await repoRes.json()) as { default_branch?: string };
    defaultBranch = existing.default_branch || "main";
  } else if (repoRes.status === 401) {
    throw new Error("GITHUB_TOKEN_EXPIRED: GitHub session expired. Please reconnect GitHub.");
  } else {
    throw new Error(`Could not access GitHub repository ${repoName}.`);
  }

  const folder = `html-track/lesson-${lessonId}`;
  const rawPath = `${folder}/source.html`;
  const htmlPath = `${folder}/index.html`;
  const toB64 = (s: string) => btoa(unescape(encodeURIComponent(s)));
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  onProgress?.(`Pushing Lesson ${lessonId} HTML to GitHub...`);
  await upsertGitHubFile(
    token,
    username,
    repoName,
    rawPath,
    toB64(code),
    `Add HTML5 Lesson ${lessonId} source.html`,
    defaultBranch
  );

  const navBanner = `<div style="position:sticky;top:0;z-index:9999;background:#071318;border-bottom:1px solid #1e293b;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-family:system-ui,sans-serif;font-size:13px;"><div style="display:flex;gap:14px;align-items:center;"><a href="../" style="color:#34d399;text-decoration:none;font-weight:700;">← Portfolio Index</a><a href="https://nextsem.online/html/" style="color:#94a3b8;text-decoration:none;font-weight:600;">← Back to NextSem HTML</a></div><span style="color:#94a3b8;">HTML5 Lesson ${lessonId}: ${esc(lessonTitle)} • @${esc(username)}</span></div>`;

  let publishHtml = code;
  if (/<body[^>]*>/i.test(code)) {
    publishHtml = code.replace(/<body([^>]*)>/i, `<body$1>${navBanner}`);
  } else {
    publishHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>HTML5 Lesson ${lessonId}: ${esc(lessonTitle)}</title>
</head>
<body style="margin:0;font-family:system-ui,-apple-system,sans-serif;background:#ffffff;color:#0f172a;">
  ${navBanner}
  <main style="max-width:820px;margin:28px auto;padding:0 18px;">
    ${code}
  </main>
</body>
</html>`;
  }

  onProgress?.(`Publishing Lesson ${lessonId} live page...`);
  await upsertGitHubFile(
    token,
    username,
    repoName,
    htmlPath,
    toB64(publishHtml),
    `Publish HTML5 Lesson ${lessonId} GitHub Page`,
    defaultBranch
  );

  // Build & upsert Master Portfolio Index at html-track/index.html
  const allDone = Array.from(new Set([...completedLessons, lessonId])).sort((a, b) => a - b);
  const avatar = avatarUrl || conn.avatarUrl || "";
  const HTML_CATALOG = [
    { id: 1, title: "What Does HTML Do?", kind: "Interactive Concept" },
    { id: 2, title: "First Heading & Paragraph (<h1>, <p>)", kind: "Code + Push" },
    { id: 3, title: "Headings (<h1>-<h6>) & Line Breaks", kind: "Code + Push" },
    { id: 4, title: "Clickable Links (<a href>)", kind: "Code + Push" },
    { id: 5, title: "Images (<img> & alt)", kind: "Code + Push" },
    { id: 6, title: "Lists (<ul>, <ol>, <li>)", kind: "Code + Push" },
    { id: 7, title: "Data Tables (<table>, <tr>, <td>)", kind: "Code + Push" },
    { id: 8, title: "Interactive Forms (<form>, <input>)", kind: "Code + Push" },
    { id: 9, title: "Semantic Layout (<header>, <main>, <footer>)", kind: "Code + Push" },
    { id: 10, title: "Capstone: Personal Portfolio Card", kind: "Final Project" },
  ];

  const rowsHtml = HTML_CATALOG.map((item) => {
    const isDone = allDone.includes(item.id) || item.id <= Math.max(...allDone, 0);
    const hasPush = item.id >= 2 && (item.id === lessonId || allDone.includes(item.id));
    return `
      <tr>
        <td style="font-weight:800;color:#34d399;">L${item.id}</td>
        <td><strong>${esc(item.title)}</strong><div style="font-size:12px;color:#94a3b8;">${esc(item.kind)}</div></td>
        <td>${isDone ? '<span class="pill-ok">✓ Completed</span>' : '<span class="pill-wait">Pending</span>'}</td>
        <td>${
          hasPush
            ? `<a class="btn" href="./lesson-${item.id}/">Live Page ↗</a> <a class="btn-sec" href="https://github.com/${esc(username)}/${esc(repoName)}/blob/${esc(defaultBranch)}/html-track/lesson-${item.id}/source.html" target="_blank">source.html</a>`
            : '<span style="color:#64748b;font-size:12px;">Interactive Concept</span>'
        }</td>
      </tr>`;
  }).join("");

  const indexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>NextSem HTML5 Portfolio — @${esc(username)}</title>
  <style>
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:#071015; color:#f8fafc; padding:32px 16px; }
    .wrap { max-width:860px; margin:0 auto; background:#0f191e; border:1px solid #1e293b; border-radius:20px; padding:28px; box-shadow:0 24px 70px rgba(0,0,0,0.45); }
    .head { display:flex; align-items:center; gap:16px; flex-wrap:wrap; border-bottom:1px solid #1e293b; padding-bottom:20px; margin-bottom:22px; }
    .avatar { width:56px; height:56px; border-radius:999px; border:2px solid #10b981; object-fit:cover; background:#1e293b; }
    h1 { margin:0; font-size:24px; }
    .sub { color:#94a3b8; font-size:14px; margin-top:4px; }
    table { width:100%; border-collapse:collapse; }
    th, td { text-align:left; padding:12px 10px; border-bottom:1px solid #1e293b; font-size:14px; }
    th { color:#94a3b8; font-size:12px; text-transform:uppercase; letter-spacing:0.06em; }
    .pill-ok { display:inline-block; background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.35); padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
    .pill-wait { display:inline-block; background:rgba(148,163,184,0.1); color:#94a3b8; padding:3px 10px; border-radius:999px; font-size:12px; }
    .btn { display:inline-block; background:#10b981; color:#052e16; font-weight:800; font-size:12px; padding:6px 12px; border-radius:999px; text-decoration:none; }
    .btn-sec { display:inline-block; border:1px solid #334155; color:#cbd5e1; font-weight:600; font-size:12px; padding:5px 10px; border-radius:999px; text-decoration:none; margin-left:6px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
      <a href="https://nextsem.online/html/" style="color:#34d399;text-decoration:none;font-size:13px;font-weight:700;">← Back to NextSem HTML5</a>
      <span style="font-size:12px;color:#64748b;">NextSem Academy Portfolio</span>
    </div>
    <div class="head">
      ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(username)}" referrerpolicy="no-referrer" />` : ""}
      <div>
        <h1>HTML5 Web Development Portfolio</h1>
        <div class="sub">@${esc(username)} • ${allDone.length}/10 Lessons Completed</div>
      </div>
    </div>
    <table>
      <thead><tr><th>Lesson</th><th>Topic</th><th>Status</th><th>Links</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  </div>
</body>
</html>`;

  onProgress?.("Updating Portfolio Index...");
  await upsertGitHubFile(
    token,
    username,
    repoName,
    "html-track/index.html",
    toB64(indexHtml),
    `Update HTML5 Portfolio Index (Lesson ${lessonId})`,
    defaultBranch
  );

  onProgress?.("Updating Unified /home Portfolio...");
  await upsertUnifiedStudentHome({
    token,
    username,
    repoName,
    defaultBranch,
    avatarUrl: avatar,
    htmlDoneCount: allDone.length,
  });

  onProgress?.("Triggering GitHub Pages build...");
  await fetch(`https://api.github.com/repos/${username}/${repoName}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ source: { branch: defaultBranch, path: "/" } }),
  }).catch(() => {});

  const lessonPageUrl = `https://${username}.github.io/${folder}/`;

  // Poll GitHub Pages CDN until live (200 OK) to prevent post-push 404
  for (let attempt = 0; attempt < 14; attempt++) {
    onProgress?.(`Building on GitHub Pages CDN (${attempt + 1}/14)...`);
    try {
      const checkRes = await fetch(`${lessonPageUrl}?_t=${Date.now()}`, {
        method: "GET",
        cache: "no-store",
      });
      if (checkRes.ok) {
        onProgress?.("Live on GitHub Pages!");
        break;
      }
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 2500));
  }

  return {
    pagesUrl: `https://${username}.github.io/html-track/`,
    lessonPageUrl,
    repoUrl: `https://github.com/${username}/${repoName}/tree/${defaultBranch}/html-track`,
    sourceUrl: `https://github.com/${username}/${repoName}/blob/${defaultBranch}/${rawPath}`,
  };
}


/**
 * Uploads a compressed student post image to `<username>.github.io/posts/<fileName>`
 * and returns its public GitHub raw / Pages URL.
 */
export async function uploadPostImageToGitHub(params: {
  conn: GitHubConnection;
  base64NoPrefix: string;
  fileName: string;
}): Promise<string> {
  const { conn, base64NoPrefix, fileName } = params;
  const repoName = `${conn.username}.github.io`;
  let defaultBranch = "main";

  const repoRes = await fetch(`https://api.github.com/repos/${conn.username}/${repoName}`, {
    headers: {
      Authorization: `Bearer ${conn.accessToken}`,
      Accept: "application/vnd.github+json",
    },
  });
  if (repoRes.ok) {
    const info = (await repoRes.json()) as { default_branch?: string };
    defaultBranch = info.default_branch || "main";
  } else if (repoRes.status === 404) {
    const createRes = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${conn.accessToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: repoName,
        description: "My NextSem Portfolio & Posts",
        private: false,
        auto_init: true,
      }),
    });
    if (createRes.ok) {
      const created = (await createRes.json()) as { default_branch?: string };
      defaultBranch = created.default_branch || "main";
    }
  }

  const path = `posts/${fileName}`;
  await upsertGitHubFile(
    conn.accessToken,
    conn.username,
    repoName,
    path,
    base64NoPrefix,
    `Upload community post ${fileName}`,
    defaultBranch
  );

  return `https://raw.githubusercontent.com/${conn.username}/${repoName}/${defaultBranch}/${path}`;
}
