const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');

function getHtmlFiles(dir, baseRoute = '') {
  let routes = [];
  if (!fs.existsSync(dir)) return routes;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      routes = routes.concat(getHtmlFiles(path.join(dir, entry.name), baseRoute + '/' + entry.name));
    } else if (entry.name.endsWith('.html') && !entry.name.startsWith('_') && entry.name !== '404.html') {
      const pageName = entry.name.replace('.html', '');
      routes.push(pageName === 'index' ? (baseRoute === '' ? '/' : baseRoute) : baseRoute + '/' + pageName);
    }
  }
  return routes;
}

const allRoutes = getHtmlFiles(outDir);

// Deduplicate
const uniqueRoutes = Array.from(new Set(allRoutes)).sort();

function routeToTitle(route) {
  if (route === '/') return 'Home (NextSem Academy Official)';
  const lastPart = route.split('/').filter(Boolean).pop() || '';
  return lastPart
    .replace(/-/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
    .replace('Bca', 'BCA')
    .replace('Html', 'HTML')
    .replace('Css', 'CSS')
    .replace('Cli', 'CLI')
    .replace('Cpp', 'C++')
    .replace('Js', 'JS')
    .replace('Mcq', 'MCQ')
    .replace('Dotnet', '.NET');
}

function categorize(route) {
  if (route.startsWith('/webdeveloper') || route.startsWith('/bca/practical') || route === '/bca') {
    return { id: 'webdeveloper', name: 'Full-Stack Practical Roadmap & Labs', icon: '⚡', order: 1 };
  }
  if (route.startsWith('/html') || route === '/htmldemo') {
    return { id: 'html', name: 'HTML5 Interactive Curriculum (100+ Lessons)', icon: '🌐', order: 2 };
  }
  if (route.startsWith('/css')) {
    return { id: 'css', name: 'CSS3 Bento Grids & Layouts (150+ Lessons)', icon: '🎨', order: 3 };
  }
  if (route.startsWith('/javascript') || route.startsWith('/js')) {
    return { id: 'javascript', name: 'JavaScript ES6+ Engine & DOM', icon: '💛', order: 4 };
  }
  if (route.startsWith('/react')) {
    return { id: 'react', name: 'React 19 & Next.js Framework', icon: '⚛️', order: 5 };
  }
  if (route.startsWith('/node') || route.startsWith('/nodejs')) {
    return { id: 'node', name: 'Node.js & Backend APIs', icon: '🟢', order: 6 };
  }
  if (route.startsWith('/cli') || route === '/winfast11' || route === '/terminal-fast-track') {
    return { id: 'cli', name: 'CLI & Windows 11 Terminal (100 Lessons)', icon: '💻', order: 7 };
  }
  if (route.startsWith('/cpp') || route === '/c') {
    return { id: 'cpp', name: 'C++ Systems Programming', icon: '⚙️', order: 8 };
  }
  if (route.startsWith('/dotnet') || route.includes('dotnet')) {
    return { id: 'dotnet', name: 'C# / .NET SDK & Enterprise Apps', icon: '🔷', order: 9 };
  }
  if (route.includes('animation') || route === '/playground' || route === '/visual-logic') {
    return { id: 'visual', name: 'Interactive Visual Demos & Canvas Simulators', icon: '✨', order: 10 };
  }
  if (route.startsWith('/admin')) {
    return { id: 'admin', name: 'Admin Knowledge Base & Tools', icon: '🛠️', order: 11 };
  }
  if (route.includes('class') || route.includes('cbse') || route.includes('ncert') || route.includes('bcs') || route.includes('bilingual')) {
    return { id: 'academics', name: 'Academic Courses & Exam Solutions (CBSE/NCERT/BCA)', icon: '📚', order: 12 };
  }
  return { id: 'core', name: 'Core Platform & Legal Pages', icon: '🏛️', order: 13 };
}

const topicsCatalog = uniqueRoutes.map((route, idx) => {
  const cat = categorize(route);
  return {
    id: 'topic_' + idx,
    url: route,
    title: routeToTitle(route),
    category: cat.id,
    categoryName: cat.name,
    categoryIcon: cat.icon,
    categoryOrder: cat.order
  };
});

topicsCatalog.sort((a,b) => {
  if (a.categoryOrder !== b.categoryOrder) return a.categoryOrder - b.categoryOrder;
  return a.title.localeCompare(b.title);
});

const outPath = path.join(rootDir, 'src', 'data', 'allTopicsDirectory.json');
fs.writeFileSync(outPath, JSON.stringify(topicsCatalog, null, 2), 'utf8');

console.log('Successfully generated allTopicsDirectory.json with', topicsCatalog.length, 'topics!');
const counts = {};
topicsCatalog.forEach(t => counts[t.categoryName] = (counts[t.categoryName] || 0) + 1);
console.log(counts);

