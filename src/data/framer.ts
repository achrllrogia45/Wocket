import fs from 'node:fs';
import path from 'node:path';

const exportRoot = 'E:/@CatredServer/repos/FramerExport/framer-hauraazzahra-gumijus';

function sanitizeMarkup(input: string) {
  return input
    .replace(/<a[^>]*__framer-badge[\s\S]*?<\/a>/g, '')
    .replace(/<div id="__framer-badge-container">[\s\S]*?<\/div>/g, '')
    .replace(/Create a free website with Framer[^.]*\./g, '')
    .replace(/href="\.\/"/g, 'href="/"')
    .replace(/href="\.\/tentang-kami"/g, 'href="/tentang-kami"')
    .replace(/href="\.\/menu"/g, 'href="/menu"')
    .replace(/href="\.\/menu-1"/g, 'href="/menu"')
    .replace(/href="\.\/lokasi"/g, 'href="/lokasi"')
    .replace(/href="\.\/kontak"/g, 'href="/kontak"')
    .replace(/https:\/\/framerusercontent\.com\/images\/([^?"')]+\.(?:png|jpg|jpeg|webp|svg))(?:\?[^"')]+)?/g, (full, fileName) => {
      const localImages = ['VK8rGTjnFENb8HNwj7Gc6Ir4RHg.png','vuE90TqY6ubYdytuFIgQyykaCk.png','1B32rMaeqM6ktgkYjYTRh0bZE.png','xyHp2x2OkkDhDAbBvtBh5q1UMI.png','Zggae8wngb4Df3ekg7qKULnkDic.png','1HYhX7yEQ53UvLwUp4XBH6Y7jk8.png','oAFnTv3olgVw5FObYDZcQeFO7zc.png','wy3Tc5G5OeIfTXF25Cav9C8gWw.png','5gTEgYt78K3smoAKsbtkGrIAMw.png','9BX2Ut8ihMLE6OniqXxdE1GCY.png'];
      return localImages.includes(fileName) ? `/assets/images/${fileName}` : full;
    })
    .replace(/\/\/assets\//g, '/assets/')
    .replace(/src: url\(assets\/fonts\//g, 'src: url(/assets/fonts/')
    .replace(/src: url\(https:\/\/fonts\.gstatic\.com\/[^)]+\)/g, (m) => {
      if (m.includes('Nunito')) return 'src: url(/assets/fonts/XRXV3I6Li01BKofINeaB.woff2) format("woff2")';
      if (m.includes('Baloo')) return 'src: url(/assets/fonts/wXKrE3kTposypRyd51jcAA.woff2) format("woff2")';
      return m;
    });
}

export function getFramerPage(relativePath: string) {
  const sourcePath = path.join(exportRoot, relativePath);
  const source = fs.readFileSync(sourcePath, 'utf8');

  const cssMatch = source.match(/<style[^>]*data-framer-css-ssr-minified[^>]*>([\s\S]*?)<\/style>/i);
  const css = cssMatch?.[1] ?? '';

  const mainMatch = source.match(/<div id="main"[\s\S]*?(?=<script>!function\(\)\{|<!-- Start of bodyEnd -->)/i);
  const m = mainMatch?.[0] ?? '';

  const innerContent = m.replace(/<div id="main"[^>]*>/, '').replace(/<\/div>\s*$/, '');

  return {
    css: sanitizeMarkup(css),
    markup: sanitizeMarkup(innerContent),
  };
}
