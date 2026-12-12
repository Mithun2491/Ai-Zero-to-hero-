import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch();
try {
  for (const viewport of [{ width: 1920, height: 1080 }, { width: 1366, height: 768 }]) {
    const context = await browser.newContext({ viewport });
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:5174/');
    const items = page.locator('.topic-item');
    const count = await items.count();
    const dir = `docs/recording-previews/${viewport.width}x${viewport.height}`;
    await mkdir(dir, { recursive: true });
    for (let i = 0; i < count; i++) {
      await items.nth(i).click();
      const title = await page.locator('.topic-header h1').innerText();
      await page.screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}.png` });
      const metrics = await page.locator('.content').evaluate(el => ({ width: el.scrollWidth - el.clientWidth, vertical: el.scrollHeight - el.clientHeight }));
      const broken = await page.locator('img').evaluateAll(imgs => imgs.filter(img => !img.complete || !img.naturalWidth).map(img => img.src));
      const links = await page.locator('.dl-link').evaluateAll(els => els.map(el => el.getAttribute('href')));
      const badLinks = [];
      for (const href of links) if (href && !(await page.request.get(new URL(href, page.url()).href)).ok()) badLinks.push(href);
      console.log(JSON.stringify({ viewport: `${viewport.width}x${viewport.height}`, index: i + 1, title, ...metrics, broken, badLinks, prompts: await page.locator('.copy-btn').count() }));
    }
    await context.close();
  }
} finally { await browser.close(); }
