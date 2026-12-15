const fs = require('fs');
const p = 'src/pages/ArticleEditor.tsx';
let s = fs.readFileSync(p, 'utf8');
const start = s.indexOf('/* ---------------- one body-part card');
const end = s.indexOf('/* ---------------- CMS-style full-page article editor');
if (start === -1 || end === -1 || end <= start) { console.error('markers not found', start, end); process.exit(1); }
s = s.slice(0, start) + s.slice(end);
fs.writeFileSync(p, s);
console.log('PartCard excised, length', s.length);
