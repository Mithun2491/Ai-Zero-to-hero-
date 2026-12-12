import { sections } from '../src/data/curriculum.ts';
import { promptMap } from '../src/data/prompts.ts';

for (const section of sections) for (const topic of section.topics) for (const block of topic.blocks) {
  if (block.kind !== 'demo') continue;
  const d = block.demo;
  const prompt = d.promptId ? promptMap[d.promptId] : undefined;
  console.log(JSON.stringify({ section: section.number, topic: topic.title, ...d, prompt: d.manualPrompt ?? prompt?.text, tool: prompt?.targetApp }));
}
