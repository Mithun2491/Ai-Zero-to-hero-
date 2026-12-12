# ACCEPTANCE_CRITERIA.md — Recording readiness requirements

Derived from the source master prompt (§16) and the instructor's approved corrections.
The project is complete only when every item is met or explicitly documented as a limitation.

## 1. Curriculum integrity

- [x] Every original curriculum section present (02–06) with exact headings.
- [x] Every topic, subtopic and approved timestamp preserved verbatim.
- [x] Missing content (Section 01 heading, 47:00–51:00, 51:00–60:00, Section 02 raw
      screenshot list) marked `PENDING — awaiting source` — never invented.
- [x] Draft schedules from the source are not used as the curriculum.

## 2. Application function

- [x] Sidebar navigation reaches every section and subtopic with timestamps.
- [x] Previous/Next and keyboard navigation (←/→) work.
- [x] Fullscreen presentation mode works; 1920×1080 readable.
- [x] Collapsible sidebar works.
- [x] Instructor-notes toggle works (Presentation mode hides instructor-only content).
- [x] Overall recording progress indicator works.
- [x] Search across course content works.
- [x] All copy-prompt buttons copy the exact prompt text.
- [x] All download buttons point to real generated files that open successfully.
- [x] Before/after comparisons render.
- [x] Technical diagrams render correctly (SVG + Mermaid).
- [x] Interactive demos function; simulations are clearly labelled as simulations.
- [x] `npm run build` succeeds.

## 3. Content completeness

- [x] Every non-PENDING topic contains, where applicable: concept, technical explanation,
      real-world examples, demo block (use case, inputs, exact prompt, steps, expected output,
      verification, narration, duration, official references, downloads, backup).
- [x] Cowork demonstrations replaced by Codex professional workflows (headings unchanged).
- [x] Demonstrations accessible to non-developers across departments.
- [x] Executed vs Illustrative labels present on all outputs.
- [x] No fabricated news, statistics, citations, test results or benchmark numbers.

## 4. Resources

- [x] Every essential (E-tier) resource in RESOURCE_MANIFEST.md generated, valid, non-empty.
- [x] DOCX/XLSX/PPTX are real editable files; PDFs valid; CSVs parse.
- [x] `all-demo-resources.zip` exists and passes integrity check.
- [x] Django demonstration repository runs; automated tests executed and passing.
- [x] Reference implementation with search/filter present; tests passing.
- [x] Ruff lint clean in demo repositories.

## 5. Testing

- [x] Playwright suite passes (navigation, copy, downloads, fullscreen, shortcuts, search).
- [x] Django + pytest suite passes (before and after repositories).
- [x] Production build succeeds.

## 6. Documentation

- [x] All six persistent project files maintained and current.
- [x] PROGRESS.md contains phase-boundary reports with test results and known issues.
- [x] Recording preparation checklist available (13 items from source + app-specific items).
- [x] Remaining PENDING curriculum gaps documented in the final report.

## 7. Design compliance

- [x] Approved palette and typography exactly.
- [x] No purple/blue AI gradients, glassmorphism, glowing elements, excessive rounded cards,
      unnecessary emojis, distracting animations, generic AI landing-page design.
- [x] No unrelated dashboards or unnecessary features.

## Verification evidence (final audit)

| Area | Command | Result |
|---|---|---|
| Curriculum / content | `node scripts/run_content_check.mjs` | PASS — 32 topics, 209 blocks, 4 PENDING, 0 errors |
| UI | `npx playwright test` | **18/18 PASS** |
| Demo repositories | `python scripts/build_demo_projects.py` | ems-before 3 passed, ems-after 12 passed, ruff clean |
| Resources | `python scripts/validate_resources.py` | 54 files VERIFIED |
| Production build | `npm run build` | PASS |
| Presentation previews | `node scripts/capture_screenshots.mjs` | 8 × 1920×1080 PNGs in `docs/recording-previews/` |

Known limitations (documented, non-blocking): curriculum PENDING gaps (Section 01 heading,
47:00–51:00, 51:00–60:00, Section 02 screenshot list) await source; four human-action items
in `RECORDING_CHECKLIST.md` (git branch, screenshot review, source re-check, final delivery).
