# Demonstration audit — in progress

The application contains 16 `demo` blocks. Prompt cards and interactive demonstrations also need individual review. A file being present is not proof that it is a suitable reference output.

| Section / demonstration | Input and prompt / tool | Output and verification | Status |
|---|---|---|---|
| 02 — Model deployment decision | Employee handbook; manual prompt; ChatGPT, Claude or Codex | On-page planner is a teaching aid, not a completed decision report | Incomplete: reference report missing |
| 02 — Tokenisation | Four examples are described but no input file; manual instruction; OpenAI Tokenizer | In-app tokenizer is backup; compare counts from chosen tokenizer | Incomplete: sample inputs not packaged |
| 02 — Model capabilities | Invoice image linked; general-purpose prompt; ChatGPT/Claude/Gemini | Steps mention separate reasoning and multimodal prompts but this demo exposes only the general prompt; image and expected UX critique do not match | Incomplete: align all prompts and outputs |
| 02 — Model comparison | No file required for live catalogue; manual instruction; OpenRouter | On-page model-family table is offline backup | Partial: prepared comparison output not checked |
| 03 — Job Application Assistant | Fictional resume and job description; `job-application-project`; Claude Projects | Comparison promised in notes; no downloadable reference linked | Incomplete: reference comparison missing |
| 03 — Google Drive connector | Requirements DOCX; `gdrive-connector`; Claude | Summary and source link expected; connector requires prior authentication | Incomplete: prepared summary missing |
| 03 — Word artifact | Meeting transcript is linked, but `artifact-srs` does not request its use; Claude | SRS DOCX linked; verify it corresponds to prompt and input | Incomplete: input/prompt mismatch |
| 03 — Excel artifact | Project tasks CSV is linked, but `artifact-excel` asks the tool to invent tasks; Claude/Codex | Tracker XLSX and chart linked; verify data and formulas against input | Incomplete: input/prompt mismatch |
| 03 — Interactive artifact | No input; manual prompt; Claude Artifact | In-app leave dashboard is a different simulation | Incomplete: matching reference artifact missing |
| 03 — QA Skill | No downloadable input skill linked; `qa-skill`; Claude | QA workbook linked; installed Skill required | Incomplete: package and validate skill input |
| 03 — Codex delegated sales reporting | Monthly sales XLSX; `codex-sales-workflow`; Codex | Existing Word, workbook, PPTX and email are linked but their consistency with sales data has not been verified | Incomplete: validate or prepare matching outputs |
| 04 — Open EMS repository | Before-repository ZIP; terminal command; Claude Code | Actual repository exists; claimed `CLAUDE.md` in before-repository needs verification | Incomplete: verify setup and reference narration |
| 04 — EMS search/filter | Before and after ZIPs; five preceding prompt cards; Claude Code | After-repository is reference; run tests and review diff | Partial: validate all five prompts and setup |
| 05 — Wireframe and UX critique | Requirements and wireframe linked; `wireframe-leave`; design tool | Prepared SVG/PNG linked; critique prompt exists separately | Partial: matching critique output not verified |
| 05 — Lovable leave app | Wireframe, requirements and prompt files; Lovable | In-app simulation is backup, not a complete Lovable reference app | Partial: verify steps against all three actual prompts |
| 06 — Lead research | Brief; `lead-research`; research-capable agent | Fictional reference XLSX and email linked; do not portray fictional records as verified leads | Partial: verify reference schema and labels |

Next: inspect the contents of each input and output, not merely their file formats; repair the mismatches above and document exact reference-output status. Then inspect prompt-only and simulation demonstrations and rerun build, content and resource checks.
