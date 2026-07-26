import fs from 'node:fs';

const pages = ['menu', 'tentang-kami', 'lokasi', 'kontak', 'menu-1', 'menu-2', 'menu-3'];

pages.forEach(page => {
  console.log('\n===== ' + page + ' =====');
  const path = 'src/data/extracted/' + page + '.html';
  if (!fs.existsSync(path)) { console.log('  (no extracted file)'); return; }
  const html = fs.readFileSync(path, 'utf8');
  const bodyMatch = html.match(/<div class="extracted-page">([\s\S]*?)<\/div>\s*$/);
  if (!bodyMatch) { console.log('  (no body)'); return; }
  const content = bodyMatch[1];

  const texts = [];
  const re = /<p[^>]*class="framer-text"[^>]*>([\s\S]*?)<\/p>/g;
  let t;
  while ((t = re.exec(content)) !== null) {
    const clean = t[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (clean.length > 3 && !texts.includes(clean)) texts.push(clean);
  }
  texts.forEach((s, i) => console.log('  ' + (i+1) + '. ' + s));

  const imgRe = /<img[^>]*src="([^"]+)"/g;
  let img;
  const seen = new Set();
  console.log('  IMAGES:');
  while ((img = imgRe.exec(content)) !== null) {
    const src = img[1].replace('/assets/images/', '');
    if (!seen.has(src)) { seen.add(src); console.log('    ' + src); }
  }
});
