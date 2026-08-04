import fs from 'node:fs';

const pages = ['menu', 'tentang-kami', 'lokasi', 'kontak'];

pages.forEach(page => {
  console.log('\n===== ' + page + ' =====');
  const html = fs.readFileSync('src/data/extracted/' + page + '.html', 'utf8');
  const m = html.match(/<div class="extracted-page">([\s\S]*)<\/div>\s*$/);
  if (!m) { console.log('No content'); return; }
  const content = m[1];

  const texts = [];
  const textRe = /<p[^>]*class="framer-text"[^>]*>([\s\S]*?)<\/p>/g;
  let t;
  while ((t = textRe.exec(content)) !== null) {
    const clean = t[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (clean.length > 3 && !texts.includes(clean)) texts.push(clean);
  }
  console.log('--- TEXT ---');
  texts.forEach((s, i) => console.log('  ' + (i + 1) + '. "' + s + '"'));

  const imgRe = /<img[^>]*src="([^"]+)"/g;
  let img;
  console.log('--- IMAGES ---');
  const seen = new Set();
  while ((img = imgRe.exec(content)) !== null) {
    if (!seen.has(img[1])) { seen.add(img[1]); console.log('  ' + img[1]); }
  }

  const linkRe = /<a[^>]*href="([^"]+)"/g;
  let link;
  console.log('--- LINKS ---');
  const seenLinks = new Set();
  while ((link = linkRe.exec(content)) !== null) {
    if (!seenLinks.has(link[1]) && link[1].startsWith('/')) { seenLinks.add(link[1]); console.log('  ' + link[1]); }
  }

  const titleRe = /<span[^>]*style="[^"]*font-size:(\d+)px[^"]*"[^>]*class="framer-text"[^>]*>([\s\S]*?)<\/span>/g;
  let title;
  console.log('--- HEADINGS (size px) ---');
  const seenTitles = new Set();
  while ((title = titleRe.exec(content)) !== null) {
    const clean = title[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (clean.length > 1 && clean.length < 100 && !seenTitles.has(clean)) {
      seenTitles.add(clean);
      console.log('  [' + title[1] + 'px] ' + clean);
    }
  }
});
