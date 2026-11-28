import { chromium } from '../apps/gameplay/node_modules/@playwright/test/index.mjs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const base = new URL('../apps/gameplay/public/', import.meta.url);
const svg = await readFile(new URL('icon.svg', base), 'utf8');
const browser = await chromium.launch();
try {
  for (const size of [192, 512]) {
    const page = await browser.newPage({ viewport: { width:size, height:size }, deviceScaleFactor:1 });
    await page.setContent(`<style>html,body{margin:0;width:100%;height:100%}svg{width:100%;height:100%;display:block}</style>${svg}`);
    await page.screenshot({ path:fileURLToPath(new URL(`icon-${size}.png`,base)), omitBackground:true });
    await page.close();
  }
} finally { await browser.close(); }
