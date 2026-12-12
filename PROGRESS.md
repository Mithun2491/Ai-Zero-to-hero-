# PROGRESS.md — Phase progress log

Update at every phase boundary: completed tasks, test results, remaining tasks, known issues.

---

## Environment baseline (Phase 1)

- OS: Windows 11 (win32), Python 3.12.10, Node v24.18.0, npm 11.5.2, git 2.56.1.
- Playwright 1.63.0 available; Django 5.0.6 installed.
- Present: python-docx 1.2.0, openpyxl 3.1.5, pandas 2.3.3, Pillow 10.4.0, pytest 8.3.5.
- MISSING at baseline: reportlab, python-pptx, matplotlib → to install in Phase 4.
- Source read: `Documents/ChatGPT_News-Article-Clippings_20261211-2132.pdf` (146 pages),
  `images/` (15 files: 4 news clippings, 8 infographics, 2 duplicate clippings/infographics,
  1 SVG workspace mockup).

---

## Phase 1 — Content extraction — COMPLETED

Completed:

- [x] Read full source PDF (146 pages) and all images.
- [x] AGENTS.md created.
- [x] CURRICULUM.md created (sections 02–06 verbatim; gaps PENDING).
- [x] IMPLEMENTATION_PLAN.md created.
- [x] RESOURCE_MANIFEST.md created (essential vs secondary tiers).
- [x] ACCEPTANCE_CRITERIA.md created.
- [x] PROGRESS.md phase-1 sign-off.

Known issues / gaps:

- PENDING curriculum: Section 01 heading (00:00–05:00), Section 06 47:00–51:00,
  51:00–60:00, Section 02 raw screenshot topic list.
- Original curriculum document (export references its pages 135–146) not provided.

Test results: none (Phase 1 is documentation only).

---

## Phase 2 — Presentation UI — COMPLETED

Completed:

- [x] Scaffold: package.json, tsconfig, vite.config.ts, index.html; `npm install`
      (react 18, mermaid, @playwright/test, js-tiktoken added for real tokenisation).
- [x] Design tokens in `src/styles.css` per AGENTS.md palette/typography (Georgia/Inter/JetBrains Mono,
      #FAF9F6 / #EFEEE9 / #242424 / #666666 / #D8D7D2 / #B56E50).
- [x] Data model: `src/data/types.ts`, `curriculum.ts` mirroring CURRICULUM.md, `prompts.ts`
      (39 prompts + promptMap), `content/content01–06.ts` for every curriculum node.
- [x] Components: Sidebar (sections/topics/timestamps, PENDING markers), TopicView with
      Content / Prompts / Notes tabs, BlockRenderer (prose, bullets, tables, callouts, pending,
      prompt cards, demo blocks, diagrams, images, interactive components), Diagrams (9 SVG),
      Interactive (real BPE tokenisation, context-window simulator, memory calculator,
      API cost calculator, before/after comparison), SearchDialog, ProgressBar.
- [x] Keyboard: ←/→ topic nav, F presentation/fullscreen, N instructor notes, B sidebar, / search, Esc.
- [x] Presentation mode styled for 1920×1080 recording (≥1600px media queries).
- [x] All 16 source images copied to `public/images/` with descriptive names (originals untouched)
      and placed in their teaching sections; generated `UI_Design_Reference.png`.
- [x] Downloads: demo projects packaged as `public/demo-projects/ems-before.zip` /
      `ems-after.zip`; every download link HEAD-checked at runtime (missing files degrade to a
      copyable path, none currently missing).
- [x] Playwright config with dual webServers (dev :5173 + production preview :4173).

Test results:

- `npm run build` — PASS (tsc + vite; tokenizer chunk code-split at 5.6 MB, lazy-loaded).
- `npx playwright test` — **12/12 PASS** (app load, full sidebar traversal incl. PENDING nodes,
  keyboard nav/notes/search, presentation + sidebar toggle, clipboard copy, tabs, real-tokenizer
  label + live counts, context/calculator inputs, before/after panes, all download links HTTP 200,
  resources on disk, production build serves + asset 200).
- Playwright browsers: installed `chromium_headless_shell-1259` for Playwright 1.66.

Known issues / remaining:

- Tailwind "content option" warning appears during build — comes from a transitive dependency,
  no tailwind config exists in this repo; harmless.
- PENDING curriculum nodes remain as designed (Section 01, 06 47:00–51:00, 51:00–60:00,
  Section 02 screenshot list).

---

## Phase 3 — Teaching content & diagrams — COMPLETED

Completed:

- [x] Content completeness checker `scripts/check_content.mjs` (esbuild-bundled run) enforces
      Phase 3 exit criteria: every non-PENDING topic has explanation blocks, every demo carries
      all 12 required DemoSpec fields with `executed`/`illustrative` status, every prompt
      reference resolves, every diagram/component/image block is known and complete.
- [x] Instructor notes added to s03-projects, s03-connectors, s03-skills, s03-cowork and all
      three PENDING topics (presenter handling instructions, no invented content).
- [x] 7 new SVG diagrams: hooks lifecycle, subagents, IDE vs agentic IDE, wireframe workflow,
      vibe coding, second brain, lead research flow — wired into s04-a/b/c, s05-b/c, s06-a/b.
- [x] Mermaid integration: `mermaid` renders 2 diagrams (`codexWorkflow` in s03-cowork,
      `featureLoop` in s04-b) through a safe async renderer with failure fallback.
- [x] Cowork demos confirmed replaced with Codex professional workflows (s03-cowork demo,
      `codexWorkflow` diagram); curriculum heading text preserved verbatim.

Test results:

- `node scripts/check_content.mjs` — PASS: 32 topics, 209 blocks, 19 prompt references,
  15 demos, 18 diagrams, 15 images, 28 notes, 4 pending. 0 errors, 0 warnings after
  pending-topic notes were added.
- `npm run build` — PASS.
- `npx playwright test` — **14/14 PASS** (previous 12 + SVG diagram rendering + Mermaid
  diagram rendering in Section 04 Part B).

Known issues / remaining:

- Mermaid chunk is in the main bundle (~970 KB built) — acceptable for a local-first app.
- PENDING nodes unchanged by design.

---

## Phase 4 — Demonstration resource generation — COMPLETED

Completed:

- [x] `scripts/generate_resources.py` extended with `build_image_resources()`:
      Employee_Leave_Management_Wireframe.svg + .png (Pillow, on-brand palette),
      sample-receipt-01/02/03.png, sample-invoice-image.png, handwritten-meeting-notes.png,
      software-error-screenshot.png (labelled SIMULATED on image), sample-business-chart.png
      (matplotlib, Northstar quarterly sales), technical-architecture-diagram.svg,
      Expense_Receipts.pdf (reportlab). All Northstar Technologies fictional data; fully
      reproducible (deterministic receipt numbers, no hash randomness).
- [x] `scripts/validate_resources.py` opens every generated file with its real reader
      (PDF header, OPC/ZIP integrity + openpyxl load, Pillow verify/load, SVG XML parse,
      full CRC test for zips, UTF-8 read, prompts.json structure) — **54 files VERIFIED**.
- [x] RESOURCE_MANIFEST.md statuses updated: all file-based rows → `verified`; demo repos →
      `generated` (paths corrected to `demo-projects/ems-before|ems-after`); Phase 5
      in-repo artifacts remain `planned`.
- [x] New resources wired into teaching content: s05-b demo (wireframe SVG/PNG +
      requirements MD + executed example image block), s02 multimodal demo (invoice image,
      invoice/receipt PDFs, handwritten notes, simulated error screenshot), s04-b demo
      (architecture SVG), s03 Excel demo (dashboard chart), s05-c demo (all Lovable
      prompt TXTs + requirements).

Test results:

- `python scripts/validate_resources.py` — PASS (54 files).
- `npm run build` — PASS.
- `npx playwright test` — **14/14 PASS**, including the download-link test which
  HTTP-checks every new resource link (all 200).

Known issues / remaining:

- In-app leave-dashboard simulation is a Phase 5 interactive component (manifest row
  stays `planned` until then).
- Demo-repo Phase 5 artifacts (CLAUDE.md, .claude/, EMS-104, ruff) still pending.

---

## Phase 5 — Functional software demonstrations — COMPLETED

Completed:

- [x] Demo repos extended via `scripts/build_demo_projects.py` (single source of truth —
      both repos are generated from constants, so nothing is hand-edited outside the script):
      - `ems-before`: smoke suite **3/3 green** proving the filters are intentionally absent
        (renders everyone; `?q=` ignored; no filter form in HTML).
      - `ems-after`: DRF layer added — `EmployeeViewSet` (read-only, mirrors `q`/`department`/
        `status` filter semantics), Token authentication, PageNumberPagination (10/page),
        5 new API tests → **12/12 green**; `ruff check .` **clean** (gate wired into the
        build script, so a lint error fails the build).
- [x] Agent files shipped inside `ems-after` (all zipped into `public/demo-projects/ems-after.zip`):
      `CLAUDE.md`, `AGENTS.md`, `.claude/settings.json` (PostToolUse ruff hook),
      `.claude/skills/code-review/SKILL.md`, `.claude/agents/security-reviewer.md`,
      `docs/EMS-104.md` (feature request + acceptance criteria),
      `docs/api-examples.md` (before/after curl walkthrough), `ruff.toml`.
- [x] Interactive in-app demos — all 7 from the plan now exist and are browser-tested:
      tokenisation (real o200k_base BPE), context-window visualiser, prompt before/after
      switcher, **model selector** (task → capability → recommendation, labelled teaching
      aid), **universal prompt builder** (role/context/task/format/constraints → live
      copyable prompt), **employee directory search/filter simulation** (20 fictional
      Northstar rows, SIMULATION badge), **leave-management dashboard simulation**
      (approve/reject updates cards/chips live, SIMULATION badge).
- [x] RESOURCE_MANIFEST.md updated: all Phase 5 rows → `generated`.

Test results:

- `python scripts/build_demo_projects.py` — PASS: ems-before 3 passed, ems-after 12 passed,
  `All checks passed!` (ruff), both ZIPs rebuilt (cache/db excluded).
- `python manage.py check` (ems-before) — no issues.
- `npm run build` — PASS.
- `npx playwright test` — **17/17 PASS** (+3 new: model selector & prompt builder,
  employee directory filtering, leave dashboard approve/reset).

Known issues / remaining:

- DRF emits upstream `pkg_resources`/`cgi` deprecation warnings (third-party, harmless).

---

## Phase 6 — Testing and recording readiness — COMPLETED

Completed:

- [x] Presentation-mode fix: instructor notes are now hidden in presentation mode
      (`useEffect` in `App.tsx` + `.presentation .notes { display: none; }` in `styles.css`),
      satisfying the acceptance rule "Presentation mode hides instructor-only content".
- [x] Test `presentation mode hides instructor notes` added (waits for the sidebar mount
      before firing keys to avoid a mount race).
- [x] `RECORDING_CHECKLIST.md` created — the 13-item recording checklist extracted from the
      source (pages 122–123) plus an app-specific readiness section and a keyboard-reference
      block for the recording day.
- [x] `scripts/capture_screenshots.mjs` — captures eight 1920×1080 presentation-mode
      screenshots (one per section + two demo topics) into `docs/recording-previews/`
      (EXIT=0, 8 files written); used to visually verify layout, typography and palette.
- [x] `ACCEPTANCE_CRITERIA.md` — every item audited and checked with evidence.
- [x] `AGENTS.md` persistent-file list updated to include `RECORDING_CHECKLIST.md`.

Test results (final battery):

- `npm run build` — PASS (built in ~29 s).
- `npx playwright test` — **18/18 PASS** (37.7 s), covering navigation, keyboard, fullscreen,
  sidebar collapse, notes toggle + presentation hiding, progress, search, copy buttons,
  download HTTP checks, before/after, diagrams (SVG + Mermaid), tokenisation, context window,
  memory/API calculators, model selector, prompt builder, directory filter, leave dashboard.
- `python scripts/build_demo_projects.py` — PASS: ems-before **3 passed**, ems-after
  **12 passed**, `All checks passed!` (ruff), ZIPs rebuilt.
- `python scripts/validate_resources.py` — **54 files VERIFIED**.
- `node scripts/check_content.mjs` — PASS: 32 topics, 209 blocks, 19 prompt refs, 15 demos,
  18 diagrams, 16 images, 31 notes, 4 PENDING, **0 errors**.

Remaining (documented limitations, not blockers):

- Curriculum PENDING gaps await source: Section 01 heading (00:00–05:00), Section 06
  47:00–51:00, 51:00–60:00 (Sections 07+), Section 02 raw screenshot topic list.
- Four recording-checklist items need human action: git branch, screenshots review,
  source PDF re-check, final delivery verification (see `RECORDING_CHECKLIST.md`).

---

## Takeover verification — 2026-12-12

- [x] Production build re-run successfully.
- [x] Generated resource validation re-run successfully: 54 files opened cleanly.
- [x] Repaired the content-check runner for Node 24: `node scripts/run_content_check.mjs`
  now bundles the TypeScript-backed checker via the existing esbuild dependency before execution.
- [x] Rebuilt and verified the Django demonstrations: ems-before pytest **3/3**;
  ems-after pytest **12/12**; Ruff clean.
- [x] Browser suite re-run outside the local-port sandbox restriction: Playwright **18/18** passed.
- [x] Refreshed all eight 1920×1080 presentation previews in `docs/recording-previews/` and
  visually spot-checked the Section 04 workflow view.

Known issue:

- A newly supplied redesign brief requests Geist Sans and a slate-blue visual system, which
  conflicts with the non-negotiable approved palette and Georgia-heading rule in `AGENTS.md`.
  No design changes were applied pending explicit instruction to supersede that rule.

---

## Teaching-experience enhancement — 2026-12-12

- [x] Expanded the authoritative Section 02 topic `Open-weight vs closed models` with an extended-reference
  comparison table, licensing distinctions, deployment architecture, hardware/memory considerations,
  IT-department scenarios, an interactive deployment planner, memory calculator, copyable professional
  prompt, presenter narration, verification steps and a downloadable handbook sample.
- [x] Preserved the source timestamp `06:20–06:50`; extended material is explicitly labelled and no longer
  inherits the section-level 4-minute/3-minute split in the topic header.
- [x] Added a Playwright test for the scenario picker, memory calculation, prompt and resource link.

## Recording layout revision — in progress

- Shared topic view now provides a short presentation overview, side-by-side visual where available, and an Extended Reference tab containing the complete existing blocks. Demonstrations remain in the presentation view.
- Production build and content validation pass after this change.
- Section 01: authoritative heading and topics remain pending; supporting content requires recording-layout review.
- Section 02: content exists; recording-layout and prompt/demo review remains.
- Section 03: productivity content exists; input/prompt/output connections need completion and verification.
- Section 04: coding content and demo repositories exist; connected workflow review remains.
- Section 05: UI/UX and prototype content exists; connected workflow review remains.
- Section 06: agent content exists through 47:00; workflow review remains; 47:00–51:00 awaits source.
- 51:00–60:00: authoritative curriculum awaits source.
- Remaining: image enlargement, full source audit, demo workflow and download verification, 1920×1080 and 1366×768 inspection, and complete Playwright rerun. The new shared presentation split has not yet been browser-validated and may require topic-specific adjustment.

## Recording workflow continuation — in progress

- Image blocks now have an expandable dialog with Escape support; topic navigation resets the selected tab.
- Added existing input/reference download links to the document, spreadsheet, delegated reporting and lead research demonstrations.
- Production build and content check pass; resource validator reports 54 files opened cleanly.
- Full Playwright run: 11 passed, 8 failed. Failures concern the renamed Presentation tab and interactive/comparison blocks now located in Extended Reference. Tests and recording workflows still require adjustment and rerun.
- Remaining: audit all source content and images, complete connected demonstrations, verify all prompts/downloads and image expansion, and inspect both requested viewport sizes. Do not treat earlier completion checkboxes as evidence for this revised layout.

## Browser test repair — 2026-12-12

- Investigated all eight failures: one was the renamed Presentation tab; seven expected components or comparison content before opening Extended Reference. Updated navigation in those tests while retaining their assertions.
- Added coverage for opening an image, closing it with Escape and resetting the selected tab when navigating.
- Complete Playwright run: **20 passed**. Content check: 32 topics, 220 blocks, 16 demos, 4 pending, 0 errors. Resource validator: 54 files opened cleanly.
- Source/image audit, complete demonstration workflow audit, recording checklist and both requested viewport inspections remain incomplete.

## Source and demonstration audit — resumed

- Identified two original PDFs in `Documents/`: the 146-page supporting conversation and 14-page programme roadmap. Complete reread and page-by-page source mapping are not yet complete.
- Found five existing prompting examples in `src/data/prompts.ts` that were not connected to a topic. Added the weak/improved, zero-shot, one-shot and few-shot examples to the existing Section 02 supporting content, with a concise technique explanation. Curriculum headings and timestamps are unchanged.
- Next: read both PDFs completely and inspect all 16 files in `images/`; create `CONTENT_AUDIT.md` with page-to-topic and image-to-topic mappings, flagging unavailable source text. Then audit every demo and create `DEMO_AUDIT.md` with exact prompts and validated inputs/outputs; inspect both viewport sizes and update the chronological checklist. Finally rerun build, content/resource checks and the full Playwright suite. The previous 20-pass run predates this change.

## Source audit — current checkpoint

- Read all 14 pages of the programme roadmap PDF and recorded page-level preliminary mappings in `CONTENT_AUDIT.md`.
- The roadmap proposes Section 01, Section 06 Parts C–D and Sections 07–08, conflicting with the approved gaps in `CURRICULUM.md`. Treat those pages as supporting proposal, not authoritative curriculum.
- Next unfinished item: read the 146-page supporting conversation page by page, compare each page to application content, then inspect and map all original images. The audit is not complete.

## Demonstration audit — current checkpoint

- Enumerated all 16 explicit demonstration blocks and recorded preliminary gaps in `DEMO_AUDIT.md`.
- Corrected the Codex sales workflow input description and link to match its actual sales prompt; corrected lead research steps and expected output to match its five-company XLSX prompt. Both are marked illustrative rather than implying a live AI run was executed.
- The audit remains incomplete: verify the actual contents and suitability of every input/reference output, fix the listed gaps, and audit prompt-only and interactive demonstrations. No claim of recording readiness is made.

## Two-viewport browser traversal

- Playwright traversed all 32 topic entries at 1920×1080 and 1366×768 and saved 64 screenshots under `docs/recording-previews/1920x1080/` and `1366x768/`.
- No horizontal overflow, failed visible image loads, or failed visible download HTTP requests were reported in that traversal. This did not test every reference-tab asset or every copy control.
- Representative screenshots exposed small diagrams in the constrained content column; widened the existing content area and made overview SVGs use their available width.
- Several demo pages still require substantial vertical scrolling (up to 4,039 px at 1366×768 in the pre-fix traversal). Their complete workflows are long; a further recording-flow change needs separate review. The saved screenshots predate the width fix.
- Repeated the 32-topic traversal at both sizes after the width fix and refreshed all 64 screenshots. No horizontal overflow, broken displayed images or failed visible download requests were reported. The complete Playwright suite passed: 20/20. The longest 1366×768 page still scrolls approximately 3,902 px; only representative screenshots were visually inspected, not every screenshot or every reference-tab link.

## Recording checklist and verification — 2026-12-12

- Added a chronological 00:00–60:00 cue sheet to `RECORDING_CHECKLIST.md`, retaining the original source checklist below it. It identifies prompt-card titles, applications, files, expected results, backup limitations and pending curriculum ranges.
- `npm run build`: PASS; existing Tailwind content and large-chunk warnings.
- `node scripts/run_content_check.mjs`: PASS — 32 topics, 226 blocks, 24 prompt references, 16 demos, 4 pending, 0 errors.
- `python scripts/validate_resources.py`: PASS — 54 files opened cleanly. This checks integrity, not whether every output matches its demonstration.
- `npx playwright test`: PASS — 20/20.
- Recording readiness is **not achieved**: approved Section 01 heading/subtopics, Section 06 47:00–51:00, 51:00–60:00, and Section 02 raw screenshot list remain pending. The separate roadmap proposes content but conflicts with the authoritative curriculum. Demo input/output mismatches and unverified backups remain in `DEMO_AUDIT.md`; recording-day authentication and a Git demo branch remain human actions.

## Visual redesign — in progress

- The latest user-provided redesign brief requests a white/slate sans-serif system, superseding the previous visual direction for this request. Updated shared CSS tokens and common surfaces without changing curriculum content.
- `npm run build`: PASS. `node scripts/run_content_check.mjs`: PASS. `npx playwright test`: **20/20 PASS**.
- Captured nine 1920×1080 presentation previews; visually inspected the LLM preview. It confirms the new heading font and background but reveals legacy brown/serif styling inside SVG diagrams and a visible sidebar in presentation mode.
- Redesign remains incomplete: the requested dashboard, specialized layouts, libraries, instructor console, presentation behavior, remaining legacy styling, computed-style audit and 1366×768 visual review have not been completed. Do not treat the passing tests as proof of visual completion.

## Executable demonstration priority — in progress

- Stopped UI redesign per latest request. Added `demonstrations/13-scheduled-research/` with an offline fictional data workflow, configuration, dry-run, logging, deduplication, scheduling instructions and a unit test.
- Actual checks: dry-run exit 0 (2 unique records); `python -m unittest -v` 1/1 pass; normal run exit 0 and generated briefing and log. See `DEMO_EXECUTION_REPORT.md`.
- Remaining: demos 01–12 and 14 under the requested folder structure, actual execution and verification, downloadable packaging and in-app connections. Demo 13 itself still needs packaging and app connection. The 47:00–51:00 curriculum gap remains pending; do not assign a new approved timestamp.

## Audience presentation separation — in progress

- Presentation mode now hides sidebar, topic tabs, instructor workflow blocks and non-presentation controls, and uses more space for the teaching visual. Entering presentation mode returns to the presentation tab.
- Build and content check passed before the final tab-reset adjustment; Playwright 20/20 passed before that adjustment. Revalidate after it.
- The requested full topic-by-topic teaching sequences and replacement visuals remain incomplete. Existing diagrams and images have not been individually reviewed or replaced in this phase; do not claim presentation readiness.

## Master task — executable agent checkpoint

- Added `demonstrations/25-agent-workflow/`: fictional task input, deterministic read-only tool loop, optional live-assistant prompt, instructions and test. `python agent.py` returned NS-101 and NS-103; `python -m unittest -v` passed 1 test. This is not a model-driven agent or a live AI result.
- Next: package and connect the local agent demo to Section 06 Part A, then continue the remaining 30-demo implementation and source audit. Other requested resources, visual work and final validation remain incomplete; see `DEMO_EXECUTION_REPORT.md` and `DEMO_AUDIT.md`.

## Document-led presentation frames — in progress

- Latest request stops theme work and prioritises source content and images. Presentation mode now exposes existing prose, bullet, table, callout, pending and source-image blocks as individual frames in their existing order, instead of cutting the first prose block to two paragraphs. Generated diagram blocks remain accessible in Extended Reference rather than being used as presentation frames.
- Frame buttons and arrow/Page keys move between frames within a topic. TypeScript and content validation pass. This is an initial mechanical sequence, not the requested manual editorial review; topic-level controls, demo integration, full source extraction, image-by-image mapping and visual testing remain incomplete.
- Original PDF files and `images/` remain unchanged. The 146-page source and all images still require a complete audit; see `CONTENT_AUDIT.md`. No claim that the document has been fully converted is justified.

---

## Sequential source conversion checklist

Text extracted and read on pages 1–146; image inspection, application comparison, composition, and browser verification remain pending on every page. A checked item requires all of those steps.

- [ ] Page 001: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 002: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 003: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 004: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 005: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 006: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 007: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 008: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 009: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 010: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 011: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 012: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 013: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 014: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 015: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 016: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 017: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 018: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 019: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 020: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 021: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 022: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 023: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 024: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 025: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 026: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 027: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 028: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 029: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 030: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 031: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 032: text and embedded curriculum screenshot inspected; visible Section 02 headings compared and screenshot restored; full corresponding frame-by-frame review pending
- [ ] Page 033: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 034: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 035: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 036: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 037: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 038: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 039: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 040: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 041: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 042: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 043: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 044: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 045: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 046: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 047: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 048: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 049: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 050: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 051: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 052: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 053: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 054: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 055: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 056: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 057: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 058: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 059: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 060: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 061: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 062: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 063: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 064: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 065: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 066: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 067: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 068: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 069: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 070: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 071: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 072: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 073: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 074: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 075: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 076: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 077: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 078: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 079: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 080: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 081: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 082: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 083: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 084: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 085: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 086: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 087: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 088: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 089: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 090: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 091: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 092: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 093: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 094: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 095: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 096: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 097: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 098: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 099: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 100: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 101: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 102: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 103: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 104: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 105: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 106: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 107: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 108: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 109: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 110: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 111: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 112: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 113: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 114: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 115: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 116: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 117: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 118: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 119: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 120: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 121: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 122: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 123: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 124: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 125: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 126: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 127: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 128: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 129: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 130: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 131: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 132: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 133: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 134: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 135: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 136: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 137: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 138: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 139: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 140: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 141: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 142: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 143: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 144: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 145: text read; visuals, comparison, implementation and browser review pending
- [ ] Page 146: text read; visuals, comparison, implementation and browser review pending

Next: inspect page 1 visuals and compare its content and associated frames; inspect source visuals and compare each page with the application. No page has completed the full conversion workflow.

- Partial comparison of pages 21–31: restored existing exact role, reasoning, grounded, multimodal, iterative, agentic and Codex workflow prompts to the relevant topic’s reference/prompt views, plus the missing multimodal, iterative and agentic definitions. The agentic CSV prompt requires a suitable sales CSV; existing suggested inputs did not match, so it is explicitly marked as needing preparation. These changes do not complete the page or frame audit.

- Pages 53–57 were also rendered and visually inspected: model-family logos, not textual teaching pages. Their app placement remains unchecked. Other source visuals remain unreviewed.
- After the partial prompting changes: `npm run build` passed (with existing Tailwind content and bundle-size warnings); `node scripts/run_content_check.mjs` passed. `npx playwright test` did not run: its configured web server could not start because port 5173 was already occupied. Presentation appearance and navigation were not verified.

- Test server configuration moved from occupied port 5173 to 5180; test execution is in progress. No unrelated process was stopped.

- Added fictional `Agentic_Sales_Input.csv` and a reproducible local reference generator. Executed it: six rows total INR 960,000 by both month and product; XLSX formulas, five-slide PPTX and unchanged input checked. The downloaded reference ZIP is explicitly labelled as prepared by script, not a live AI result. Connected both files and the source prompt to the corresponding topic workflow.

- Source text pass reached page 146. Thumbnail visual review has started for pages 1–24 and 53–57; visual-to-frame mapping, page-by-page comparison and browser inspection remain incomplete throughout. Added source-supported everyday examples and cross-department prerequisites to the supplementary introduction without inventing an authoritative Section 01 heading.
- Playwright: first run on port 5180 reached 19/20; the remaining assertion expected seven prompts before seven source prompts were restored. Updated that exact count to 14, then reran: 20/20 passed. The run required local-server access outside the sandbox. Tests are not a substitute for frame-by-frame visual review.

- Browser capture: 127 frames per viewport captured at 1920×1080 and 1366×768 in `source-review/`. Automated scroll detection flagged 43 viewport/frame combinations; this is a triage count, not a manual visual audit. Inspected the LLM introduction at both viewports: it has no accompanying illustration. Inspected one 1366 image frame: it overflowed; reduced the image height and recaptured, then made a further 50px adjustment because controls still reached the bottom. The final adjustment is not yet recaptured. Remaining frames, image placement and teaching order require individual review.
- Resource validation passed: 56 files opened, including the new CSV and ZIP. Content validation passed (32 topics, 17 demos, 4 pending). This verifies structure and file integrity, not complete source coverage or live AI execution.
- Next: recapture and inspect the final image-height change; triage all 43 flagged cases and manually compose frames with their matching source images and demonstrations. Continue source visual review from page 31 (pages 1–30 and 53–57 were reviewed at thumbnail scale), then review source pages 58–146. Compare every page against its actual frame before marking any item complete.

## Presentation repair — current session

- Split long tables and bullet lists into shorter ordered presentation frames, reset scroll on frame changes, and added compact demonstration frames with steps, downloads, prompt copy and separate expected-output / verification frames. The original full demonstration blocks remain available in the instructor view.
- Matched source-PDF images on page 14 (voice and support), page 15 (vehicles, warehousing, agriculture, manufacturing), page 110 (Antigravity) and page 114 (Lovable) to their explanations. The leave-management introduction now pairs with its prepared wireframe. Corrected two unverified claims in UI/UX and Lovable demonstration narration/verification. Source image audit is not complete.
- An intermediate capture after the table/list split flagged zero overflow cases, but later edits added more frames; a fresh capture and visual review are in progress. No page is yet marked complete.

- Found the original Section 02 heading screenshot embedded on source page 32. It confirms the seven visible topic names and model-family instruction, without individual topic timestamps. Corrected the prior missing-screenshot entry in CURRICULUM.md and restored the screenshot in the application. This does not resolve the missing Section 01, 47:00–51:00 or 51:00–60:00 curriculum.
- Corrected the weekly project-reporting demo to use its source prompt, meeting transcript, project tasks and requirements; linked the prepared report, tracker, presentation and fictional email. Corrected the model-capabilities demo to use a UI screenshot for its usability prompt. Removed unverified speed and token-cost claims.
- Captured 496 screens at 1920×1080 and 1366×768 with image decode waits; automated scroll checks reported zero flags. A prior complete contact-sheet pass was inspected at thumbnail scale at both sizes, and representative image-paired frames were inspected individually; this is not equivalent to full-size inspection of every final frame or a completed source-to-frame audit. The screenshot restoration and latest input correction occurred after that capture and still require recapture.

- Restored Section 02 screenshot inspected at 1920×1080 and 1366×768; it fits and expands. A subsequent spacing adjustment centres short frames without changing the current colours or fonts. Build passed after that adjustment; the 20/20 Playwright run preceded that last CSS-only change. User subsequently requested no further screenshots and asked to keep the presentation images.
- Remaining work: authoritative Section 01 headings and the 47:00–51:00 / 51:00–60:00 curriculum are unavailable in the current sources. Full-size manual review of every final frame and full source-to-frame verification are incomplete; thumbnails and automated overflow checks do not establish recording readiness.

## Recovered closing outline

- Replaced the single 51:00–60:00 placeholder with separate user-supplied Section 07 (51:00–55:00) and Section 08 (55:00–60:00) entries. Both are explicitly labelled recovered outlines awaiting original source verification; no subtopics were invented. The 16-hour cohort curriculum was not used.
- Production build and content validation passed. `node scripts/check_recovered_outline.mjs` passed against the running app, checking each title, timing, duration and verification label; no screenshots were taken.
- The original Section 01 headings and 47:00–51:00 content remain pending. Sections 07–08 still need original-source verification.

## Section 01 supplied by instructor

- Replaced the Section 01 pending placeholder with the user-supplied “The Shift to AI-Native Work” opening, exact 00:00–05:00 timing, teaching points, three workflow comparisons and opening hook. Existing industry examples remain optional supporting material. Updated CURRICULUM.md to identify the conversation as the source.
- Production build passed. Content validation passed with two existing warnings that Section 01 has no demonstration. A no-screenshot browser check verified the heading, timing, hook and workflow comparisons. The full Playwright suite was not rerun.
- The prior Section 06 task was stopped by the user while partially implemented; its resources and changes were not fully validated during this Section 01 task.

## Recording-friendly UI cleanup

- Added display-only title mappings and a shared audience-content filter; curriculum data and CURRICULUM.md remain unchanged. Added per-topic editable instructor and personal notes in localStorage, with save/cancel and non-overwriting JSON import/export. Recording Mode is persistent and hides notes, editing and internal indicators.
- Verified TypeScript via the production build, content validation, all-topic recording view at 1920×1080 and 1366×768, note save/reload/cancel/import/export, and the complete 22-test Playwright suite with screenshots disabled. Automated layout checks do not replace an individual visual design review of every frame.
- The recovered Section 07 and 08 content remains subject to original-source verification in the underlying curriculum.
