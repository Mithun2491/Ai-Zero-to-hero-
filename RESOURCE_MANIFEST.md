# RESOURCE_MANIFEST.md — Demonstration resource manifest

Fictional company for all sample data: **Northstar Technologies** (entirely fictional).
Every file listed here must exist as a real, openable file under `public/resources/`
(or `public/prompts/` for prompt files) unless status says PENDING.

Legend: **E** = essential (Phase 4 first), **S** = secondary (Phase 4 later),
status: `planned` → `generated` → `verified`.

Verification: `python scripts/validate_resources.py` opens every generated file with its
real reader (PDF header, OPC/ZIP + openpyxl, Pillow, XML parse, CRC test) — currently
**54 files verified**. In-app simulations and demo-repo Phase 5 artifacts are tracked
separately and do not appear as files.

---

## A. Professional documents

| Tier | File | Type | Used by | Status |
|---|---|---|---|---|
| E | Employee_Handbook.pdf | PDF | Grounded prompting demo, PDF analysis | verified |
| E | Employee_Management_Requirements.docx | DOCX | Document analysis, Codex workflow | verified |
| E | Meeting_Transcript.txt | TXT | Meeting → Word/Excel/email workflow | verified |
| E | Weekly_Status_Report.docx | DOCX | Codex end-to-end workflow output reference | verified |
| E | Client_Requirement_Email.txt | TXT | Email drafting demo | verified |
| S | Company_Profile.pdf | PDF | Extra grounded-analysis example | verified |
| S | Software_Requirements_Specification.docx | DOCX | Claude Desktop Artifact demo | verified |
| S | Project_Proposal.docx | DOCX | Document creation demo | verified |
| S | Meeting_Notes.docx | DOCX | Minutes extraction demo | verified |
| S | Sample_Business_Email.txt | TXT | Email drafting practice | verified |
| S | Sample_Invoice.pdf | PDF | Multimodal extraction demo | verified |
| S | Expense_Receipts.pdf | PDF | Expense categorisation demo | verified |
| S | Fictional_Developer_Resume.pdf | PDF | Job Application Assistant project | verified |
| S | Python_Developer_Job_Description.pdf | PDF | Job Application Assistant project | verified |

## B. Spreadsheets

| Tier | File | Type | Used by | Status |
|---|---|---|---|---|
| E | Employee_Master.xlsx | XLSX | Excel formulas/charts demo, filtering | verified |
| E | Employee_Master.csv | CSV | CSV analysis demo | verified |
| E | Monthly_Sales_Data.xlsx | XLSX | Sales analysis → report → PPT workflow | verified |
| E | Project_Task_Tracker.xlsx | XLSX | Formulas, conditional formatting, charts | verified |
| E | Project_Tasks.csv | CSV | Codex workflow input | verified |
| E | Lead_Research_Template.xlsx | XLSX | Lead research agent demo output structure | verified |
| S | Expense_Tracker.xlsx | XLSX | Expense analysis | verified |
| S | Employee_Attendance.xlsx | XLSX | Data analysis practice | verified |
| S | Leave_Requests.xlsx | XLSX | Leave dashboard data | verified |
| S | QA_Test_Cases.xlsx | XLSX | QA Skill demo output | verified |
| S | Sales_Data_Cleaning_Issues.csv | CSV | Data cleaning demo (documented issues) | verified |

## C. Presentations

| Tier | File | Type | Used by | Status |
|---|---|---|---|---|
| E | Sample_Management_Presentation.pptx | PPTX | PowerPoint creation demo | verified |
| S | Weekly_Project_Review.pptx | PPTX | Cowork/Codex workflow output reference | verified |
| S | AI_Adoption_Report.pptx | PPTX | Industry adoption segment | verified |

## D. Images

| Tier | File | Type | Used by | Status |
|---|---|---|---|---|
| E | news-clipping-*.png (4 existing in images/) | PNG | Section 01 supporting evidence (with attribution) | source-provided |
| E | infographic-*.png (8 existing in images/) | PNG | Section 02/03/04/05 visuals | source-provided |
| E | Employee_Leave_Management_Wireframe.svg/.png | SVG/PNG | Section 05 Part B | verified |
| E | UI_Design_Reference.png | PNG | Section 05 Part B | verified |
| E | sample-receipt-*.png | PNG | Expense demo (Pillow-generated) | verified |
| E | sample-invoice-image.png | PNG | Multimodal extraction demo | verified |
| S | handwritten-meeting-notes.png | PNG | Multimodal demo | verified |
| S | software-error-screenshot.png | PNG | Debugging demo (clearly labelled simulated) | verified |
| S | sample-business-chart.png | matplotlib | Excel/chart demo reference | verified |
| S | technical-architecture-diagram.svg | SVG | Section 04 | verified |

## E. Software development resources

| Tier | Artifact | Location | Status |
|---|---|---|---|
| E | Django EMS repository WITHOUT search/filter | `demo-projects/ems-before/` (ZIP: `public/demo-projects/ems-before.zip`; pytest 3/3 green) | generated |
| E | Django EMS reference implementation WITH search/filter | `demo-projects/ems-after/` (ZIP: `public/demo-projects/ems-after.zip`; pytest 12/12 green, ruff clean) | generated |
| E | CLAUDE.md | inside `demo-projects/ems-after/` | generated |
| E | AGENTS.md (repo-level, for OpenCode) | inside `demo-projects/ems-after/` | generated |
| E | `.claude/settings.json` (PostToolUse ruff hook) | inside `demo-projects/ems-after/` | generated |
| E | `.claude/skills/code-review/SKILL.md` | inside `demo-projects/ems-after/` | generated |
| E | `.claude/agents/security-reviewer.md` | inside `demo-projects/ems-after/` | generated |
| E | Feature request EMS-104 + acceptance criteria | `demo-projects/ems-after/docs/EMS-104.md` | generated |
| E | Before/after API examples | `demo-projects/ems-after/docs/api-examples.md` | generated |
| S | Ruff config (`ruff.toml`) | inside `demo-projects/ems-after/` (lint gate runs in build script) | generated |

## F. UI/UX and vibe coding resources

| Tier | File | Status |
|---|---|---|
| E | Employee_Leave_Management_Requirements.md | verified |
| E | Lovable_Initial_Prompt.txt | verified |
| E | Lovable_Component_Update_Prompt.txt | verified |
| E | Lovable_Design_Refinement_Prompt.txt | verified |
| E | Browser_Verification_Prompt.txt | verified |
| E | Local functional leave-dashboard prototype (in-app simulation) | generated — `leaveDashboard` component in Section 05 Part B |
| S | Antigravity objective + verification prompts | verified |

## G. AI agent and automation resources

| Tier | File | Status |
|---|---|---|
| E | Lead research prompt (copyable in app + .txt) | verified |
| E | Sample structured research output (fictional companies, XLSX) | verified |
| E | Sample outreach email (.txt) | verified |
| S | Agent workflow diagrams (SVG) | verified |
| S | Sample personal knowledge base notes (MD) | verified |

## H. Prompt library

| Tier | File | Status |
|---|---|---|
| E | `public/prompts/prompts.json` — every demo prompt with title, purpose, target app, inputs, expected output, steps, references, backup | verified |

## I. Bundles

| Tier | File | Status |
|---|---|---|
| E | `public/resources/all-demo-resources.zip` | verified |

---

## Priority mapping (approved demo workflows → resources)

1. Before-and-after prompt engineering → prompts.json, before/after components
2. PDF & document analysis → Employee_Handbook.pdf, SRS.docx
3. Word creation → Weekly_Status_Report.docx reference, docx generator
4. Excel creation/formulas/charts → Employee_Master.xlsx, Monthly_Sales_Data.xlsx, Project_Task_Tracker.xlsx
5. PowerPoint creation → Sample_Management_Presentation.pptx
6. Professional email drafting → Client_Requirement_Email.txt, Sample_Business_Email.txt
7. Research with source verification → Lead_Research_Template.xlsx + prompts
8. Codex end-to-end workflow → Meeting_Transcript.txt, Project_Tasks.csv, Monthly_Sales_Data.xlsx + output references
9. Plugins/connectors/skills/APIs/MCP → demo repo `.claude/` configs + MCP docs links
10. Personal AI assistants & recurring workflows → second-brain sample notes, daily-life prompt schedule
11. AI-assisted software development → demo-projects (both)
12. UI/UX prototyping & vibe coding → leave wireframe + Lovable prompts + in-app prototype
