import { expect, test } from '@playwright/test';
import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('app loads with sidebar and first topic', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.sidebar h1')).toContainText('AI Engineering');
  await expect(page.locator('.topic-header h1')).toBeVisible();
  await expect(page.locator('.topic-item').first()).toBeVisible();
});

test('sidebar reaches every curriculum node including PENDING', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('.topic-item');
  const count = await items.count();
  expect(count).toBeGreaterThanOrEqual(25);

  for (let i = 0; i < count; i++) {
    await items.nth(i).click();
    await expect(page.locator('.topic-header h1')).not.toBeEmpty();
    const pendingVisible = await page.locator('.pending-box').count();
    const contentVisible = await page.locator('.content-inner > article > *').count();
    expect(pendingVisible + contentVisible).toBeGreaterThan(0);
  }
  // Recovered topics remain navigable without showing internal status to the audience.
  await page.locator('.topic-item', { hasText: 'Trending GenAI Concepts You Should Know' }).click();
  await expect(page.locator('.topic-header h1')).toHaveText('Trending GenAI Concepts You Should Know');
  await expect(page.locator('.pending-box')).toHaveCount(0);
});

test('keyboard navigation, notes toggle and search', async ({ page }) => {
  await page.goto('/');
  const first = await page.locator('.topic-header h1').innerText();

  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.topic-header h1')).not.toHaveText(first);

  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.topic-header h1')).toHaveText(first);

  await page.keyboard.press('n');
  await expect(page.locator('.topbar .tb-btn', { hasText: 'Notes' })).toHaveClass(/on/);
  await page.keyboard.press('n');

  await page.keyboard.press('/');
  await expect(page.locator('.search-panel input')).toBeFocused();
  await page.locator('.search-panel input').fill('token');
  await expect(page.locator('.search-item').first()).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('.search-overlay')).toHaveCount(0);
});

test('presentation mode and sidebar toggle', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .tb-btn', { hasText: 'Present' }).click();
  await expect(page.locator('.app')).toHaveClass(/presentation/);
  await expect(page.locator('.topbar .tb-btn', { hasText: 'Present' })).toHaveClass(/on/);
  await page.keyboard.press('f');
  await expect(page.locator('.app')).not.toHaveClass(/presentation/);

  await page.locator('.topbar .tb-btn', { hasText: 'sidebar' }).click();
  await expect(page.locator('.sidebar')).toHaveClass(/collapsed/);
});

test('copy buttons put prompt text on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  // Section 02 → success/fail topic holds the grounded prompts
  await page.locator('.topic-item', { hasText: 'Where AI models succeed' }).click();
  const btn = page.locator('.copy-btn').first();
  await btn.click();
  await expect(btn).toContainText('Copied');
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip.length).toBeGreaterThan(40);
});

test('tabs switch between content, prompts and notes', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Where AI models succeed' }).click();
  await expect(page.locator('.tab.active')).toHaveText('Presentation');

  await page.locator('.tab', { hasText: 'Prompts' }).click();
  await expect(page.locator('.prompt-card').first()).toBeVisible();
  await expect(page.locator('.prompt-card')).toHaveCount(14);

  await page.locator('.tab', { hasText: 'Instructor notes' }).click();
  await expect(page.locator('.notes.in-topic')).toBeVisible();
});

test('interactive tokenisation uses a real tokenizer', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'What tokens, context windows' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  const stats = page.locator('.tok-stats');
  await expect(stats).toBeVisible();
  // engine label must be explicit: real BPE or labelled approximation
  await expect(page.locator('.interactive .hint').first()).toContainText(/real o200k_base|APPROXIMATION MODE/);
  const before = await stats.locator('strong').first().innerText();
  await page.locator('.tok-input').fill('Hello Northstar Technologies! வணக்கம்');
  const after = await stats.locator('strong').first().innerText();
  expect(after).not.toBe(before);
});

test('context window and calculators respond to input', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'What tokens, context windows' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();

  const freeBefore = await page.locator('.calc-result, .tok-stats').count();
  expect(freeBefore).toBeGreaterThan(0);

  const slider = page.locator('#cw-in');
  if (await slider.count()) {
    await slider.fill('150000');
    await expect(page.locator('.ctx-seg.input')).toBeVisible();
  }

  const apiInput = page.locator('#ac-in');
  if (await apiInput.count()) {
    await apiInput.fill('1000000');
    await expect(page.locator('.calc-result')).toContainText('$');
  }
});

test('before/after comparison renders both panes', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Where AI models succeed' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  await expect(page.locator('.ba-before')).toBeVisible();
  await expect(page.locator('.ba-after')).toBeVisible();
});

test('every download link resolves (HTTP 200) or is flagged missing', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('.topic-item');
  const count = await items.count();
  const seen = new Set<string>();

  for (let i = 0; i < count; i++) {
    await items.nth(i).click();
    const links = page.locator('.dl-link');
    const n = await links.count();
    for (let j = 0; j < n; j++) {
      const href = await links.nth(j).getAttribute('href');
      if (!href || seen.has(href)) continue;
      seen.add(href);
      const res = await page.request.get(href);
      expect(res.status(), `${href} should resolve`).toBe(200);
    }
  }
  expect(seen.size).toBeGreaterThanOrEqual(8);
});

test('all generated resources exist on disk (dev + prod parity)', async () => {
  const resources = path.join(ROOT, 'public', 'resources');
  const files = readdirSync(resources);
  const required = [
    'Employee_Handbook.pdf',
    'Employee_Management_Requirements.docx',
    'Meeting_Transcript.txt',
    'Weekly_Status_Report.docx',
    'Project_Task_Tracker.xlsx',
    'Project_Tasks.csv',
    'QA_Test_Cases.xlsx',
    'Fictional_Developer_Resume.pdf',
    'Python_Developer_Job_Description.pdf',
    'Lead_Research_Brief.txt',
    'all-demo-resources.zip',
    'Sample_Management_Presentation.pptx',
  ];
  for (const f of required) {
    expect(files, `${f} must exist`).toContain(f);
  }
  expect(existsSync(path.join(ROOT, 'public', 'prompts', 'prompts.json'))).toBe(true);
  expect(existsSync(path.join(ROOT, 'public', 'demo-projects', 'ems-before.zip'))).toBe(true);
  expect(existsSync(path.join(ROOT, 'public', 'demo-projects', 'ems-after.zip'))).toBe(true);
});

test('model selector and prompt builder respond to input', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Why different tasks require different models' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  const rec = page.locator('.interactive .calc-result').first();
  await expect(rec).toContainText('General-purpose');
  await page.locator('#ms-task').selectOption({ label: 'Extract fields from an invoice image' });
  await expect(rec).toContainText('Multimodal');

  await page.locator('.topic-item', { hasText: 'Where AI models succeed' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  const out = page.locator('.pb-out');
  await expect(out).toContainText('Role:');
  await page.locator('#pb-role').fill('a security auditor');
  await expect(out).toContainText('a security auditor');
});

test('employee directory simulation filters client-side', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Part B — Real software development workflow' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  const count = page.locator('.sim-count');
  await expect(count).toContainText('20 of 20');
  await page.getByLabel('Search employees').fill('asha');
  await expect(count).toContainText('1 of 20');
  await page.getByLabel('Department').selectOption('Engineering');
  await page.getByLabel('Search employees').fill('');
  await expect(count).toContainText('5 of 20');
  await expect(page.locator('.sim-badge')).toContainText('SIMULATION');
});

test('leave dashboard simulation approves requests', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Part B — AI-assisted UI/UX' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  await expect(page.locator('.lb-card').first()).toContainText('Pending');
  const firstApprove = page.locator('.lb-btn.approve').first();
  await firstApprove.click();
  await expect(firstApprove).toBeDisabled();
  await expect(page.locator('.lb-card').first()).toContainText('Pending');
  await page.getByRole('button', { name: 'Reset requests' }).click();
  await expect(page.locator('.lb-btn.approve').first()).toBeEnabled();
  await expect(page.locator('.sim-badge').first()).toContainText('SIMULATION');
});

test('presentation mode hides instructor notes and progress advances', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('.topic-item');
  await page.keyboard.press('n');
  await expect(page.locator('.notes.in-topic, .notes')).toBeVisible();
  const fillBefore = await page.locator('.progress-fill').evaluate((el) => el.style.width);
  await page.locator('.topbar .tb-btn', { hasText: 'Present' }).click();
  await expect(page.locator('.app')).toHaveClass(/presentation/);
  await expect(page.locator('.notes')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  const fillAfter = await page.locator('.progress-fill').evaluate((el) => el.style.width);
  expect(fillAfter).toBe(fillBefore);
  await expect(page.getByText(/Frame 2 \/ /)).toBeVisible();
  const next = page.getByRole('button', { name: 'Next frame' });
  while (await next.isEnabled()) await next.click();
  await page.keyboard.press('ArrowRight');
  expect(await page.locator('.progress-fill').evaluate((el) => el.style.width)).not.toBe(fillBefore);
  await page.keyboard.press('f');
});

test('SVG diagrams render in their topics', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'What is an LLM?' }).click();
  await expect(page.locator('.diagram svg').first()).toBeVisible();
  await expect(page.locator('.diagram').first()).toContainText('LLM');
});

test('Mermaid diagram renders in Part B of Section 04', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Part B — Real software development workflow' }).click();
  await expect(page.locator('.diagram').filter({ hasText: 'AI-assisted feature loop' })).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.diagram svg').first()).toBeVisible();
});

test('production build serves and loads', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('.topic-header h1')).toBeVisible();
  await expect(page.locator('.sidebar')).toBeVisible();
  // production bundle must resolve a download asset too
  const res = await page.request.get('http://127.0.0.1:4173/resources/Meeting_Transcript.txt');
  expect(res.status()).toBe(200);
});

test('open-weight comparison teaches deployment, licensing and memory choices', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'Open-weight vs closed models' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  await expect(page.getByText('Detailed comparison for a professional decision')).toBeVisible();
  await expect(page.getByText('Model deployment decision — copyable professional prompt')).toBeVisible();
  await expect(page.locator('#dp-scenario')).toBeVisible();
  await page.locator('#dp-scenario').selectOption({ label: 'Analyse restricted HR policies' });
  await expect(page.locator('.deployment-result')).toContainText('Evaluate private deployment');
  await page.locator('#mc-params').fill('14');
  await expect(page.locator('.calc-result')).toContainText('28.0 GB');
  await expect(page.locator('.demo-block .copy-btn')).toBeVisible();
  const resource = page.locator('.demo-block .dl-link', { hasText: 'Sample employee handbook' });
  await expect(resource).toBeVisible();
  expect((await page.request.get(await resource.getAttribute('href')!)).status()).toBe(200);
});

test('images expand and Escape closes them; topic navigation resets the tab', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topic-item', { hasText: 'General-purpose, reasoning' }).click();
  await page.getByRole('button', { name: 'Extended Reference' }).click();
  const expand = page.getByRole('button', { name: /Expand image:/ }).first();
  await expand.click();
  await expect(page.locator('dialog[open]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await page.locator('.topic-item', { hasText: 'What is an LLM?' }).click();
  await expect(page.locator('.tab.active')).toHaveText('Presentation');
});

test('instructor notes persist, cancel, export and import without overwriting existing notes', async ({ page }) => {
  await page.goto('/');
  await page.getByTitle('Instructor notes (N)').click();
  const panel = page.getByRole('region', { name: 'Instructor notes' });
  await panel.getByRole('button', { name: 'Edit' }).click();
  await panel.getByLabel('Instructor notes', { exact: true }).fill('Edited narration\nSecond line');
  await panel.getByLabel('Personal notes').fill('Personal preparation');
  await expect(panel.getByRole('status')).toHaveText('Saved');
  await panel.getByRole('button', { name: 'Save', exact: true }).click();
  await page.reload();
  await page.getByTitle('Instructor notes (N)').click();
  await expect(panel).toContainText('Edited narration');
  await expect(panel).toContainText('Personal preparation');
  await panel.getByRole('button', { name: 'Edit' }).click();
  await panel.getByLabel('Personal notes').fill('Cancelled');
  await panel.getByRole('button', { name: 'Cancel' }).click();
  await expect(panel).toContainText('Personal preparation');
  const downloadPromise = page.waitForEvent('download');
  await panel.getByRole('button', { name: 'Export notes' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('masterclass-notes.json');
  await panel.locator('input[type=file]').setInputFiles({name:'notes.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,notes:{'sec-01/s01-opening':{instructor:'overwrite',personal:'overwrite'},'sec-02/s02-llm':{instructor:'imported',personal:'from backup'}}}))});
  await expect(panel.getByRole('status')).toContainText('kept 1 existing');
  await expect(panel).toContainText('Personal preparation');
  await page.locator('.topic-item', { hasText: 'What is an LLM?' }).click();
  await expect(panel).toContainText('imported');
});

test('recording mode persists and hides internal material across modules', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', {name:'Recording Mode'}).click();
  await expect(page.getByRole('button', {name:'Recording Mode'})).toHaveAttribute('aria-pressed','true');
  const topics = page.locator('.topic-item');
  for (const viewport of [{width:1920,height:1080},{width:1366,height:768}]) {
    await page.setViewportSize(viewport);
    for (let i=0; i<await topics.count(); i++) {
      await topics.nth(i).click();
      await expect(page.locator('.topic-header h1')).not.toBeEmpty();
      await expect(page.getByTitle('Instructor notes (N)')).toBeHidden();
      await expect(page.locator('.pending-box')).toHaveCount(0);
      await expect(page.locator('.notes')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
  await page.reload();
  await expect(page.getByRole('button', {name:'Recording Mode'})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button', {name:'Recording Mode'}).click();
  await expect(page.getByTitle('Instructor notes (N)')).toBeVisible();
});
