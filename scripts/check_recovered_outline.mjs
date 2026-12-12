import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({headless:true});
try {
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:5174/');
 for(const [title,time,duration] of [['Trending GenAI Concepts You Should Know','51:00–55:00','4 minutes'],['From AI User to AI Engineer','55:00–60:00','5 minutes']]) {
  const nav=page.locator('.topic-item').filter({hasText:title});
  assert.equal(await nav.count(),1);
  await nav.click();
  assert.equal(await page.locator('.topic-header h1').innerText(),title);
  assert.match(await page.locator('.topic-header .meta').innerText(),new RegExp(`${time}.*${duration}`));
  assert.match(await page.locator('.pending-box').innerText(),/Recovered outline — awaiting original source verification/);
 }
 console.log('PASS: both recovered sections navigate separately and show their timings, durations and verification status.');
} finally {await browser.close();}
