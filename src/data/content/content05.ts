import type { Block } from '../types';

export const content05: Record<string, Block[]> = {
  's05-a': [
    {
      kind: 'prose',
      title: 'Google Antigravity — an agent-first editor',
      text: [
        'Google Antigravity is Google\'s agentic development environment: an editor built around AI agents that can plan, edit, run commands and verify their own work. The curriculum\'s point is not the tool itself but the pattern: give the agent an objective, let it propose a plan, and require evidence that the objective was met.',
      ],
    },
    {
      kind: 'image',
      src: '/images/source-antigravity-codecademy.jpeg',
      caption: 'Antigravity interface example from the source PDF, page 110; image credited there to codecademy.com.',
    },
    {
      kind: 'prose',
      title: 'Objective → Plan → Execute → Verify',
      text: [
        'The workflow mirrors Section 04 but with verification built in as a first-class step: the agent must show what it ran and what happened before claiming success.',
      ],
    },
    { kind: 'diagram', name: 'agentLoop', caption: 'Objective → plan → execute → verify → report.' },
    { kind: 'prompt', promptId: 'antigravity-objective' },
    { kind: 'prompt', promptId: 'antigravity-verify' },
    {
      kind: 'demo',
      demo: {
        title: 'Antigravity — implement and verify',
        useCase: 'Inspect an existing employee directory, then plan, implement and verify search and filtering.',
        inputs: ['Prepared employee-management demonstration repository'],
        promptId: 'antigravity-objective',
        steps: ['Open the prepared repository and running application in Antigravity.', 'Copy the objective and review the agent’s plan before allowing changes.', 'Run the separate browser-verification prompt and review the actual evidence.'],
        expected: ['A reviewed plan and a search and department-filtering implementation.'],
        verification: ['Check search, filter, combined and empty results; inspect console errors and screenshots.', 'Review the changed files and report any checks the tool could not perform.'],
        narration: 'The agent can help plan and implement, but the instructor reviews the changes and evidence.',
        duration: '35:00–38:00',
        references: [{ label: 'Google Antigravity', url: 'https://antigravity.google/' }],
        downloads: [
          { label: 'Starting demonstration repository', path: 'demo-projects/ems-before.zip' },
          { label: 'Prepared reference repository', path: 'demo-projects/ems-after.zip' },
          { label: 'Browser verification prompt', path: 'resources/Antigravity_Verify_Prompt.txt' },
        ],
        backup: 'Show the prepared reference repository and clearly identify it as a backup rather than a live agent result.',
        status: 'illustrative',
      },
    },
    {
      kind: 'table',
      title: 'Where agents like this fit in a department\'s toolkit',
      headers: ['Department', 'Use'],
      rows: [
        ['Developer', 'Feature implementation with test evidence'],
        ['QA', 'Reproduce a bug, run the suite, attach results'],
        ['DevOps', 'Diagnose a failing pipeline step with logs as evidence'],
        ['UI/UX', 'Generate and compare interface variants'],
        ['Business analyst', 'Prototype a small internal tool'],
      ],
    },
    {
      kind: 'notes',
      text: [
        'Narration 35:00–38:00: introduce Antigravity as evidence that every major vendor is building agent-first environments — the skill that transfers is objective-setting and verification, not any single tool\'s UI.',
        'Honesty: verify current feature availability on antigravity.google before recording; if unavailable, run the objective/verify prompts in Claude Code instead and say so.',
      ],
    },
  ],
  's05-b': [
    {
      kind: 'prose',
      title: 'AI-assisted UI/UX — from vague idea to testable interface',
      text: [
        'For designers and frontend developers, AI shortens the distance between a requirement and something clickable. The professional pattern is: generate → critique with a role → refine with accessibility and brand constraints.',
      ],
    },
    {
      kind: 'image',
      src: '/resources/Employee_Leave_Management_Wireframe.png',
      caption: 'Prepared example: leave-management wireframe (downloadable as SVG and PNG).',
    },
    {
      kind: 'table',
      title: 'Three moves that raise output quality',
      headers: ['Move', 'Why it works'],
      rows: [
        ['Assign a role', 'A senior UX reviewer notices hierarchy and accessibility issues a generic prompt misses.'],
        ['Demand structured critique', 'Forces findings you can act on (issue → severity → fix) instead of vague praise.'],
        ['Iterate one axis at a time', 'Refine layout, then copy, then accessibility — not everything at once.'],
      ],
    },
    { kind: 'prompt', promptId: 'ux-role' },
    { kind: 'prompt', promptId: 'wireframe-leave' },
    { kind: 'diagram', name: 'wireframeWorkflow', caption: 'Generate → critique → refine, one axis at a time.' },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — wireframe + UX critique loop',
        useCase: 'Turn a leave-management idea into a wireframe, then critique it like a senior designer.',
        inputs: ['images/UI_Design_Reference.png'],
        promptId: 'wireframe-leave',
        steps: [
          'Run the wireframe prompt; show the generated HTML wireframe in an Artifact/browser.',
          'Run the UX-role critique prompt against it.',
          'Apply one refinement on camera (e.g., move the primary action, fix contrast).',
        ],
        expected: ['Clickable wireframe', 'Prioritised issue list with fixes', 'One visible improvement'],
        verification: ['Wireframe matches the leave-management requirement', 'Critique items are specific, not generic'],
        narration: 'Use the generated wireframe as a starting point, then apply your own design judgement.',
        duration: 'Part of 38:00–40:00 demo time',
        references: [],
        downloads: [
          { label: 'Generated wireframe (SVG)', path: 'resources/Employee_Leave_Management_Wireframe.svg' },
          { label: 'Generated wireframe (PNG)', path: 'resources/Employee_Leave_Management_Wireframe.png' },
          { label: 'Leave-management requirements (MD)', path: 'resources/Employee_Leave_Management_Requirements.md' },
        ],
        backup: 'Pre-generated wireframe screenshot in instructor notes.',
        status: 'executed',
      },
    },
    { kind: 'component', name: 'leaveDashboard' },
    {
      kind: 'callout',
      text: 'Keep most demonstrations accessible to non-developers: show the interface, not the code, unless the audience asks.',
    },
    {
      kind: 'notes',
      text: ['Narration 38:00–40:00: role-based prompting, structured critique, one-axis refinement.'],
    },
  ],
  's05-c': [
    {
      kind: 'prose',
      title: 'Vibe coding with Lovable — full-stack apps from conversation',
      text: [
        'Lovable (lovable.dev) turns plain-language descriptions into working full-stack web applications: frontend, backend, database and auth. "Vibe coding" means steering by describing outcomes and reacting to what you see — while still reviewing what gets built.',
      ],
    },
    {
      kind: 'image',
      src: '/images/source-lovable-example.jpeg',
      caption: 'Lovable interface example from the source PDF, page 114; image credited there to lovable.dev.',
    },
    {
      kind: 'table',
      title: 'Vibe coding workflow',
      headers: ['Step', 'Action'],
      rows: [
        ['1. Describe the product', 'One clear paragraph: who it is for, what it does, what it must not do.'],
        ['2. Generate the first version', 'Lovable builds the app; you click through it immediately.'],
        ['3. Refine component by component', 'Targeted prompts ("the table should filter as I type") beat rewrites.'],
        ['4. Verify data and permissions', 'Check who can see what; confirm no fabricated data paths.'],
        ['5. Export and own it', 'Connect to GitHub; the code is yours to review and extend.'],
      ],
    },
    { kind: 'prompt', promptId: 'lovable-initial' },
    { kind: 'prompt', promptId: 'lovable-component' },
    { kind: 'prompt', promptId: 'lovable-refine' },
    { kind: 'diagram', name: 'vibeCoding', caption: 'Vibe coding still ends in verification and code ownership.' },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — Lovable leave-management app',
        useCase: 'A non-developer creates and reviews a prototype of an internal tool.',
        inputs: ['Lovable account with access and sufficient usage allowance for the demo'],
        promptId: 'lovable-initial',
        steps: [
          'Run the initial prompt; wait for the first build.',
          'Click through the generated app on camera.',
          'Run the component prompt (add department filter) and show the change.',
          'Run the refine prompt (accessibility: labels, focus states) and show before/after.',
          'Mention GitHub export for code ownership.',
        ],
        expected: ['Working leave-request app with filtering and accessible controls'],
        verification: ['Submit a request and check the visible result; confirm whether the prototype actually stores data', 'Tab order works with visible focus'],
        narration: 'Vibe coding is not "no review" — it is "review the running app, not a wall of code".',
        duration: '40:00–43:00 slot (3 minutes)',
        references: [{ label: 'Lovable', url: 'https://lovable.dev' }],
        downloads: [
          { label: 'Wireframe reference (from Part B)', path: 'images/UI_Design_Reference.png' },
          { label: 'Initial Lovable prompt (TXT)', path: 'resources/Lovable_Initial_Prompt.txt' },
          { label: 'Component update prompt (TXT)', path: 'resources/Lovable_Component_Update_Prompt.txt' },
          { label: 'Design refinement prompt (TXT)', path: 'resources/Lovable_Design_Refinement_Prompt.txt' },
          { label: 'Browser verification prompt (TXT)', path: 'resources/Browser_Verification_Prompt.txt' },
          { label: 'Leave-management requirements (MD)', path: 'resources/Employee_Leave_Management_Requirements.md' },
        ],
        backup: 'Pre-recorded Lovable session (labelled) or the in-app leave-management simulation.',
        status: 'illustrative',
      },
    },
    {
      kind: 'notes',
      text: [
        'Narration 40:00–43:00: Lovable workflow, three prompts, verification, GitHub export. Close Section 05 by connecting back to the theme: every section is the same loop — objective, context, execution, verification.',
        'Honesty rule: do not quote user counts or performance stats for Lovable; demonstrate, do not advertise.',
      ],
    },
  ],
};
