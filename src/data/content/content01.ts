import type { Block } from '../types';

export const content01: Record<string, Block[]> = {
  's01-opening': [
    {
      kind: 'prose',
      title: 'Opening hook',
      text: ["Most professionals use AI to get answers. Today, I'm going to show you how to use AI to actually complete work — from creating presentations and researching leads to developing software and managing ongoing tasks."],
    },
    {
      kind: 'bullets',
      title: 'What we speak about',
      items: [
        'How modern companies are integrating AI into everyday work.',
        'Traditional workflows vs AI-assisted workflows vs agentic workflows.',
        'How developers, testers, designers, analysts and managers can benefit.',
        'Why knowing ChatGPT alone is no longer enough.',
        'The difference between asking AI a question and delegating an entire task.',
      ],
    },
    {
      kind: 'table',
      title: 'Three ways of working',
      headers: ['Traditional workflow', 'AI-assisted workflow', 'Agentic workflow'],
      rows: [['Research → Create → Review', 'Human → AI helps → Human reviews', 'Set goal → Agent works → Verify']],
    },
    {
      kind: 'notes',
      text: [
        "Opening hook: Most professionals use AI to get answers. Today, I'm going to show you how to use AI to actually complete work — from creating presentations and researching leads to developing software and managing ongoing tasks.",
        'No lengthy AI history. Establish relevance and move forward.',
      ],
    },
  ],
  's01-supporting': [
    {
      kind: 'prose',
      title: 'Status of this material',
      text: [
        'The material below provides optional supporting examples from the export; it is not additional curriculum headings.',
      ],
    },
    {
      kind: 'bullets',
      title: 'Why we are moving towards Agentic AI, and why should we learn AI? (6 points — supporting)',
      items: [
        'From answering questions to executing tasks — agentic AI can plan, use tools, execute multi-step tasks and evaluate results with limited human intervention.',
        'Automation of complex workflows — end-to-end workflow automation across research, document processing, data analysis, software development and customer support.',
        'Transformation of industries — healthcare, banking, manufacturing, education, retail and cybersecurity increasingly integrate AI.',
        'Changing job market and skill requirements — AI literacy, prompt engineering, agent development and AI integration are valuable career skills.',
        'Increased productivity and business competitiveness — reduced operational costs, faster decisions, faster service delivery.',
        'Building the next generation of intelligent applications — systems that reason, plan, interact with tools and adapt under human supervision.',
      ],
    },
    {
      kind: 'table',
      title: 'Six proven industry examples (supporting)',
      headers: ['Industry', 'Real-world example', 'Transformation'],
      rows: [
        ['Software development', 'GitHub Copilot', 'Coding to task delegation'],
        ['Fintech', 'Klarna (2.3M conversations in first month; 11 min → under 2 min resolution, company-reported 2024)', 'Automated customer support'],
        ['Scientific research', 'Google DeepMind AlphaFold (200M+ protein structures)', 'Accelerated discovery'],
        ['Financial services', 'Morgan Stanley AI Debrief (~30 min saved per meeting, advisor-reported)', 'Workflow automation'],
        ['Cybersecurity', 'Microsoft Security Copilot Phishing Triage Agent (up to 6.5× true positives/analyst minute; 77% verdict accuracy improvement, RCT)', 'Autonomous investigation'],
        ['Healthcare', "St. Luke's University Health Network (200+ security analyst hours saved monthly)", 'Operational efficiency'],
      ],
    },
    { kind: 'callout', text: 'Technical distinction from source: AlphaFold is specialized AI, Morgan Stanley demonstrates generative AI workflow integration, while GitHub\'s coding agent and Microsoft\'s security agents demonstrate agentic AI. They should not all be classified as Agentic AI.' },
    {
      kind: 'table',
      title: 'AI in everyday life and customer service (supporting)',
      headers: ['Example', 'What it does'],
      rows: [
        ['Siri, Alexa and Gemini Live', 'Voice-based assistance'],
        ['Google Maps', 'Traffic prediction and route recommendations'],
        ['YouTube and Netflix', 'Personalised recommendations'],
        ['Gmail and Google Lens', 'Spam detection, image recognition and translation'],
        ['Banking, telecom and e-commerce assistants', 'Answer queries, troubleshoot, track orders and assist with returns'],
      ],
    },
    { kind: 'prose', title: 'Voice AI agents', text: ['Voice agents can help answer calls and support routine requests such as appointments, bookings and orders.'] },
    { kind: 'image', src: '/images/source-voice-agent.jpeg', caption: 'Source PDF page 14: voice AI agent illustration, credited there to telecmi.com.' },
    { kind: 'prose', title: 'Customer support agents', text: ['Support agents can help customers track orders or navigate returns when connected to authorised tools.'] },
    { kind: 'image', src: '/images/source-customer-support.jpeg', caption: 'Source PDF page 14: customer support example, credited there to apps.shopify.com.' },
    { kind: 'prose', title: 'Autonomous vehicles', text: ['AI is used in transportation, including autonomous taxi services.'] },
    { kind: 'image', src: '/images/source-autonomous-vehicle.jpeg', caption: 'Source PDF page 15: autonomous vehicle, credited there to singularityhub.com.' },
    { kind: 'prose', title: 'Warehouse automation', text: ['Robotics and AI support warehouse operations and logistics.'] },
    { kind: 'image', src: '/images/source-warehouse-automation.jpeg', caption: 'Source PDF page 15: warehouse automation, credited there to rtl.nl.' },
    { kind: 'prose', title: 'Intelligent agriculture', text: ['AI-powered weed detection supports targeted agricultural treatment.'] },
    { kind: 'image', src: '/images/source-agriculture.jpeg', caption: 'Source PDF page 15: intelligent agriculture, credited there to industryintel.com.' },
    { kind: 'prose', title: 'Manufacturing inspection', text: ['Machine vision helps identify product defects during inspection.'] },
    { kind: 'image', src: '/images/source-manufacturing.jpeg', caption: 'Source PDF page 15: manufacturing inspection, credited there to linkedin.com.' },
    {
      kind: 'bullets',
      title: 'Common AI prerequisites across IT (supporting)',
      items: [
        'Understand basic AI, machine learning and generative AI concepts; learn what models can and cannot do.',
        'Practise prompting and context management; verify outputs and recognise hallucinations.',
        'Protect data and apply security and responsible AI principles; understand workflow automation and agent fundamentals.',
        'Build on existing professional knowledge: AI users need no coding, integrators may use APIs and automation, and AI engineers build and deploy systems.',
      ],
    },
    { kind: 'callout', text: 'Closing statement for the video (supporting): "AI is no longer just a technology that generates information. It is becoming an operational layer across industries that helps professionals execute tasks, automate workflows and solve complex problems. Learning AI is becoming an essential professional skill, regardless of your domain."' },
    {
      kind: 'image',
      src: '/images/infographic-ai-adoption.png',
      caption: 'Source image: “AI Adoption: From Manual Work to Intelligent Assistance” — supporting visual for the industry-transformation argument.',
    },
    {
      kind: 'prose',
      title: 'Suggested supporting evidence — real news clippings (from images/)',
      text: [
        'Four real clippings are included in the workspace. Show publisher, headline and date on camera; do not paraphrase the articles beyond their headlines.',
      ],
    },
    {
      kind: 'image',
      src: '/images/news-business-standard-coding-it.png',
      caption: 'Business Standard — “Coding to IT returns: IT’s moment of truth as tech reshapes services”.',
    },
    {
      kind: 'image',
      src: '/images/news-business-standard-nasscom.png',
      caption: 'Business Standard — “AI to disrupt traditional IT services, but open new growth opportunities for Indian tech firms: Nasscom”.',
    },
    {
      kind: 'image',
      src: '/images/news-business-standard-reskilling.png',
      caption: 'Business Standard — “How to embrace AI: Indian IT firms gear up for the reskilling challenge”.',
    },
    {
      kind: 'image',
      src: '/images/news-economic-times-adoption.png',
      caption: 'The Economic Times — “AI adoption reshapes workflows and hiring across high-growth technology companies: Report”.',
    },
    {
      kind: 'image',
      src: '/images/infographic-ai-roadmap.jpg',
      caption: 'Source image: AI Engineering roadmap — orientation visual for the full programme this masterclass promotes.',
    },
    {
      kind: 'notes',
      text: [
        'Instructor note: these examples are supplementary to the supplied Section 01 opening.',
        'Suggested supporting evidence: the four real news clippings in images/ (Business Standard, Moneycontrol, Business Standard, Economic Times) with publisher, headline and date visible.',
      ],
    },
  ],
};
