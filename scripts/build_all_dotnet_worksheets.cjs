const fs = require('fs');
const path = require('path');
const { generateLessonWorksheet, generateWorksheetIndex } = require('./generate_dotnet_worksheets.cjs');

// In node, we can run TypeScript via jiti or esbuild or ts-node or just extract using ts-blank-space
// Since Next.js is installed in nextsem.online, we can use tsx or compile with tsc or extract directly
async function main() {
  // Let's use jiti or transpile with esbuild
  let DOTNET_LESSONS;
  try {
    const jiti = require('jiti')(__filename);
    const mod = jiti('../src/data/dotnetPracticalData.ts');
    DOTNET_LESSONS = mod.DOTNET_LESSONS;
  } catch (err) {
    console.log('Jiti not available, falling back to tsx/node');
  }

  if (!DOTNET_LESSONS) {
    const esbuild = require('esbuild');
    const tsCode = fs.readFileSync('C:/Users/Manoj/nextsemorg/nextsem.online/src/data/dotnetPracticalData.ts', 'utf8');
    const jsCode = esbuild.transformSync(tsCode, { loader: 'ts' }).code;
    const mod = { exports: {} };
    const fn = new Function('module', 'exports', jsCode);
    fn(mod, mod.exports);
    DOTNET_LESSONS = mod.exports.DOTNET_LESSONS;
  }

  console.log(`Loaded ${DOTNET_LESSONS.length} .NET lessons.`);
  const outDir = 'C:/Users/Manoj/nextsemorg/nextsem.online/public/worksheets/dotnet';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const lesson of DOTNET_LESSONS) {
    const html = generateLessonWorksheet(lesson);
    const filePath = path.join(outDir, `${lesson.slug}.html`);
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`Generated worksheet for Day ${lesson.day}: ${lesson.slug}.html`);
  }

  const indexHtml = generateWorksheetIndex(DOTNET_LESSONS);
  fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml, 'utf8');
  console.log('Generated worksheets index.html successfully!');
}

main().catch(console.error);
