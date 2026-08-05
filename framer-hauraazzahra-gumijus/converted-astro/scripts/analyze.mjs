import fs from 'node:fs';

const html = fs.readFileSync('src/data/extracted/index.html', 'utf8');
const m = html.match(/<div class="extracted-page">([\s\S]*)<\/div>\s*$/);
if (!m) { console.log('No extracted content'); process.exit(1); }

const content = m[1];

const texts = [];
const textRe = /<p[^>]*class="framer-text"[^>]*>([\s\S]*?)<\/p>/g;
let t;
while ((t = textRe.exec(content)) !== null) {
  const clean = t[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (clean.length > 3 && !texts.includes(clean)) texts.push(clean);
}
console.log('=== TEXT CONTENT ===');
texts.forEach((s, i) => console.log(`  ${i+1}. ${s}`));

const imgRe = /<img[^>]*alt="([^"]*)"[^>]*src="([^"]+)"/g;
let img;
console.log('\n=== IMAGES ===');
while ((img = imgRe.exec(content)) !== null) {
  console.log(`  alt="${img[1]}" src="${img[2]}"`);
}

const styleRe = /style="([^"]+)"/g;
let st;
const styles = {};
while ((st = styleRe.exec(content)) !== null) {
  st[1].split(';').forEach(s => {
    const [k, v] = s.split(':').map(x => x.trim());
    if (k && v && k !== 'transform' && k !== 'position') {
      styles[k] = styles[k] || [];
      if (!styles[k].includes(v)) styles[k].push(v);
    }
  });
}
console.log('\n=== KEY STYLES ===');
Object.entries(styles).forEach(([k, vs]) => {
  if (vs.length <= 3) console.log(`  ${k}: ${vs.join(', ')}`);
});
