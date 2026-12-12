/* Content completeness checker — Phase 3 exit criteria.
 * Run: node scripts/run_content_check.mjs
 */
import { sections } from '../src/data/curriculum.ts';
import { promptMap } from '../src/data/prompts.ts';

const KNOWN_DIAGRAMS = new Set([
  'llmPipeline', 'openVsClosed', 'modelWeights', 'modelRouter', 'modelFamilies',
  'claudeDesktop', 'mcpConnectors', 'agentLoop', 'agentAnatomy',
  'hooksLifecycle', 'subagents', 'ideVsAgentic', 'wireframeWorkflow',
  'vibeCoding', 'secondBrain', 'leadResearchFlow',
  'codexWorkflow', 'featureLoop',
]);
const KNOWN_COMPONENTS = new Set([
  'tokenisation', 'contextWindow', 'memoryCalculator', 'apiCalculator', 'beforeAfter',
  'modelSelector', 'promptBuilder', 'employeeDirectory', 'leaveDashboard', 'deploymentPlanner',
]);

const DEMO_REQUIRED = ['title', 'useCase', 'inputs', 'steps', 'expected', 'verification', 'narration', 'duration', 'references', 'downloads', 'backup', 'status'];

let errors = [];
let warnings = [];
let stats = { topics: 0, blocks: 0, prompts: 0, demos: 0, diagrams: 0, images: 0, notes: 0, pending: 0 };

function sectionHasDemo(sec) {
  return sec.topics.some((t) => t.blocks.some((b) => b.kind === 'demo'));
}

for (const sec of sections) {
  const secHasDemo = sectionHasDemo(sec);
  for (const topic of sec.topics) {
    stats.topics++;
    if (!topic.blocks || topic.blocks.length === 0) {
      errors.push(`EMPTY: ${sec.id}/${topic.id} has no blocks`);
      continue;
    }
    let hasNotes = false;
    let hasDemo = false;
    let hasExplanation = false;

    for (const b of topic.blocks) {
      stats.blocks++;
      if (b.kind === 'pending') stats.pending++;
      switch (b.kind) {
        case 'prose':
        case 'bullets':
        case 'table':
        case 'pending':
          hasExplanation = true;
          break;
        case 'notes':
          hasNotes = true;
          stats.notes++;
          break;
        case 'prompt':
          stats.prompts++;
          if (!promptMap[b.promptId]) errors.push(`MISSING PROMPT: ${b.promptId} in ${topic.id}`);
          break;
        case 'demo': {
          stats.demos++;
          hasDemo = true;
          const d = b.demo;
          for (const k of DEMO_REQUIRED) {
            if (d[k] === undefined) errors.push(`DEMO ${d.title} missing field "${k}" (${topic.id})`);
          }
          if (!['executed', 'illustrative'].includes(d.status)) errors.push(`DEMO ${d.title} bad status`);
          if (d.promptId && !promptMap[d.promptId]) errors.push(`DEMO ${d.title} references missing prompt ${d.promptId}`);
          if (!d.promptId && !d.manualPrompt) warnings.push(`DEMO ${d.title} has no copyable prompt`);
          break;
        }
        case 'diagram':
          stats.diagrams++;
          if (!KNOWN_DIAGRAMS.has(b.name)) errors.push(`UNKNOWN DIAGRAM "${b.name}" in ${topic.id}`);
          break;
        case 'component':
          if (!KNOWN_COMPONENTS.has(b.name)) errors.push(`UNKNOWN COMPONENT "${b.name}" in ${topic.id}`);
          break;
        case 'image':
          stats.images++;
          if (!b.src || !b.caption) errors.push(`IMAGE block missing src/caption in ${topic.id}`);
          break;
        case 'callout':
          break;
        default:
          errors.push(`UNKNOWN BLOCK KIND in ${topic.id}`);
      }
    }

    const isPending = topic.pending === true;
    if (!isPending && !hasExplanation) errors.push(`NO EXPLANATION: ${topic.id}`);
    if (!isPending && !hasNotes) warnings.push(`NO NOTES: ${topic.id}`);
    if (!isPending && !secHasDemo && !sec.pending) warnings.push(`SECTION WITHOUT ANY DEMO: ${sec.id}`);
  }
}

console.log('=== Content stats ===');
console.log(JSON.stringify(stats, null, 2));
if (warnings.length) {
  console.log(`\n=== Warnings (${warnings.length}) ===`);
  warnings.forEach((w) => console.log(' -', w));
}
if (errors.length) {
  console.log(`\n=== ERRORS (${errors.length}) ===`);
  errors.forEach((e) => console.log(' x', e));
  process.exit(1);
} else {
  console.log('\nNo errors. Phase 3 content check PASSED.');
}
