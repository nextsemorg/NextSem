const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');

function getMdFiles(dir) {
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat && stat.isDirectory()) {
        results = results.concat(getMdFiles(fullPath));
      } else if (file.toLowerCase().endsWith('.md')) {
        results.push(fullPath);
      }
    });
  } catch(e){}
  return results;
}

const docFiles = getMdFiles(docsDir);
const files = [
  path.join(rootDir, 'myideas-nextsem.md'),
  path.join(rootDir, 'automation-tasks.md'),
  ...docFiles
];

function getCategory(relPath) {
  const norm = relPath.split(path.sep).join('/');
  if (norm === 'myideas-nextsem.md') return { id: 'primary', name: 'Primary Roadmap & Prompts', order: 1, icon: '⭐' };
  if (norm === 'automation-tasks.md') return { id: 'automation', name: 'Automation & Tasks', order: 2, icon: '⚡' };
  if (norm.startsWith('docs/blueprints/')) return { id: 'blueprints', name: 'Blueprints & Architecture', order: 3, icon: '📐' };
  if (norm.startsWith('docs/curriculum/')) return { id: 'curriculum', name: 'Curriculum & Teaching Plans', order: 4, icon: '🎓' };
  if (norm.toLowerCase().startsWith('docs/roadmap/')) return { id: 'roadmap', name: 'Roadmaps & Strategy', order: 5, icon: '🗺️' };
  if (norm.startsWith('docs/html lessons')) return { id: 'html-lessons', name: 'HTML & BCA Practice', order: 6, icon: '💻' };
  if (norm.startsWith('docs/history/chat-logs/')) return { id: 'chat-logs', name: 'Chat Logs & Transcripts', order: 8, icon: '💬' };
  if (norm.startsWith('docs/history/')) return { id: 'history', name: 'Release History & Logs', order: 7, icon: '📜' };
  return { id: 'general-docs', name: 'General Docs & Resources', order: 6, icon: '📁' };
}

const docs = files.map((absPath, index) => {
  const relPath = path.relative(rootDir, absPath).split(path.sep).join('/');
  const filename = path.basename(absPath);
  const stat = fs.statSync(absPath);
  const content = fs.readFileSync(absPath, 'utf8');
  const cat = getCategory(relPath);

  const lines = content.split('\n');
  let title = filename.replace(/\.md$/i, '');
  for (let l of lines) {
    const match = l.trim().match(/^#\s+(.*)/);
    if (match) {
      title = match[1].replace(/[#*`_]/g, '').trim();
      break;
    }
  }

  let summary = '';
  for (let l of lines) {
    const trimmed = l.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('![') || trimmed.startsWith('```')) continue;
    summary = trimmed.substring(0, 160) + (trimmed.length > 160 ? '...' : '');
    break;
  }
  if (!summary) summary = 'Documentation and reference file for ' + filename;

  return {
    id: 'doc_' + index,
    filename,
    title,
    relPath,
    category: cat.id,
    categoryName: cat.name,
    categoryOrder: cat.order,
    categoryIcon: cat.icon,
    sizeKb: (stat.size / 1024).toFixed(1),
    lineCount: lines.length,
    wordCount: content.split(/\s+/).filter(Boolean).length,
    summary,
    content
  };
});

docs.sort((a,b) => {
  if (a.categoryOrder !== b.categoryOrder) return a.categoryOrder - b.categoryOrder;
  return a.title.localeCompare(b.title);
});

const categoriesMap = {};
docs.forEach(d => {
  if (!categoriesMap[d.category]) {
    categoriesMap[d.category] = {
      id: d.category,
      name: d.categoryName,
      icon: d.categoryIcon,
      order: d.categoryOrder,
      docs: []
    };
  }
  categoriesMap[d.category].docs.push(d);
});

const sortedCategories = Object.values(categoriesMap).sort((a,b) => a.order - b.order);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NextSem Master Documentation &amp; Knowledge Base</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #070b14; }
    ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #334155; }
    .doc-active { background: rgba(16, 185, 129, 0.12) !important; border-left: 4px solid #10b981 !important; }
  </style>
</head>
<body class="bg-[#070b14] text-slate-100 font-sans min-h-screen flex flex-col selection:bg-emerald-500/30">

  <!-- Top Header -->
  <header class="h-16 border-b border-white/10 bg-[#0a0f1d] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-black text-lg shadow-lg shadow-emerald-500/20">
        NS
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-white text-base tracking-tight">NextSem Admin Documentation Hub</span>
          <span class="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            131 Markdown Files
          </span>
        </div>
        <p class="text-[11px] text-slate-400">Master collection of all ideas, roadmaps, architecture, and chat logs</p>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <span id="stats-badge" class="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
        131 Files Indexed
      </span>
      <a href="/" class="text-xs font-medium text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg border border-emerald-500/30 transition-colors flex items-center gap-1">
        <span>Back to NextSem</span> &rarr;
      </a>
    </div>
  </header>

  <!-- Layout Container -->
  <div class="flex-1 flex overflow-hidden" style="height: calc(100vh - 64px);">

    <!-- Left Sidebar -->
    <aside class="w-80 lg:w-96 bg-[#0a0f1d] border-r border-white/10 flex flex-col z-30 shrink-0">
      <!-- Search Input -->
      <div class="p-3 border-b border-white/10 bg-[#0d1424]">
        <input
          id="search-input"
          type="text"
          placeholder="Search 131 files, roadmaps, logs..."
          class="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
        />
        <!-- Quick Filter Badges -->
        <div class="flex gap-1 overflow-x-auto pt-2.5 pb-0.5 scrollbar-none text-[11px]">
          <button onclick="filterCategory('all')" class="cat-btn px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 whitespace-nowrap" data-cat="all">All (131)</button>
          ${sortedCategories.map(c => `
            <button onclick="filterCategory('${c.id}')" class="cat-btn px-2 py-0.5 rounded-lg bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10 whitespace-nowrap" data-cat="${c.id}">
              ${c.icon} ${c.name.split(' ')[0]} (${c.docs.length})
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Scrollable File List -->
      <div id="files-list" class="flex-1 overflow-y-auto divide-y divide-white/5"></div>
    </aside>

    <!-- Right Pane: Viewer -->
    <main class="flex-1 flex flex-col bg-[#070b14] overflow-hidden">
      <!-- Doc Header Bar -->
      <div class="px-6 py-4 border-b border-white/10 bg-[#0a0f1d]/50 flex items-center justify-between gap-4 shrink-0">
        <div class="min-w-0">
          <div class="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
            <span id="view-category-icon" class="text-emerald-400">⭐</span>
            <span id="view-category-name" class="font-medium">Primary Roadmap</span>
            <span>&bull;</span>
            <span id="view-filepath" class="font-mono text-slate-300 truncate">myideas-nextsem.md</span>
          </div>
          <h1 id="view-title" class="text-lg font-bold text-white tracking-tight truncate">myideas-nextsem.md</h1>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="copyCurrentContent()" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
            <span id="copy-icon">📋</span>
            <span id="copy-text">Copy Content</span>
          </button>
          <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs font-mono text-slate-400">
            <span id="view-size">0 KB</span>
            <span>|</span>
            <span id="view-lines">0 Lines</span>
            <span>|</span>
            <span id="view-words">0 Words</span>
          </div>
        </div>
      </div>

      <!-- Doc Body -->
      <div class="flex-1 overflow-y-auto p-4 sm:p-8">
        <div class="max-w-4xl mx-auto">
          <div class="bg-[#0b1120] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
            <div class="mb-6 p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs text-slate-400">
              <div>File: <strong id="view-relpath" class="font-mono text-emerald-400">myideas-nextsem.md</strong></div>
              <div>Summary: <span id="view-summary" class="text-slate-300 italic">Full persistent master ideas and prompt history</span></div>
            </div>
            <!-- Raw content formatted -->
            <pre id="view-content" class="font-mono text-[13px] leading-relaxed text-slate-200 whitespace-pre-wrap selection:bg-emerald-500/30 overflow-x-auto"></pre>
          </div>
        </div>
      </div>
    </main>

  </div>

  <script>
    const allDocs = ${JSON.stringify(docs)};
    let activeIndex = 0;
    let currentCategory = 'all';

    function renderList() {
      const q = document.getElementById('search-input').value.toLowerCase().trim();
      const listEl = document.getElementById('files-list');
      listEl.innerHTML = '';

      const filtered = allDocs.filter((d) => {
        const catMatch = currentCategory === 'all' || d.category === currentCategory;
        const qMatch = !q || d.title.toLowerCase().includes(q) || d.filename.toLowerCase().includes(q) || d.relPath.toLowerCase().includes(q);
        return catMatch && qMatch;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">No matching documents found</div>';
        return;
      }

      filtered.forEach((d) => {
        const isSelected = allDocs.indexOf(d) === activeIndex;
        const isPrimary = d.category === 'primary' || d.category === 'automation';
        const item = document.createElement('div');
        item.className = 'p-3.5 cursor-pointer transition-all flex items-start gap-2.5 ' + (isSelected ? 'doc-active bg-emerald-500/10' : 'hover:bg-white/[0.03]');
        item.onclick = () => selectDoc(allDocs.indexOf(d));

        item.innerHTML = \`
          <div class="text-base shrink-0 mt-0.5">\${d.categoryIcon}</div>
          <div class="flex-1 min-w-0">
            <div class="text-xs font-semibold truncate \${isSelected ? 'text-emerald-300' : isPrimary ? 'text-amber-200' : 'text-slate-200'}">\${escapeHtml(d.title)}</div>
            <div class="text-[11px] text-slate-400 line-clamp-1 my-0.5">\${escapeHtml(d.summary)}</div>
            <div class="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
              <span>\${d.sizeKb} KB</span>
              <span>&bull;</span>
              <span>\${d.lineCount} lines</span>
              <span>&bull;</span>
              <span class="truncate opacity-75">\${escapeHtml(d.relPath)}</span>
            </div>
          </div>
        \`;
        listEl.appendChild(item);
      });
    }

    function selectDoc(index) {
      activeIndex = index;
      const d = allDocs[index];
      if (!d) return;

      document.getElementById('view-category-icon').textContent = d.categoryIcon;
      document.getElementById('view-category-name').textContent = d.categoryName;
      document.getElementById('view-filepath').textContent = d.relPath;
      document.getElementById('view-relpath').textContent = d.relPath;
      document.getElementById('view-title').textContent = d.title;
      document.getElementById('view-size').textContent = d.sizeKb + ' KB';
      document.getElementById('view-lines').textContent = d.lineCount + ' Lines';
      document.getElementById('view-words').textContent = d.wordCount + ' Words';
      document.getElementById('view-summary').textContent = d.summary;
      document.getElementById('view-content').textContent = d.content;

      renderList();
    }

    function filterCategory(cat) {
      currentCategory = cat;
      document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.getAttribute('data-cat') === cat) {
          btn.className = 'cat-btn px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 whitespace-nowrap';
        } else {
          btn.className = 'cat-btn px-2 py-0.5 rounded-lg bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10 whitespace-nowrap';
        }
      });
      renderList();
    }

    function copyCurrentContent() {
      const d = allDocs[activeIndex];
      if (!d) return;
      navigator.clipboard.writeText(d.content).then(() => {
        document.getElementById('copy-icon').textContent = '✅';
        document.getElementById('copy-text').textContent = 'Copied!';
        setTimeout(() => {
          document.getElementById('copy-icon').textContent = '📋';
          document.getElementById('copy-text').textContent = 'Copy Content';
        }, 2000);
      });
    }

    function escapeHtml(str) {
      if (!str) return '';
      return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    document.getElementById('search-input').addEventListener('input', renderList);

    // Initial load
    selectDoc(0);
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(rootDir, 'public', 'admin.html'), html, 'utf8');
console.log('Saved standalone public/admin.html successfully! Size:', (fs.statSync(path.join(rootDir, 'public', 'admin.html')).size / 1024 / 1024).toFixed(2), 'MB');

