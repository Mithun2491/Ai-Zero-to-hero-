/* Capture 1920x1080 presentation-mode screenshots for recording review.
 *
 * Run from the repository root:  node scripts/capture_screenshots.mjs
 * Starts its own `vite preview` (production build), captures, then stops it.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'recording-previews');
const PORT = 4188;
const BASE = `http://127.0.0.1:${PORT}/`;

const SHOTS = [
  { file: '01-section-01-pending.png', topic: 'Original curriculum content pending' },
  { file: '02-section-02-llm.png', topic: 'What is an LLM?' },
  { file: '03-section-03-ecosystem.png', topic: 'Claude Desktop and its ecosystem' },
  { file: '04-section-04-workflow.png', topic: 'Part B — Real software development workflow' },
  { file: '05-section-05-uiux.png', topic: 'Part B — AI-assisted UI/UX' },
  { file: '06-section-06-agents.png', topic: 'Part A — What is an AI agent' },
  { file: '07-demo-tokenisation.png', topic: 'What tokens, context windows' },
  { file: '08-demo-prompt-builder.png', topic: 'Where AI models succeed' },
  { file: '09-open-weight-deployment.png', topic: 'Open-weight vs closed models' },
];

if (!existsSync(path.join(ROOT, 'dist', 'index.html'))) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });

const preview = spawn(
  process.execPath,
  [
    path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'),
    'preview',
    '--host',
    '127.0.0.1',
    '--port',
    String(PORT),
    '--strictPort',
  ],
  { cwd: ROOT, stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function expectPresent(pg) {
  await pg.waitForFunction(() => document.querySelector('.app')?.classList.contains('presentation'), null, {
    timeout: 5000,
  });
}
let ready = false;
for (let i = 0; i < 30 && !ready; i++) {
  await sleep(500);
  try {
    const res = await fetch(BASE);
    ready = res.ok;
  } catch {
    /* not up yet */
  }
}
if (!ready) {
  preview.kill();
  console.error('vite preview did not start.');
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

try {
  for (const shot of SHOTS) {
    await page.goto(BASE);
    await page.waitForSelector('.topic-item');
    await page.locator('.topic-item', { hasText: shot.topic }).first().click();
    await page.waitForTimeout(400);
    // enter presentation mode through the real UI control
    await page.locator('.topbar .tb-btn', { hasText: 'Present' }).click();
    await expectPresent(page);
    await page.waitForTimeout(300);
    const file = path.join(OUT, shot.file);
    await page.screenshot({ path: file, fullPage: false });
    console.log('captured', shot.file);
    await page.locator('.topbar .tb-btn', { hasText: 'Present' }).click();
  }
  console.log(`\n${SHOTS.length} screenshots written to docs/recording-previews/`);
} finally {
  await browser.close();
  preview.kill();
}
