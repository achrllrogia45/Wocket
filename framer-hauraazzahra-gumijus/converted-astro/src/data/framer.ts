import fs from 'node:fs';
import path from 'node:path';

const extractedDir = path.resolve(process.cwd(), 'src', 'data', 'extracted');

/**
 * Reads a pre-extracted page file (captured via Puppeteer from live Framer site)
 * and returns { css, markup }.
 */
export function getFramerPage(fileName: string): { css: string; markup: string } {
  const filePath = path.join(extractedDir, fileName);
  const content = fs.readFileSync(filePath, 'utf8');

  // Extract CSS from <style> block
  const cssMatch = content.match(/<style>([\s\S]*?)<\/style>/);
  const css = cssMatch?.[1]?.trim() ?? '';

  // Extract HTML from <div class="extracted-page">
  const htmlMatch = content.match(/<div class="extracted-page">([\s\S]*)<\/div>\s*$/);
  const rawHtml = htmlMatch?.[1]?.trim() ?? '';

  // Remove Framer hydration markers
  const cleanHtml = rawHtml.replace(/<!--\$-->/g, '').replace(/<!--\/\$-->/g, '').trim();

  return { css, markup: cleanHtml };
}
