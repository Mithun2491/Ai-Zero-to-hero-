# IMPLEMENTATION_PLAN.md — Six-phase implementation plan

Approved by the instructor. Execute phases sequentially. Do not stop the implementation because
of pending curriculum sections — mark them PENDING and continue. Stop only for genuine technical
blockers or missing authoritative curriculum content that prevents a specific deliverable.

Update `PROGRESS.md` at every phase boundary with: completed tasks, test results, remaining
tasks, known issues.

**Status (final): all six phases COMPLETED** — see `PROGRESS.md` for phase reports and
`ACCEPTANCE_CRITERIA.md` for the verification evidence table.

---

## Phase 1 — Content extraction

Actions:

1. Read every source document (PDF, images, SVG).
2. Create the six persistent project files:
   AGENTS.md, CURRICULUM.md, IMPLEMENTATION_PLAN.md, RESOURCE_MANIFEST.md,
   PROGRESS.md, ACCEPTANCE_CRITERIA.md.
3. Extract the curriculum verbatim into CURRICULUM.md with PENDING markers for gaps.
4. Inventory all source images and their intended use.
5. Record environment findings (available/missing Python packages, node, playwright).

Exit criteria:

- All six files exist and are consistent with the source.
- Curriculum gaps are explicitly listed as PENDING.
- RESOURCE_MANIFEST.md distinguishes essential vs secondary resources.

## Phase 2 — Presentation UI

Actions:

1. Scaffold React + TypeScript + Vite app (`src/`).
2. Install dependencies (fonts via system stack or bundled webfonts, mermaid, playwright dev).
3. Implement design tokens exactly per AGENTS.md palette and typography.
4. Data-driven curriculum model (`src/data/curriculum.ts`) mirroring CURRICULUM.md.
5. Components: collapsible sidebar with sections/subtopics/timestamps, topic view with tabs,
   previous/next, keyboard navigation (←/→, F fullscreen, N instructor notes, / search),
   fullscreen presentation mode, overall progress indicator, search across content,
   instructor-notes toggle.
6. PromptCard component (copy button), ResourcePanel (download buttons pointing at real files),
   before/after comparison component.

Exit criteria:

- `npm run build` succeeds.
- Navigation reaches every curriculum node including PENDING placeholders.
- Presentation mode, keyboard shortcuts and instructor toggle work.

## Phase 3 — Teaching content and diagrams

Actions:

1. Populate every section/topic with: concept, technical explanation, real-world examples,
   demo block (use case, inputs, exact prompt, steps, expected output, verification, narration,
   duration, references, downloads, backup), instructor notes.
2. Replace Cowork demos with Codex professional workflow demos (headings unchanged).
3. Build SVG diagrams (LLM pipeline, tokenisation, context window, weights, model routing,
   prompt anatomy, agent architecture, MCP, Claude Desktop ecosystem, Claude Code architecture,
   hooks lifecycle, subagents, goal/loop, IDE vs agentic IDE, wireframe workflow, vibe coding,
   second brain, lead research flow) + Mermaid where suitable.
4. Prompt library data file with all copyable prompts.
5. Official reference links (Anthropic, OpenAI, Google, OpenCode, Lovable, Figma, MCP, Agent
   Skills) — only URLs present in the source or well-known official domains; verify where
   possible; never fabricate.

Exit criteria:

- Every non-PENDING curriculum topic has complete content blocks.
- All diagrams render.
- Every prompt has a working copy button.

## Phase 4 — Demo resource generation

Actions:

1. Install missing packages: reportlab, python-pptx, matplotlib.
2. Write `scripts/generate_resources.py` (+ focused sub-generators) producing real, editable
   files under `public/resources/` using the fictional company Northstar Technologies.
3. Essential tier first (wired to priority demos): core XLSX/CSV, DOCX, PDF, PPTX, images,
   prompts, leave-management assets, lead-research template.
4. Validate each generated file opens (python libraries re-open them; zip integrity check).
5. Secondary tier: remaining documents, extra spreadsheets, receipts images, full ZIP bundle.
6. Register every file in RESOURCE_MANIFEST.md with status.

Exit criteria:

- Every essential resource exists, is non-empty, re-opens with its library, and is reachable
  from a download button in the app.
- `public/resources/all-demo-resources.zip` exists.

## Phase 5 — Functional software demonstrations

Actions:

1. Build `demo-projects/employee-management/` Django + DRF + SQLite + pytest + ruff repo:
   Employee/Department models, serializers, employee listing API, token auth, pagination,
   seed data, README, requirements — WITHOUT search/filter (intentionally missing feature).
2. Build `demo-projects/employee-management-reference/` with the completed search/filter
   implementation + tests (both must pass).
3. Ship supporting agent files: CLAUDE.md, AGENTS.md, `.claude/settings.json` (ruff hook),
   `.claude/skills/code-review/SKILL.md`, `.claude/agents/security-reviewer.md`, feature
   request EMS-104, acceptance criteria, before/after API examples.
4. Interactive in-app demos: tokenisation visualiser, context-window visualiser, prompt
   before/after switcher, model selector, universal prompt builder, employee directory
   search/filter simulation, leave-management dashboard simulation — all labelled
   "simulation" where not connected to real backends.

Exit criteria:

- `pytest` passes in both repositories; `ruff check` clean.
- Interactive demos function in the browser.

## Phase 6 — Testing and recording readiness

Actions:

1. Playwright tests: sidebar navigation, topic rendering, copy buttons, download links
   resolve (HTTP 200), fullscreen mode, keyboard shortcuts, instructor toggle, search,
   1920×1080 presentation-mode screenshots.
2. `npm run build` production build check.
3. Run Django tests and ruff again; capture results.
4. Produce recording-readiness checklist output; update ACCEPTANCE_CRITERIA.md status and
   PROGRESS.md final report.
5. Document remaining PENDING curriculum gaps and any known issues.

Exit criteria:

- All automated tests pass; build succeeds.
- PROGRESS.md contains final phase-6 report with test results.
- Recording-readiness checklist delivered to the instructor.

---

## Change control

- Any request that conflicts with CURRICULUM.md or AGENTS.md design rules is rejected and
  reported.
- New features are only added if they serve recording readiness.
