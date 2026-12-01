const fs = require('fs');
const path = require('path');

const publicDir = 'c:/Users/Manoj/nextsemorg/NextSem/android/app/src/main/assets/public';

function cleanDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      cleanDir(full);
      try { fs.rmdirSync(full); } catch(e){}
    } else {
      fs.unlinkSync(full);
    }
  }
}

cleanDir(publicDir);
fs.writeFileSync(path.join(publicDir, 'index.html'), '<!DOCTYPE html><html><head><title>Nextsem</title></head><body></body></html>');
console.log('Cleaned public assets successfully!');
