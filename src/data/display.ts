import type { Block, Section, Topic } from './types';

export const sectionTitle = (section: Section) => ({'sec-01':'Shift to AI-Native Work','sec-02':'Types of Models','sec-03':'Claude Desktop & Productivity','sec-04':'Claude Code & Development','sec-06':'AI Agents & Automation'} as Record<string,string>)[section.id] ?? section.title.replace(/^Section \d+ — /, '');
export const topicTitle = (topic: Topic) => topic.id === 's01-opening' ? 'Shift to AI-Native Work' : topic.id === 's01-supporting' ? 'AI in Everyday Work' : topic.id === 's02-pending' ? 'Model Overview' : topic.title.replace(/What we speak about(?: — \d+ minutes)?/i, 'Agenda').replace(/\s*\(student only\)/ig, '');
export const cleanAudienceText = (s: string) => s.replace(/\bStudent Only\b/ig, '').replace(/\s*\(supporting\)/ig, '').replace(/^Recovered outline — awaiting original (?:curriculum|source) verification\.\s*/i, '').replace(/\s+(before|during) (the )?recording/ig, '');
const clean = (s: string) => cleanAudienceText(s).replace(/Official pricing pages to open live \(prices change — do not memorise\)/i, 'Official pricing resources').replace(/Official resources to keep open/i, 'Official resources');
export function audienceBlocks(blocks: Block[]): Block[] {
  let evidence = false;
  return blocks.flatMap((block): Block[] => {
    if (block.kind === 'notes' || block.kind === 'pending') return [];
    if ('title' in block && block.title && /suggested supporting evidence/i.test(block.title)) { evidence = true; return []; }
    if (evidence) return [];
    if ('title' in block && block.title && /opening hook|status of this material|recording readiness|preparation checklist|final demo schedule/i.test(block.title)) return [];
    if (block.kind === 'image' && /news-|newsletter|workspace-mockup|source-section-02-curriculum/i.test(block.src)) return [];
    if (block.kind === 'callout' && /recording focus|implementation decision|what to say in your video|recording tip|awaiting original|keep .*open during recording/i.test(block.text)) return [];
    if (block.kind === 'prose') return [{...block,title:block.title ? clean(block.title).replace(/What we speak about(?: — \d+ minutes)?(?: \(curriculum opening\))?/i,'Agenda') : undefined,text:block.text.map(clean).filter(t => !/^(?:since cowork may not|the material below exists|the original screenshot confirms)/i.test(t))}].filter(b => b.kind === 'prose' && b.text.length > 0);
    if (block.kind === 'bullets' || block.kind === 'table') return [{...block,title:block.title ? clean(block.title).replace(/What we speak about(?: — \d+ minutes)?(?: \(curriculum opening\))?/i,'Agenda') : undefined}];
    return [block];
  });
}
