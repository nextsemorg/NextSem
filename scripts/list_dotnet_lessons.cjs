const fs = require('fs');
const content = fs.readFileSync('C:/Users/Manoj/nextsemorg/nextsem.online/src/data/dotnetPracticalData.ts', 'utf8');
const regex = /day:\s*(\d+),\s*sprint:\s*(\d+),\s*title:\s*['"]([^'"]+)['"],\s*slug:\s*['"]([^'"]+)['"]/g;
let match;
const lessons = [];
while ((match = regex.exec(content)) !== null) {
  lessons.push({ day: match[1], sprint: match[2], title: match[3], slug: match[4] });
}
console.log('Total lessons:', lessons.length);
lessons.forEach(l => console.log(`Day ${l.day}: ${l.title} (${l.slug})`));
