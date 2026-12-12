import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b = await chromium.launch();
try {
 const p = await b.newPage(); await p.goto('http://127.0.0.1:5174/');
 assert.equal(await p.locator('.topic-header h1').innerText(), 'The Shift to AI-Native Work');
 assert.match(await p.locator('.topic-header .meta').innerText(), /00:00–05:00/);
 assert.match(await p.locator('.content-inner').innerText(), /Most professionals use AI to get answers/);
 await p.getByRole('button',{name:'Extended Reference'}).click();
 const text=await p.locator('.content-inner').innerText();
 for(const term of ['Traditional workflow','AI-assisted workflow','Agentic workflow','developers, testers, designers, analysts and managers']) assert.ok(text.includes(term),term);
 console.log('PASS: Section 01 heading, timing, opening hook and workflow comparisons are present.');
} finally {await b.close();}
