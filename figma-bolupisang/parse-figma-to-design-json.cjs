/**
 * parse-figma-to-design-json.js
 * 
 * Parses the raw Figma API response into clean, structured JSON files
 * that any agent can read to understand the design layout, colors, text,
 * images, and component hierarchy — without needing screenshots.
 *
 * Output:
 *   design/
 *     _index.json         — Master index of all pages + global design tokens
 *     _assets.json        — Image hash → local file path mapping
 *     home.json           — HOME page structure
 *     katalog.json        — KATALOG page structure
 *     profile.json        — PROFILE page structure
 *     kontak.json         — KONTAK page structure (main)
 *     kontak-2.json       — KONTAK 2 (Kabupaten Bandung variant)
 *     kontak-3.json       — KONTAK 3 (Cimahi variant)
 *     item-1.json         — ITEM 1 detail page
 *     item-2.json         — ITEM 2 detail page
 *     item-3.json         — ITEM 3 detail page
 *     item-4.json         — ITEM 4 detail page
 *     item-5.json         — ITEM 5 detail page
 *     item-6.json         — ITEM 6 detail page
 */

const fs = require('fs');
const path = require('path');

// ---------- Config ----------
const RAW_FILE = 'figma_response.json';
const IMG_FILE = 'figma_images.json';
const OUT_DIR  = path.join(__dirname, 'design');

// Known imageRef → local asset path mappings (built from our download sessions)
const KNOWN_ASSETS = {
  'e27957482b01db01ec938d6229655649cb9312f3': '/assets/utensils-sketch.png',
  'aeeaab432ffe4612d8eabaf6d6cfc322092f1da6': '/assets/bread-sketch.png',
  '1e24570c59b42c791519e5079659cea57d9b20e3': '/assets/banana-sketch.png',
  'ea371c4f2aa60f204ba5dc22887a346fb4d10362': '/assets/pak-faisal.png',
  '01b5293221724f9dc1f4abb9614f93e135a4a0e2': '/assets/sejarah-photo-1.png',
  'd20be0b746ad2acf9b44c3c374758f70dc14f4bd': '/assets/3.jpg',
  '5b79d52b0d01190800e37462ddcf67ad67d19f61': '/assets/4.jpg',
  'bc92a59d379eb01433872044e344ea9fa881bcae': '/assets/5.jpg',
  'b408ed98b78eef08e7c7a6da34a052dd3d2ee049': '/assets/gallery-1.png',
  '7c0924e5bc210ffc94cfa59ba263d207873ab58e': '/assets/gallery-2.png',
  '010b77d71733b2b00df2c2a084877b63f5a09a6e': '/assets/gallery-3.png',
  'c969601bc1b62a3d87d2f9bb89a5969071866407': '/assets/gallery-4.png',
  'f87f74f8c16ba141f7ba22835e73b8f4f070ef20': '/assets/map-sketch.png',
  'd4ca3cf64ca5e4b75068dafe9e1cd34a6d87f0a6': '/assets/map-arcamanik.png',
  'f1575349d229438f9f2bd7e2c95500afedd5b0a0': '/assets/map-kosambi.png',
  'cbd892eb3c322c0d93e857a932c1d77735a5a223': '/assets/map-suci.png',
  '96f580235bfe59f5fe5fdd0f7e645ea87109d62c': '/assets/map-setiabudi.png',
  'aeeaab432ffe4612d8eabaf6d6cfc322092f1da6': '/assets/map-cibaduyut.png',
  '93b5c770aab101aca7c3ce5cbb44e7acbcdca06c': '/assets/map-cikadut.png',
  '55cc882e927d8868d40f0d26e4490db540f9c077': '/assets/map-margacinta.png',
  '430ec42314f0f418839908da023668a4e8a11145': '/assets/map-pasir-impun.png',
  '22d289f7578c7f5fa82b02edf45eaa7b42f7e2a5': '/assets/map-ujung-berung.png',
  // Below are from the Kontak pages for Kopo and Cigugur
};

// ---------- Helpers ----------

function rgbaToHex(color) {
  if (!color) return null;
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
  if (color.a !== undefined && color.a < 1) {
    return { hex, opacity: Math.round(color.a * 100) / 100 };
  }
  return hex;
}

function parseFill(fill) {
  if (!fill) return null;
  const result = { type: fill.type };
  
  if (fill.type === 'SOLID') {
    result.color = rgbaToHex(fill.color);
    if (fill.opacity !== undefined && fill.opacity < 1) {
      result.opacity = fill.opacity;
    }
  } else if (fill.type === 'IMAGE') {
    result.imageRef = fill.imageRef;
    result.scaleMode = fill.scaleMode;
    if (KNOWN_ASSETS[fill.imageRef]) {
      result.localPath = KNOWN_ASSETS[fill.imageRef];
    }
  } else if (fill.type === 'GRADIENT_LINEAR') {
    result.stops = fill.gradientStops?.map(s => ({
      color: rgbaToHex(s.color),
      position: Math.round(s.position * 1000) / 1000,
    }));
  }
  
  return result;
}

function parseTextStyle(node) {
  const style = node.style || {};
  const result = {};
  
  if (style.fontFamily) result.fontFamily = style.fontFamily;
  if (style.fontPostScriptName) result.fontWeight = style.fontPostScriptName;
  if (style.fontSize) result.fontSize = style.fontSize;
  if (style.fontWeight) result.fontWeight = style.fontWeight;
  if (style.letterSpacing) result.letterSpacing = style.letterSpacing;
  if (style.lineHeightPx) result.lineHeight = Math.round(style.lineHeightPx * 10) / 10;
  if (style.textAlignHorizontal) result.textAlign = style.textAlignHorizontal;
  if (style.textCase) result.textCase = style.textCase;
  if (style.italic) result.italic = true;
  
  // Text color from fills
  if (node.fills && node.fills.length > 0) {
    const solidFill = node.fills.find(f => f.type === 'SOLID');
    if (solidFill) {
      result.color = rgbaToHex(solidFill.color);
    }
  }
  
  return result;
}

function parseLayout(node) {
  const layout = {};
  
  if (node.layoutMode) layout.direction = node.layoutMode === 'HORIZONTAL' ? 'row' : 'column';
  if (node.primaryAxisAlignItems) layout.mainAxisAlign = node.primaryAxisAlignItems;
  if (node.counterAxisAlignItems) layout.crossAxisAlign = node.counterAxisAlignItems;
  if (node.itemSpacing) layout.gap = node.itemSpacing;
  if (node.paddingLeft || node.paddingRight || node.paddingTop || node.paddingBottom) {
    layout.padding = {
      top: node.paddingTop || 0,
      right: node.paddingRight || 0,
      bottom: node.paddingBottom || 0,
      left: node.paddingLeft || 0,
    };
  }
  if (node.layoutWrap === 'WRAP') layout.wrap = true;
  
  return Object.keys(layout).length > 0 ? layout : null;
}

function parseBounds(node) {
  const bb = node.absoluteBoundingBox;
  if (!bb) return null;
  return {
    x: Math.round(bb.x),
    y: Math.round(bb.y),
    width: Math.round(bb.width),
    height: Math.round(bb.height),
  };
}

function parseCorners(node) {
  if (node.cornerRadius) return node.cornerRadius;
  if (node.rectangleCornerRadii) {
    const [tl, tr, br, bl] = node.rectangleCornerRadii;
    if (tl === tr && tr === br && br === bl) return tl;
    return { topLeft: tl, topRight: tr, bottomRight: br, bottomLeft: bl };
  }
  return null;
}

function parseEffects(node) {
  if (!node.effects || node.effects.length === 0) return null;
  return node.effects.map(e => {
    const eff = { type: e.type };
    if (e.color) eff.color = rgbaToHex(e.color);
    if (e.offset) eff.offset = e.offset;
    if (e.radius) eff.radius = e.radius;
    if (e.spread) eff.spread = e.spread;
    return eff;
  });
}

function parseStrokes(node) {
  if (!node.strokes || node.strokes.length === 0) return null;
  return {
    color: node.strokes[0].color ? rgbaToHex(node.strokes[0].color) : null,
    weight: node.strokeWeight || 1,
    align: node.strokeAlign || 'INSIDE',
  };
}

/**
 * Recursively parse a Figma node into a clean design node.
 * depth controls how deep we go for naming clarity.
 */
function parseNode(node, depth = 0) {
  if (!node) return null;
  
  const result = {
    id: node.id,
    name: node.name,
    type: node.type,
  };
  
  // Bounds
  const bounds = parseBounds(node);
  if (bounds) result.bounds = bounds;
  
  // Layout (flex properties)
  const layout = parseLayout(node);
  if (layout) result.layout = layout;
  
  // Fills / backgrounds
  if (node.fills && node.fills.length > 0) {
    const fills = node.fills
      .filter(f => f.visible !== false)
      .map(parseFill)
      .filter(Boolean);
    if (fills.length > 0) result.fills = fills;
  }
  
  // Strokes / borders
  const strokes = parseStrokes(node);
  if (strokes) result.border = strokes;
  
  // Corner radius
  const corners = parseCorners(node);
  if (corners) result.borderRadius = corners;
  
  // Effects (shadows, blur)
  const effects = parseEffects(node);
  if (effects) result.effects = effects;
  
  // Clip content
  if (node.clipsContent) result.overflow = 'hidden';
  
  // Opacity
  if (node.opacity !== undefined && node.opacity < 1) {
    result.opacity = Math.round(node.opacity * 100) / 100;
  }
  
  // TEXT node specifics
  if (node.type === 'TEXT') {
    result.text = node.characters;
    result.textStyle = parseTextStyle(node);
    // No children for text nodes
    return result;
  }
  
  // VECTOR node — just mark it
  if (node.type === 'VECTOR' || node.type === 'BOOLEAN_OPERATION' || node.type === 'LINE' || node.type === 'ELLIPSE' || node.type === 'STAR' || node.type === 'REGULAR_POLYGON') {
    result.type = 'VECTOR';
    // Vectors don't have meaningful children for layout purposes
    return result;
  }
  
  // Children
  if (node.children && node.children.length > 0) {
    result.children = node.children.map(c => parseNode(c, depth + 1)).filter(Boolean);
  }
  
  return result;
}

/**
 * Extract all unique colors used across a page tree.
 */
function extractColors(node, colors = new Set()) {
  if (node.fills) {
    node.fills.forEach(f => {
      if (f.type === 'SOLID' && f.color) {
        const hex = typeof f.color === 'string' ? f.color : (f.color.r !== undefined ? rgbaToHex(f.color) : null);
        if (hex && typeof hex === 'string') colors.add(hex);
      }
    });
  }
  if (node.strokes) {
    node.strokes.forEach(s => {
      if (s.color) {
        const hex = rgbaToHex(s.color);
        if (typeof hex === 'string') colors.add(hex);
      }
    });
  }
  if (node.children) {
    node.children.forEach(c => extractColors(c, colors));
  }
  return colors;
}

/**
 * Extract all text nodes from a tree for quick reference.
 */
function extractTexts(parsed, results = []) {
  if (parsed.type === 'TEXT' && parsed.text) {
    results.push({
      id: parsed.id,
      name: parsed.name,
      text: parsed.text,
      style: parsed.textStyle,
      bounds: parsed.bounds,
    });
  }
  if (parsed.children) {
    parsed.children.forEach(c => extractTexts(c, results));
  }
  return results;
}

/**
 * Extract all image references from a tree.
 */
function extractImages(parsed, results = []) {
  if (parsed.fills) {
    parsed.fills.forEach(f => {
      if (f.type === 'IMAGE' && f.imageRef) {
        results.push({
          nodeId: parsed.id,
          nodeName: parsed.name,
          imageRef: f.imageRef,
          localPath: f.localPath || null,
          bounds: parsed.bounds,
        });
      }
    });
  }
  if (parsed.children) {
    parsed.children.forEach(c => extractImages(c, results));
  }
  return results;
}

// ---------- Main ----------

const rawData = JSON.parse(fs.readFileSync(RAW_FILE, 'utf8'));
const imgData = JSON.parse(fs.readFileSync(IMG_FILE, 'utf8'));

// Ensure output directory
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const pageFrame = rawData.document.children[0]; // "Page 1"
const pages = pageFrame.children;

// Name → file mapping
const PAGE_FILE_MAP = {
  'HOME':      'home.json',
  'KATALOG':   'katalog.json',
  'PROFILE':   'profile.json',
  'KONTAK':    'kontak.json',
  'KONTAK 2':  'kontak-2.json',
  'KONTAK 3':  'kontak-3.json',
  'ITEM 1':    'item-1.json',
  'ITEM 2':    'item-2.json',
  'ITEM 3':    'item-3.json',
  'ITEM 4':    'item-4.json',
  'ITEM 5':    'item-5.json',
  'ITEM 6':    'item-6.json',
};

const indexPages = [];

pages.forEach(page => {
  const fileName = PAGE_FILE_MAP[page.name];
  if (!fileName) {
    console.log(`Skipping unmapped page: "${page.name}"`);
    return;
  }
  
  console.log(`Parsing page: ${page.name} → ${fileName}`);
  
  // Parse the full tree
  const parsed = parseNode(page);
  
  // Extract summaries
  const texts = extractTexts(parsed);
  const images = extractImages(parsed);
  const rawColors = extractColors(page);
  
  const pageJson = {
    _meta: {
      pageName: page.name,
      fileName: fileName,
      description: `Parsed design tree for the ${page.name} page. Contains the full component hierarchy, layout properties, text content, colors, and image references.`,
      generatedAt: new Date().toISOString(),
    },
    summary: {
      textCount: texts.length,
      imageCount: images.length,
      colorPalette: Array.from(rawColors).sort(),
    },
    texts: texts,
    images: images,
    tree: parsed,
  };
  
  const outPath = path.join(OUT_DIR, fileName);
  fs.writeFileSync(outPath, JSON.stringify(pageJson, null, 2));
  console.log(`  → Wrote ${outPath} (${texts.length} texts, ${images.length} images)`);
  
  indexPages.push({
    name: page.name,
    file: fileName,
    textCount: texts.length,
    imageCount: images.length,
    bounds: parseBounds(page),
  });
});

// ---- Build asset mapping file ----
const assetMap = {};
for (const [hash, localPath] of Object.entries(KNOWN_ASSETS)) {
  assetMap[hash] = {
    localPath: localPath,
    figmaUrl: imgData.meta.images[hash] || null,
  };
}

// Also include all image hashes from figma that we haven't mapped yet
for (const [hash, url] of Object.entries(imgData.meta.images)) {
  if (!assetMap[hash]) {
    assetMap[hash] = {
      localPath: null, // Not yet downloaded
      figmaUrl: url,
    };
  }
}

fs.writeFileSync(
  path.join(OUT_DIR, '_assets.json'),
  JSON.stringify({
    _meta: {
      description: 'Maps Figma image hashes to local asset paths and Figma CDN URLs. Entries with localPath=null have not been downloaded yet.',
      generatedAt: new Date().toISOString(),
      totalMapped: Object.values(assetMap).filter(v => v.localPath).length,
      totalUnmapped: Object.values(assetMap).filter(v => !v.localPath).length,
    },
    assets: assetMap,
  }, null, 2)
);
console.log(`\nWrote _assets.json (${Object.keys(assetMap).length} entries)`);

// ---- Build master index ----
const designTokens = {
  colors: {
    primary: '#755b00',
    brown: '#a03f26',
    accent: '#f4c430',
    background: '#faf8f0',
    'background-warm': '#fffade',
    'text-primary': '#1a1400',
    'text-secondary': '#4e4634',
    'border-light': '#e8e0c8',
    'border-lighter': '#f0e8d0',
    'badge-brown': '#695200',
  },
  fonts: {
    display: 'Playfair Display, serif',
    body: 'Inter, sans-serif',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
};

fs.writeFileSync(
  path.join(OUT_DIR, '_index.json'),
  JSON.stringify({
    _meta: {
      description: 'Master index of all parsed Figma design pages plus shared design tokens. Use this as the entry point for understanding the full design system.',
      figmaFileKey: 'UIYuln7cFhAJBi0SpDD9GP',
      figmaFileUrl: 'https://www.figma.com/design/UIYuln7cFhAJBi0SpDD9GP/Untitled?node-id=0-1',
      generatedAt: new Date().toISOString(),
    },
    designTokens: designTokens,
    pages: indexPages,
    files: {
      '_index.json': 'This file. Master index and design tokens.',
      '_assets.json': 'Image hash → local path mapping.',
      ...Object.fromEntries(indexPages.map(p => [p.file, `${p.name} page design tree.`])),
    },
  }, null, 2)
);
console.log(`Wrote _index.json (${indexPages.length} pages indexed)`);
console.log('\nDone! All design JSON files written to ./design/');
