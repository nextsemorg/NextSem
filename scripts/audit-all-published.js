const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');

// 1. Check generated HTML files in 'out' folder (SSG export)
function getHtmlFiles(dir, baseRoute = '') {
  let routes = [];
  if (!fs.existsSync(dir)) return routes;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      routes = routes.concat(getHtmlFiles(path.join(dir, entry.name), baseRoute + '/' + entry.name));
    } else if (entry.name.endsWith('.html') && !entry.name.startsWith('_') && entry.name !== '404.html') {
      const pageName = entry.name.replace('.html', '');
      if (pageName === 'index') {
        routes.push(baseRoute === '' ? '/' : baseRoute);
      } else {
        routes.push(baseRoute + '/' + pageName);
      }
    }
  }
  return routes;
}

const allPublishedRoutes = getHtmlFiles(outDir);
console.log('Total published HTML routes in out directory:', allPublishedRoutes.length);

// Categorize routes
const categories = {
  'Full-Stack Practical Lab (Web Developer)': [],
  'CLI & Windows Terminal (100 Lessons)': [],
  'HTML5 Course (100+ Lessons)': [],
  'CSS3 Mastery Lessons': [],
  'JavaScript (ES6+)': [],
  'React 19 & Next.js': [],
  'Node.js Backend': [],
  'C++ Programming': [],
  'C# / .NET SDK': [],
  'Interactive Visual Animations': [],
  'Admin & Tools': [],
  'Core Pages & Other': []
};

allPublishedRoutes.forEach(r => {
  if (r.startsWith('/webdeveloper') || r.startsWith('/bca/practical') || r === '/bca') {
    categories['Full-Stack Practical Lab (Web Developer)'].push(r);
  } else if (r.startsWith('/cli') || r === '/winfast11' || r === '/terminal-fast-track') {
    categories['CLI & Windows Terminal (100 Lessons)'].push(r);
  } else if (r.startsWith('/html') || r === '/htmldemo') {
    categories['HTML5 Course (100+ Lessons)'].push(r);
  } else if (r.startsWith('/css')) {
    categories['CSS3 Mastery Lessons'].push(r);
  } else if (r.startsWith('/javascript') || r.startsWith('/js')) {
    categories['JavaScript (ES6+)'].push(r);
  } else if (r.startsWith('/react')) {
    categories['React 19 & Next.js'].push(r);
  } else if (r.startsWith('/node') || r.startsWith('/nodejs')) {
    categories['Node.js Backend'].push(r);
  } else if (r.startsWith('/cpp') || r === '/c') {
    categories['C++ Programming'].push(r);
  } else if (r.startsWith('/dotnet') || r.includes('dotnet')) {
    categories['C# / .NET SDK'].push(r);
  } else if (r.includes('animation') || r === '/playground') {
    categories['Interactive Visual Animations'].push(r);
  } else if (r.startsWith('/admin')) {
    categories['Admin & Tools'].push(r);
  } else {
    categories['Core Pages & Other'].push(r);
  }
});

console.log('Category Counts:');
for (const [cat, items] of Object.entries(categories)) {
  console.log(`- ${cat}: ${items.length} links`);
}

