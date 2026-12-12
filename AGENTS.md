# AGENTS.md — AI Masterclass Recording Workspace

Project instructions and non-negotiable requirements. Read this file at the start of every session.

## What this project is

A **private instructor recording workspace** for a 60-minute introductory Generative AI / Agentic AI
masterclass aimed at working IT professionals across departments (UI/UX, frontend, backend, QA, DevOps,
data, security, BA, PM, support). It is **not** a public LMS, course-selling page, or marketing site.

Primary objective: demonstrate how professionals can integrate AI into daily work, then encourage the
audience to pursue the full AI Engineering & Agentic Development programme.

## Source of truth

1. `Documents/ChatGPT_News-Article-Clippings_20261211-2132.pdf` — the exported supporting conversation
   (teaching content, prompts, demos, master prompt).
2. `CURRICULUM.md` — the exact extracted curriculum. Authoritative for headings, topics, subtopics,
   order and timestamps.

Non-negotiable rules:

- Never rename, rewrite, remove or invent original curriculum headings, topics, subtopics or
  approved timestamps.
- Missing source content is marked `PENDING — awaiting source`. Never silently fill it.
- Earlier draft schedules found in the supporting export are NOT the authoritative curriculum.
- If supporting material conflicts with CURRICULUM.md, CURRICULUM.md wins; report the conflict.
- Technical terminology from the source is preserved exactly.

## Tool decisions

- Cowork demonstrations are replaced with **Codex professional workflows**.
- Claude Desktop and Claude Code demonstrations remain (required by the curriculum headings).
  The curriculum headings are never renamed because of this implementation decision.
- Use existing subscriptions and free tools. No paid backend, no API required to run the app.

## Demo demonstration standards

Every practical demonstration includes, where applicable:

1. Business or professional use case
2. Required input files
3. Exact copyable prompt
4. Step-by-step execution instructions
5. Expected output
6. Verification steps
7. Presenter narration
8. Recording duration
9. Official reference links
10. Downloadable sample resources
11. Backup demonstration instructions

Label every result as **Executed** (actually produced in this repo) or **Illustrative**
(example output, not produced by running the tool). Never fabricate test results, statistics,
news, citations or benchmark numbers.

Keep most demonstrations accessible to non-developers.

## Visual design (approved — do not change)

- Headings: Georgia / Source Serif 4. Body: Inter. Code: JetBrains Mono.
- Background `#FAF9F6`, sidebar `#EFEEE9`, text `#242424`, secondary `#666666`,
  borders `#D8D7D2`, accent `#B56E50`.
- Presentation headings ~36–44px, body ~20–24px, generous line height.
- Forbidden: purple/blue AI gradients, glassmorphism, glowing elements, excessive rounded cards,
  unnecessary emojis, distracting animations, generic AI landing-page design, oversized decorative
  illustrations, unrelated dashboards.

## Recording workspace priorities

Fullscreen presentation mode, keyboard navigation, collapsible sidebar, instructor-notes toggle,
copyable prompts, downloadable demo files, before-and-after comparisons, technical architecture
diagrams, section/topic timestamps, overall recording progress.

## Technology stack

- React + TypeScript + Vite (local-first, static build).
- Python scripts for generating demonstration resources (python-docx, openpyxl, reportlab,
  python-pptx, pandas, Pillow, matplotlib).
- SVG + Mermaid for technical diagrams.
- Playwright for browser testing.
- Django + DRF + pytest + ruff for the demonstration repository (SQLite).

## Persistent project files

Maintain these across sessions; update `PROGRESS.md` at every phase boundary:

1. `AGENTS.md` — this file.
2. `CURRICULUM.md` — exact extracted curriculum.
3. `IMPLEMENTATION_PLAN.md` — phased plan with exit criteria.
4. `RESOURCE_MANIFEST.md` — every required demo resource (essential vs secondary).
5. `PROGRESS.md` — completed / pending / blocked tasks, test results, known issues.
6. `ACCEPTANCE_CRITERIA.md` — recording-readiness requirements.
7. `RECORDING_CHECKLIST.md` — 13-item source checklist + app-specific recording readiness.

## Session protocol

1. Read AGENTS.md, IMPLEMENTATION_PLAN.md, CURRICULUM.md, RESOURCE_MANIFEST.md, PROGRESS.md.
2. Inspect repository state.
3. Identify the current incomplete phase; continue from the last verified checkpoint.
4. Run relevant validation; update PROGRESS.md before ending the session.
5. Never modify the original source documents in `Documents/` or `images/`.

## Repository layout

```
ai-masterclass root (this folder)
├── src/                 React application
├── public/resources/    generated downloadable demo files
├── public/prompts/      prompt library
├── demo-projects/       Django demonstration repositories
├── scripts/             Python resource generators
├── tests/               Playwright tests
├── Documents/           original source PDF (read-only)
└── images/              original source images (read-only)
```
