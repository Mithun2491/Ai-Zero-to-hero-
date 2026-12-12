import type { Block } from '../types';
import { recovered06 } from './content06Recovered';

export const content06: Record<string, Block[]> = {
  's06-a': [
    {
      kind: 'prose',
      title: 'What is an AI agent?',
      text: [
        'An AI agent is a system that pursues a goal by repeatedly choosing actions, using tools and observing results — until the goal is met or a human stops it. A chatbot answers; an agent acts.',
      ],
    },
    {
      kind: 'table',
      title: 'Chatbot vs workflow vs agent',
      headers: ['', 'Chatbot', 'Workflow', 'Agent'],
      rows: [
        ['Control', 'User drives every turn', 'Predefined steps', 'Model chooses next action'],
        ['Tools', 'None or minimal', 'Fixed integrations', 'Dynamic tool selection'],
        ['Failure handling', 'User rephrases', 'Scripted retries', 'Re-plans'],
        ['Example', 'Answering FAQs', 'Weekly report pipeline', 'Lead research with web + enrichment'],
      ],
    },
    { kind: 'diagram', name: 'agentAnatomy', caption: 'Goal → LLM brain → tools → memory → human oversight.' },
    { kind: 'diagram', name: 'secondBrain', caption: 'Personal knowledge systems support agents — capture, structure, retrieve.' },
    {
      kind: 'bullets',
      title: 'The five components',
      items: [
        'Goal — the outcome the agent is working toward.',
        'LLM — plans and decides the next action.',
        'Tools — web search, code execution, file access, APIs.',
        'Memory — conversation context plus persisted state.',
        'Oversight — permission gates and human approval for risky actions.',
      ],
    },
    {
      kind: 'callout',
      text: 'Professional framing: an agent is an employee-shaped problem — it needs a clear brief, the right tools, boundaries and a review process. Autonomy without oversight is liability.',
    },
    {
      kind: 'notes',
      text: ['Narration 43:00–45:00: define the agent, contrast with chatbots and workflows, introduce the five components.'],
    },
  ],
  's06-b': [
    {
      kind: 'prose',
      title: 'Lead research agent — a realistic department use case',
      text: [
        'Sales, business development and marketing teams can use a research agent to prepare a list of relevant companies and publicly available contacts. A person verifies the sources before anyone is contacted.',
      ],
    },
    { kind: 'prompt', promptId: 'lead-research' },
    { kind: 'diagram', name: 'leadResearchFlow', caption: 'Search and scoring are automated; verification and outreach approval are not.' },
    {
      kind: 'table',
      title: 'Agent loop applied to lead research',
      headers: ['Step', 'Action', 'Human checkpoint'],
      rows: [
        ['1', 'Parse the ICP (ideal customer profile) from the brief', 'Confirm the ICP'],
        ['2', 'Search for matching companies', '—'],
        ['3', 'Verify each company against 2+ sources', 'Skim source links'],
        ['4', 'Extract contact roles (not guessed emails)', '—'],
        ['5', 'Score and rank leads', 'Review top 10'],
        ['6', 'Deliver CSV + summary report', 'Approve before outreach'],
      ],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — lead research with verification',
        useCase: 'Build a verified prospect list from a one-paragraph brief.',
        inputs: ['Brief: company size, industry, region, product fit (from prompt)'],
        promptId: 'lead-research',
        steps: [
          'Run the prompt in an agent-capable tool (Claude with web search, Codex, or similar).',
          'Watch the agent search, cross-check and assemble the table.',
          'Open two source links on camera to prove the claims are grounded.',
          'Open the generated Excel workbook and the separate email draft.',
        ],
        expected: ['Five companies with source URLs and publicly listed contact details where available', 'Excel workbook and a separate email draft'],
        verification: ['Every row has a working source link', 'No invented email addresses — roles only'],
        narration: 'The agent did the search and the assembly; the verification — and the decision to contact anyone — stayed with the human.',
        duration: '45:00–47:00 slot (2 minutes)',
        references: [],
        downloads: [{ label: 'Input: sample lead-research brief (TXT)', path: 'resources/Lead_Research_Brief.txt' }, { label: 'Prepared fictional reference output (XLSX)', path: 'resources/Sample_Lead_Research_Output.xlsx' }, { label: 'Prepared outreach draft (TXT)', path: 'resources/Sample_Outreach_Email.txt' }],
        backup: 'Pre-generated table in instructor notes; label it pre-generated if live search is slow.',
        status: 'illustrative',
      },
    },
    {
      kind: 'callout',
      text: 'Never fabricate leads, emails or statistics. If the live run returns weak results, show the weak results honestly and explain what you would change in the brief.',
    },
    {
      kind: 'notes',
      text: ['Narration 45:00–47:00: brief → loop → verification → export. Transition into the recovered scheduling outline, which awaits original curriculum verification.'],
    },
  ],
  ...recovered06,
  's07-recovered': [
    {
      kind: 'pending',
      text: 'Recovered outline — awaiting original source verification. This heading and timing were recovered from previous masterclass planning conversations; approved subtopics have not been verified.',
    },
    {
      kind: 'notes',
      text: ['Do not add approved subtopics until the original source is verified.'],
    },
  ],
  's08-recovered': [
    {
      kind: 'pending',
      text: 'Recovered outline — awaiting original source verification. This heading and timing were recovered from previous masterclass planning conversations; approved subtopics have not been verified.',
    },
    {
      kind: 'notes',
      text: ['Do not add approved subtopics until the original source is verified.'],
    },
  ],
};
