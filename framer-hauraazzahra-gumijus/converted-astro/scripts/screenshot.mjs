import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'screenshots');
const BASE_URL = 'https://hauraazzahra.framer.website';

const PAGES = [
  { route: '/',          name: '00-index' },
  { route: '/menu',      name: '01-menu' },
  { route: '/tentang-kami', name: '02-tentang-kami' },
  { route: '/lokasi',    name: '03-lokasi' },
  { route: '/kontak',    name: '04-kontak' },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

for (const { route, name } of PAGES) {
  const page = await browser.newPage();
  page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 3000));
  await page.screenshot({ path: path.join(OUT_DIR, `${name}.png`), fullPage: true });
  console.log(`  ${name}.png`);
  await page.close();
}

await browser.close();
