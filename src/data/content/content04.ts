import type { Block } from '../types';

export const content04: Record<string, Block[]> = {
  's04-a': [
    {
      kind: 'prose',
      title: 'What Claude Code is',
      text: [
        'Claude Code is an agentic coding environment that works from the terminal. It reads the repository, plans changes, edits files, runs commands and reviews results — with you approving each meaningful step.',
        'It is different from pasting code into a chat window: Claude Code operates directly on a real codebase with real tools.',
      ],
    },
    {
      kind: 'table',
      title: 'Setting up the AI development environment',
      headers: ['Step', 'Action'],
      rows: [
        ['1. Install', 'Install Claude Code from the official documentation (claude.com/docs or code.claude.com/docs).'],
        ['2. Open a terminal', 'Navigate to a project folder (never your entire home directory).'],
        ['3. Start the session', 'Run claude and accept the initial permissions prompt.'],
        ['4. Scope permissions', 'Allow read access broadly; restrict write and command execution to the project folder.'],
        ['5. Establish project context', 'Create CLAUDE.md with project overview, commands, conventions and constraints.'],
      ],
    },
    {
      kind: 'prose',
      title: 'CLAUDE.md — persistent project instructions',
      text: [
        'CLAUDE.md is the equivalent of a Project\'s persistent instructions in Claude Desktop, but for a code repository. Every session in that folder starts with the same context: how to build, how to test, what conventions to follow and what not to touch.',
      ],
    },
    {
      kind: 'bullets',
      title: 'Recommended CLAUDE.md contents',
      items: [
        'Project purpose in two lines.',
        'Setup and test commands (exact, copy-pasteable).',
        'Architecture notes (folders that matter).',
        'Code style and naming conventions.',
        'Hard constraints: never modify these files, never run these commands.',
      ],
    },
    {
      kind: 'image',
      src: '/images/diagram-claude-code.png',
      caption: 'Source image: “Claude Code: Agentic Software Development” — request → agent → repository, with the development lifecycle and verification loop.',
    },
    { kind: 'diagram', name: 'ideVsAgentic', caption: 'The transport layer disappears — the agent works in your repository.' },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — open the EMS before-repository',
        useCase: 'Show a real Django project with no search/filter capability — the starting state.',
        inputs: ['demo-projects/ems-before/ (Django Employee Management System)'],
        manualPrompt: 'cd demo-projects/ems-before && claude',
        steps: [
          'Open the terminal in ems-before.',
          'Run claude; show the session starting with CLAUDE.md context loaded.',
          'Ask: "What does this project do and what commands can I run?" — confirm it read the repo, not the internet.',
          'Point out the missing feature: no search or filter on the employee list.',
        ],
        expected: ['Accurate project summary from CLAUDE.md + code inspection'],
        verification: ['Answer cites actual files from the repo.'],
        narration: 'The agent reads the codebase first. Context comes from the repository, not from your memory of it.',
        duration: '20:00–23:00 slot (part)',
        references: [{ label: 'Claude Code docs', url: 'https://code.claude.com/docs' }],
        downloads: [{ label: 'EMS before repo (ZIP)', path: 'demo-projects/ems-before.zip' }],
        backup: 'If installation fails, show a recorded terminal session (labelled as pre-recorded).',
        status: 'executed',
      },
    },
    {
      kind: 'notes',
      text: ['Narration 20:00–23:00: setup, CLAUDE.md, and the before-state of the EMS project.'],
    },
  ],
  's04-b': [
    {
      kind: 'prose',
      title: 'The signature workflow — six minutes, five steps',
      text: [
        'We take the EMS project from "no search feature" to "tested, reviewed feature" using the same loop a professional developer would use with an AI pair: plan → implement → test → review → verify.',
      ],
    },
    {
      kind: 'component',
      name: 'beforeAfter',
      props: {
        title: 'Before / after — Employee Management System',
        beforeLabel: 'Before: ems-before',
        afterLabel: 'After: ems-after',
        before: [
          'Employee list page with no search box.',
          'No department or status filtering.',
          'Manual scanning of rows to find people.',
          'No automated tests for list behaviour.',
        ],
        after: [
          'Search by name / email as you type.',
          'Filter by department and status.',
          'URL reflects the active filters (shareable).',
          'pytest suite covering the new behaviour.',
        ],
      },
    },
    {
      kind: 'prompt',
      promptId: 'ems-architecture',
    },
    {
      kind: 'prose',
      title: 'Step 1 — Plan before code',
      text: ['Never let the agent jump straight to edits. Ask for an architecture/design response first and check it yourself.'],
    },
    { kind: 'diagram', name: 'featureLoop', caption: 'The loop repeated for every feature in this section (Mermaid).' },
    {
      kind: 'prompt',
      promptId: 'ems-feature',
    },
    {
      kind: 'prose',
      title: 'Step 2 — Agree the exact feature',
      text: ['A precise feature description produces a precise diff. Scope creep in the prompt is scope creep in the code.'],
    },
    {
      kind: 'prompt',
      promptId: 'ems-implement',
    },
    {
      kind: 'prose',
      title: 'Step 3 — Implement with explicit boundaries',
      text: ['Name the files you expect to change and forbid unrelated refactors.'],
    },
    {
      kind: 'prompt',
      promptId: 'ems-tests',
    },
    {
      kind: 'prose',
      title: 'Step 4 — Tests before you trust',
      text: ['Generated tests must actually run. Show the test command executing and passing on camera.'],
    },
    {
      kind: 'prompt',
      promptId: 'ems-diff-review',
    },
    {
      kind: 'prose',
      title: 'Step 5 — Review the diff yourself',
      text: ['The human reads every changed line. The agent explains; the developer approves.'],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — EMS search & filter feature, end to end',
        useCase: 'Complete agentic development loop on a real repository.',
        inputs: ['demo-projects/ems-before/', 'CLAUDE.md'],
        manualPrompt: 'Run the five prompts above in sequence inside the ems-before session.',
        steps: [
          'Prompt 1 (architecture) — read the plan aloud, approve or correct.',
          'Prompt 2 (feature) — confirm scope.',
          'Prompt 3 (implement) — show files changed.',
          'Prompt 4 (tests) — run pytest; show passing results.',
          'Prompt 5 (diff review) — read the diff; explain each hunk.',
          'Start the dev server and demo search + filter in the browser.',
          'Optionally copy the result into ems-after (the reference implementation) for comparison.',
        ],
        expected: ['Working search box + department/status filters', 'All tests green', 'Minimal, reviewable diff'],
        verification: ['pytest exit code 0', 'Feature works in browser', 'No unrelated files modified (git status)'],
        narration: 'Plan, implement, test, review — the same professional loop, accelerated. Every step is visible and reversible.',
        duration: '23:00–29:00 slot (6 minutes)',
        references: [{ label: 'Claude Code — skills & workflows', url: 'https://code.claude.com/docs' }],
        downloads: [
          { label: 'EMS before repo (ZIP)', path: 'demo-projects/ems-before.zip' },
          { label: 'EMS after reference repo (ZIP)', path: 'demo-projects/ems-after.zip' },
          { label: 'Workspace architecture (SVG)', path: 'resources/technical-architecture-diagram.svg' },
        ],
        backup: 'If live implementation overruns, switch to ems-after and walk the diff — clearly labelled pre-generated.',
        status: 'executed',
      },
    },
    { kind: 'component', name: 'employeeDirectory' },
    {
      kind: 'notes',
      text: [
        'Recording tip: capture a pre-run session as backup video. Live demos of multi-step coding can overrun; have the finished ems-after ready to show.',
        'Illustrative numbers from source: typical feature = 5–15 files touched; keep expectations honest and do not quote productivity percentages.',
      ],
    },
  ],
  's04-c': [
    {
      kind: 'prose',
      title: 'Beyond the terminal — the four building blocks',
      text: [
        'Claude Code becomes a platform through four mechanisms: Subagents (specialised workers), Skills (reusable procedures), MCP (external tools) and Hooks (automatic guardrails).',
      ],
    },
    {
      kind: 'table',
      title: 'The Claude Code ecosystem at a glance',
      headers: ['Mechanism', 'Question it answers', 'Example'],
      rows: [
        ['Subagent', 'Who should do this work?', 'Security reviewer with a restricted context window'],
        ['Skill', 'How should this be done, every time?', 'QA test-case generator'],
        ['MCP', 'What external tools can it use?', 'Context7 for up-to-date library docs'],
        ['Hooks', 'What must happen automatically?', 'Block commands outside the project folder'],
      ],
    },
    {
      kind: 'prose',
      title: 'Subagents — specialised workers with isolated context',
      text: [
        'A subagent runs as a separate conversation with its own system prompt, tools and context window. The main agent delegates a bounded task, receives the result, and keeps its own context clean. Perfect for security review, large-file analysis or research that would otherwise pollute the main session.',
      ],
    },
    { kind: 'prompt', promptId: 'security-subagent' },
    { kind: 'diagram', name: 'subagents', caption: 'Subagents return conclusions, not raw context.' },
    {
      kind: 'prose',
      title: 'MCP — Model Context Protocol',
      text: [
        'MCP is the open standard for connecting AI to external tools and data. In Claude Code, an MCP server can expose documentation, issue trackers, databases or internal APIs as tools the agent can call.',
      ],
    },
    { kind: 'prompt', promptId: 'context7-mcp' },
    {
      kind: 'bullets',
      title: 'Ecosystem items to mention (29:00–33:00)',
      items: [
        'Skills — package a procedure once, reuse in every session (see Section 03 for the SKILL.md example).',
        'Hooks — deterministic automation: run the linter after every edit, block dangerous commands.',
        'Permission modes — plan/read-only mode for exploration, acceptEdits for trusted folders.',
        'Claude Code on the web / GitHub integration — delegate issues from the browser or CI (mention only; availability varies).',
        'Official docs: code.claude.com/docs · MCP: modelcontextprotocol.io',
      ],
    },
    { kind: 'diagram', name: 'hooksLifecycle', caption: 'Hooks run deterministically around every tool call — guardrails, not suggestions.' },
    {
      kind: 'notes',
      text: ['Narration 29:00–33:00: subagents, MCP, skills and hooks — each with one concrete professional example.'],
    },
  ],
  's04-d': [
    {
      kind: 'prose',
      title: 'Context is the scarce resource',
      text: [
        'Every token the agent reads is cost, latency and attention. Context and token optimisation is what separates a demo from a sustainable professional workflow.',
      ],
    },
    {
      kind: 'table',
      title: 'Five optimisation techniques',
      headers: ['Technique', 'How it helps'],
      rows: [
        ['Scope the workspace', 'Run the agent inside the smallest folder that contains the task.'],
        ['Write CLAUDE.md once', 'Persistent instructions are cheaper than re-explaining every session.'],
        ['Use subagents for research', 'Large exploration happens in an isolated context; only the summary returns.'],
        ['Compact and restart', 'When a session drifts, summarise and start fresh rather than letting noise accumulate.'],
        ['Prefer targeted prompts', 'Ask for the file, the function, the test — not "explore the whole project".'],
      ],
    },
    { kind: 'prompt', promptId: 'context-optimised' },
    {
      kind: 'callout',
      text: 'Target relevant context and measure the results. Compaction and subagents do not guarantee lower total cost or better answers.',
    },
    {
      kind: 'notes',
      text: [
        'Narration 33:00–35:00: "The most expensive token is the one you did not need to send. Scope, persist, delegate, restart."',
        'Section 04 close: transition to Section 05 — from code to interface design.',
      ],
    },
  ],
};
