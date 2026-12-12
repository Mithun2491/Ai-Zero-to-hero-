import type { Section } from './types';
import { content01 } from './content/content01';
import { content02 } from './content/content02';
import { content03 } from './content/content03';
import { content04 } from './content/content04';
import { content05 } from './content/content05';
import { content06 } from './content/content06';

export const sections: Section[] = [
  {
    id: 'sec-01',
    number: '01',
    title: 'The Shift to AI-Native Work',
    timeRange: '00:00–05:00',
    duration: '5 minutes',
    topics: [
      {
        id: 's01-opening',
        title: 'The Shift to AI-Native Work',
        timestamp: '00:00–05:00',
        blocks: content01['s01-opening'],
      },
      {
        id: 's01-supporting',
        title: 'Available supporting material (not curriculum headings)',
        blocks: content01['s01-supporting'],
      },
    ],
  },
  {
    id: 'sec-02',
    number: '02',
    title: 'Understanding Modern AI Intelligence',
    timeRange: '05:00–12:00',
    duration: '7 minutes',
    intro: 'Technical explanation: 4 minutes · Practical demonstration: 3 minutes',
    topics: [
      { id: 's02-llm', title: 'What is an LLM?', timestamp: '05:00–05:40', blocks: content02['s02-llm'] },
      { id: 's02-model-types', title: 'General-purpose, reasoning, coding and multimodal models', timestamp: '05:40–06:20', blocks: content02['s02-model-types'] },
      { id: 's02-open-closed', title: 'Open-weight vs closed models', timestamp: '06:20–06:50', blocks: content02['s02-open-closed'] },
      { id: 's02-tokens', title: 'What tokens, context windows and model weights mean', timestamp: '06:50–07:40', blocks: content02['s02-tokens'] },
      { id: 's02-success-fail', title: 'Where AI models succeed and where they fail', timestamp: '07:40–08:10', blocks: content02['s02-success-fail'] },
      { id: 's02-model-selection', title: 'Why different tasks require different models', timestamp: '08:10–08:35', blocks: content02['s02-model-selection'] },
      { id: 's02-pricing', title: 'How model pricing and usage limits work', timestamp: '08:35–09:00', blocks: content02['s02-pricing'] },
      { id: 's02-families', title: 'Model comparison — introduction to modern AI model families', timestamp: '08:35–09:00', blocks: content02['s02-families'] },
      { id: 's02-demo', title: 'Practical demonstration — 3 minutes', timestamp: '09:00–12:00', blocks: content02['s02-demo'] },
      { id: 's02-pending', title: 'Section 02 raw screenshot topic list', blocks: content02['s02-pending'] },
    ],
  },
  {
    id: 'sec-03',
    number: '03',
    title: 'Claude Desktop & AI-Powered Professional Productivity',
    timeRange: '12:00–20:00',
    duration: '8 minutes',
    intro: 'Technical explanation: 2 minutes · Practical demonstration: 6 minutes',
    topics: [
      { id: 's03-about', title: 'What we speak about — 2 minutes', timestamp: '12:00–14:00', blocks: content03['s03-about'] },
      { id: 's03-ecosystem', title: 'Claude Desktop and its ecosystem', timestamp: '12:00–12:20', blocks: content03['s03-ecosystem'] },
      { id: 's03-projects', title: 'Projects and persistent instructions', timestamp: '12:20–12:35', blocks: content03['s03-projects'] },
      { id: 's03-connectors', title: 'Connectors and connected applications', timestamp: '12:35–12:55', blocks: content03['s03-connectors'] },
      { id: 's03-artifacts', title: 'Artifacts and document generation', timestamp: '12:55–13:10', blocks: content03['s03-artifacts'] },
      { id: 's03-skills', title: 'Skills and reusable workflows', timestamp: '13:10–13:25', blocks: content03['s03-skills'] },
      { id: 's03-cowork', title: 'Claude Cowork and delegated tasks, where available', timestamp: '13:25–13:45', blocks: content03['s03-cowork'] },
      { id: 's03-security', title: 'Working with files and professional information securely', timestamp: '13:45–14:00', blocks: content03['s03-security'] },
      { id: 's03-demo-schedule', title: 'Final demo schedule — 6 minutes', timestamp: '14:00–20:00', blocks: content03['s03-demo-schedule'] },
    ],
  },
  {
    id: 'sec-04',
    number: '04',
    title: 'Claude Code & Intelligent Software Development',
    timeRange: '20:00–35:00',
    duration: '15 minutes',
    intro: 'The signature technical demonstration — understandable without being superficial.',
    topics: [
      { id: 's04-a', title: 'Part A — Setting up the AI development environment', timestamp: '20:00–23:00', duration: '3 minutes', blocks: content04['s04-a'] },
      { id: 's04-b', title: 'Part B — Real software development workflow', timestamp: '23:00–29:00', duration: '6 minutes', blocks: content04['s04-b'] },
      { id: 's04-c', title: 'Part C — The Claude Code ecosystem', timestamp: '29:00–33:00', duration: '4 minutes', blocks: content04['s04-c'] },
      { id: 's04-d', title: 'Part D — Context and token optimization', timestamp: '33:00–35:00', duration: '2 minutes', blocks: content04['s04-d'] },
    ],
  },
  {
    id: 'sec-05',
    number: '05',
    title: 'Antigravity, UI/UX & Vibe Coding',
    timeRange: '35:00–43:00',
    duration: '8 minutes',
    topics: [
      { id: 's05-a', title: 'Part A — Google Antigravity', timestamp: '35:00–38:00', duration: '3 minutes', blocks: content05['s05-a'] },
      { id: 's05-b', title: 'Part B — AI-assisted UI/UX', timestamp: '38:00–40:00', duration: '2 minutes', blocks: content05['s05-b'] },
      { id: 's05-c', title: 'Part C — Vibe coding with Lovable', timestamp: '40:00–43:00', duration: '3 minutes', blocks: content05['s05-c'] },
    ],
  },
  {
    id: 'sec-06',
    number: '06',
    title: 'AI Agents, Personal Assistants & Intelligent Automation',
    timeRange: '43:00–51:00',
    duration: '8 minutes',
    intro: 'The section where viewers discover that AI can do more than generate content.',
    topics: [
      { id: 's06-a', title: 'Part A — What is an AI agent?', timestamp: '43:00–45:00', duration: '2 minutes', blocks: content06['s06-a'] },
      { id: 's06-b', title: 'Part B — Lead research agent', timestamp: '45:00–47:00', duration: '2 minutes', blocks: content06['s06-b'] },
      { id: 's06-c', title: 'Part C — Scheduling and recurring AI tasks', timestamp: '47:00–49:00', duration: '2 minutes', blocks: content06['s06-c'] },
      { id: 's06-d', title: 'Part D — AI-assisted VPS management', timestamp: '49:00–51:00', duration: '2 minutes', blocks: content06['s06-d'] },
    ],
  },
  {
    id: 'sec-07',
    number: '07',
    title: 'Trending GenAI Concepts You Should Know',
    timeRange: '51:00–55:00',
    duration: '4 minutes',
    pending: true,
    pendingNote: 'Recovered outline — awaiting original source verification.',
    topics: [
      { id: 's07-recovered', title: 'Trending GenAI Concepts You Should Know', timestamp: '51:00–55:00', duration: '4 minutes', blocks: content06['s07-recovered'] },
    ],
  },
  {
    id: 'sec-08',
    number: '08',
    title: 'From AI User to AI Engineer',
    timeRange: '55:00–60:00',
    duration: '5 minutes',
    pending: true,
    pendingNote: 'Recovered outline — awaiting original source verification.',
    topics: [
      { id: 's08-recovered', title: 'From AI User to AI Engineer', timestamp: '55:00–60:00', duration: '5 minutes', blocks: content06['s08-recovered'] },
    ],
  },
];

export const allTopics = sections.flatMap((s) => s.topics.map((t) => ({ section: s, topic: t })));
