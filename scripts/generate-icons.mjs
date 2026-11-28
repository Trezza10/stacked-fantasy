import { chromium } from "../apps/gameplay/node_modules/@playwright/test/index.mjs";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const base = new URL("../apps/gameplay/public/", import.meta.url);
const brand = new URL("../design/brand/", import.meta.url);
// Deterministic app-size exports of the approved generated master; no artwork is redrawn.
const master = await readFile(new URL("stacked-icon-master.png", brand));
const browser = await chromium.launch();
try {
  for (const size of [16, 32, 180, 192, 512]) {
    const page = await browser.newPage({
      viewport: { width: size, height: size },
      deviceScaleFactor: 1,
    });
    await page.setContent(
      `<style>html,body{margin:0;width:100%;height:100%}img{width:100%;height:100%;display:block}</style><img src="data:image/png;base64,${master.toString("base64")}" alt="">`,
    );
    await page.locator("img").evaluate((image) => image.decode());
    await page.screenshot({
      path: fileURLToPath(new URL(`icon-${size}.png`, base)),
    });
    await page.close();
  }
  for (const theme of ["day", "night"]) {
    const source = await readFile(
      new URL(`stacked-wordmark-${theme}-master.png`, brand),
    );
    const width = 528;
    const height = Math.round(
      (width * source.readUInt32BE(20)) / source.readUInt32BE(16),
    );
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await page.setContent(
      `<style>html,body{margin:0;width:100%;height:100%}img{display:block;width:100%;height:100%}</style><img src="data:image/png;base64,${source.toString("base64")}" alt="">`,
    );
    await page.locator("img").evaluate((image) => image.decode());
    await page.screenshot({
      path: fileURLToPath(
        new URL(`assets/brand/stacked-wordmark-${theme}.png`, base),
      ),
    });
    await page.close();
  }
} finally {
  await browser.close();
}
// ICO container with the same PNG artwork for browsers that request /favicon.ico.
const png = await readFile(new URL("icon-32.png", base));
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(new URL("favicon.ico", base), Buffer.concat([header, png]));
