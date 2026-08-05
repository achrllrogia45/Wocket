/**
 * Live DOM extraction script.
 *
 * Uses Puppeteer to load each page of the live Framer site,
 * wait for JS hydration to complete, then extract the final rendered
 * HTML (with navbar/footer stripped) and computed CSS.
 *
 * Output: converted-astro/src/data/extracted/<page>.html
 *   Each file contains: <style>...</style><div>...rendered body...</div>
 */

import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'src', 'data', 'extracted');
const BASE_URL = 'https://hauraazzahra.framer.website';

const PAGES = [
  { route: '/',          file: 'index.html' },
  { route: '/menu',      file: 'menu.html' },
  { route: '/tentang-kami', file: 'tentang-kami.html' },
  { route: '/lokasi',    file: 'lokasi.html' },
  { route: '/kontak',    file: 'kontak.html' },
];

// Known local asset files (for URL rewriting)
const LOCAL_IMAGES = [
  'VK8rGTjnFENb8HNwj7Gc6Ir4RHg.png',
  'vuE90TqY6ubYdytuFIgQyykaCk.png',
  '1B32rMaeqM6ktgkYjYTRh0bZE.png',
  'xyHp2x2OkkDhDAbBvtBh5q1UMI.png',
  'Zggae8wngb4Df3ekg7qKULnkDic.png',
  '1HYhX7yEQ53UvLwUp4XBH6Y7jk8.png',
  'oAFnTv3olgVw5FObYDZcQeFO7zc.png',
  'wy3Tc5G5OeIfTXF25Cav9C8gWw.png',
  '5gTEgYt78K3smoAKsbtkGrIAMw.png',
  '9BX2Ut8ihMLE6OniqXxdE1GCY.png',
];

function rewriteUrls(html) {
  return html
    .replace(/https:\/\/framerusercontent\.com\/images\/([^?"')]+\.(?:png|jpg|jpeg|webp|svg))(?:\?[^"')]+)?/g, (full, fileName) => {
      return LOCAL_IMAGES.includes(fileName) ? `/assets/images/${fileName}` : full;
    })
    .replace(/href="\.\/"/g, 'href="/"')
    .replace(/href="\.\/(tentang-kami|menu|menu-1|lokasi|kontak)"/g, 'href="/$1"')
    .replace(/src:\s*url\(assets\/fonts\//g, 'src: url(/assets/fonts/');
}

async function extractPage(browser, pageInfo) {
  const { route, file } = pageInfo;
  const url = `${BASE_URL}${route}`;
  console.log(`\n=== Extracting ${url} ===`);

  const page = await browser.newPage();
  page.setViewport({ width: 1440, height: 900 });

  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 3000));

    const extracted = await page.evaluate(() => {
      const main = document.querySelector('#main');
      if (!main) return { error: 'no #main found' };

      const clone = main.cloneNode(true);

      // Strip Framer navbar and footer sections
      const navbarEls = clone.querySelectorAll('[data-framer-name="Navbar"], [data-framer-name="navbar"], .framer-1ue5dvq');
      navbarEls.forEach(el => el.remove());
      const footerEls = clone.querySelectorAll('[data-framer-name="footer"], .framer-p94xea');
      footerEls.forEach(el => el.remove());
      const overlay = clone.querySelector('#overlay');
      if (overlay) overlay.remove();

      // Clean up data-framer attributes but keep structural classes
      const allEls = clone.querySelectorAll('*');
      allEls.forEach(el => {
        const attrs = el.getAttributeNames();
        attrs.forEach(attr => {
          if (attr.startsWith('data-framer-') && attr !== 'data-framer-root') {
            el.removeAttribute(attr);
          }
        });
        const style = el.getAttribute('style');
        if (style === '' || style === null) el.removeAttribute('style');
      });

      const innerHtml = clone.innerHTML;

      // Collect CSS from <style> tags
      const styles = document.querySelectorAll('style');
      let css = '';
      styles.forEach(s => {
        const text = s.textContent || '';
        if (s.hasAttribute('data-framer-font-css')) return;
        if (s.hasAttribute('data-framer-html-style') || s.hasAttribute('data-framer-css-ssr-minified')) {
          css += text + '\n';
        }
      });

      return { innerHtml, css };
    });

    let finalHtml = rewriteUrls(extracted.innerHtml);
    let finalCss = rewriteUrls(extracted.css);

    const output = `<style>\n${finalCss}</style>\n<div class="extracted-page">\n${finalHtml}\n</div>`;

    const outPath = path.join(OUT_DIR, file);
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(outPath, output, 'utf-8');

    console.log(`  Written to ${path.relative(process.cwd(), outPath)} (${(output.length / 1024).toFixed(1)}KB)`);
  } catch (err) {
    console.error(`  ERROR: ${err.message}`);
  } finally {
    await page.close();
  }
}

async function main() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const pageInfo of PAGES) {
    await extractPage(browser, pageInfo);
  }

  await browser.close();
  console.log('\nDone');
}

main().catch(err => { console.error('Fatal:', err); process.exit(1); });
