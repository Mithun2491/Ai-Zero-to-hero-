# CURRICULUM.md — Authoritative Curriculum (exact extraction)

Source: `Documents/ChatGPT_News-Article-Clippings_20261211-2132.pdf` (ChatGPT export, 146 pages,
Dec 11, 2026) plus the curriculum text pasted by the instructor inside that export.

Rules (see AGENTS.md): headings, topics, subtopics, order and timestamps below are verbatim.
Draft schedules elsewhere in the export are NOT authoritative. `PENDING` marks source gaps and is
never to be filled by invention.

---

## Program overview

- Duration: 60 minutes (00:00–60:00).
- Audience: working IT professionals across departments.
- Section 01 was subsequently supplied directly by the instructor; sections 02–06 are in the
  supporting export, and later recovered outlines are labelled below.

---

## SECTION 01 — The Shift to AI-Native Work

**00:00–05:00 | 5 minutes**

Supplied directly by the instructor in this conversation.

What we speak about:

- How modern companies are integrating AI into everyday work.
- Traditional workflows vs AI-assisted workflows vs agentic workflows.
- How developers, testers, designers, analysts and managers can benefit.
- Why knowing ChatGPT alone is no longer enough.
- The difference between asking AI a question and delegating an entire task.

Traditional workflow: Research → Create → Review.
AI-assisted workflow: Human → AI helps → Human reviews.
Agentic workflow: Set goal → Agent works → Verify.

Opening hook: “Most professionals use AI to get answers. Today, I'm going to show you how to use
AI to actually complete work — from creating presentations and researching leads to developing
software and managing ongoing tasks.”

No lengthy AI history. Establish relevance and move forward.

---

## SECTION 02 — Understanding Modern AI Intelligence

**05:00–12:00 | 7 minutes**

Technical explanation: 4 minutes · Practical demonstration: 3 minutes

Topics (preserved from source response, which states it preserves the seven topics of the
instructor's screenshot):

1. What is an LLM?
2. General-purpose, reasoning, coding and multimodal models
3. Open-weight vs closed models
4. What tokens, context windows and model weights mean
5. Where AI models succeed and where they fail
6. Why different tasks require different models
7. How model pricing and usage limits work

Additional curriculum items present in the source for this section:

- Model comparison — introduction to modern AI model families: GPT (OpenAI), Claude (Anthropic),
  Gemini (Google), Grok (xAI), DeepSeek, Qwen (Alibaba), Llama (Meta).
- Practical demonstration — 3 minutes: Demo 1 Tokenisation (1 minute), Demo 2 Model capabilities
  (1 minute), Demo 3 Model comparison and pricing (1 minute).
- Final recording schedule within this section (from source): 05:00–05:40 What is an LLM? ·
  05:40–06:20 General-purpose, reasoning, coding and multimodal models · 06:20–06:50 Open-weight
  vs closed models · 06:50–07:40 Tokens, context windows and model weights · 07:40–08:10 Where AI
  models succeed and fail · 08:10–08:35 Why different tasks require different models ·
  08:35–09:00 Pricing, usage limits and model families · 09:00–10:00 Tokenisation demo ·
  10:00–11:00 Model capabilities demo · 11:00–12:00 Model comparison and pricing demo ·
  Total 7 minutes.

The original Section 02 screenshot is embedded on page 32 of the supporting export. Its visible
heading is “What we speak about — 4 minutes”; it confirms the seven topic names above and the
instruction to introduce GPT, Claude, Gemini, Grok, DeepSeek, Qwen and Llama without explaining
every individual model version. The screenshot does not provide individual topic timestamps.

---

## SECTION 03 — Claude Desktop & AI-Powered Professional Productivity

**12:00–20:00 | 8 minutes**

Technical explanation: 2 minutes · Practical demonstration: 6 minutes

Topics (verbatim from the curriculum text pasted by the instructor in the source):

1. What we speak about — 2 minutes
2. Claude Desktop and its ecosystem
3. Projects and persistent instructions
4. Connectors and connected applications
5. Artifacts and document generation
6. Skills and reusable workflows
7. Claude Cowork and delegated tasks, where available
8. Working with files and professional information securely

Demo schedule within this section (from source): 14:00–14:45 Open Claude Desktop and explain its
interface · 14:45–15:30 Show Job Application Assistant Project · 15:30–16:15 Show connected
applications and retrieve a document · 16:15–17:15 Demonstrate an Artifact or Excel generation ·
17:15–18:00 Show reusable Skill and its SKILL.md · 18:00–19:30 Demonstrate delegated workflow
using Cowork or Codex · 19:30–20:00 Review outputs, permissions and security · Total 6 minutes.

Implementation note (per instructor approval): Cowork demonstrations are executed as **Codex
professional workflows**. The curriculum heading "Claude Cowork and delegated tasks, where
available" is preserved unchanged.

---

## SECTION 04 — Claude Code & Intelligent Software Development

**20:00–35:00 | 15 minutes**

This is the signature technical demonstration. (Supporting note from source: keep it
understandable without making it superficial.)

### Part A — Setting up the AI development environment

**20:00–23:00 | 3 minutes**

- What Claude Code is.
- How to install and authenticate it.
- Opening an existing repository.
- Selecting a model.
- Giving the agent controlled access to project files.
- How Claude Code differs from Claude Desktop.
- OpenCode as an alternative with configurable model providers.

### Part B — Real software development workflow

**23:00–29:00 | 6 minutes**

One existing application, one small feature request: add search and filtering to an existing
employee management application.

Live development workflow:

1. Open an existing Git repository.
2. Ask Claude to understand the project architecture.
3. Provide a feature requirement.
4. Generate and approve an implementation plan.
5. Implement the feature following existing conventions.
6. Run tests, formatting and linting checks.
7. Review the changes using Git diff.

Briefly explain why real companies require coding standards, tests, code reviews and quality
checks.

### Part C — The Claude Code ecosystem

**29:00–33:00 | 4 minutes**

Concepts (simple explanation + example, as in source):

| Concept | Simple explanation | Example |
|---|---|---|
| CLAUDE.md | Project rulebook | Follow our coding standards |
| Skills | Reusable expertise | Review every code change |
| Hooks | Automatic lifecycle actions | Run a linter after editing |
| Agents | AI workers | Implement a feature |
| Subagents | Specialist workers | Review security independently |
| MCP | Connect AI to external tools | Access project documentation |
| Goals | Define the expected result | Implement a tested feature |
| Loops | Repeat work with feedback | Fix and retest within limits |

Live demonstration: show a prepared code-review skill and a hook that runs a formatting or
linting check.

### Part D — Context and token optimization

**33:00–35:00 | 2 minutes**

Reduce unnecessary token usage: relevant files instead of an entire codebase; persistent project
instructions; fresh sessions for unrelated tasks; compact context when appropriate; delegate
isolated tasks to subagents; smaller models for simpler tasks where supported; avoid uncontrolled
agent loops. Subagents and compaction are not guaranteed to reduce total cost.

Audience takeaway: AI coding is not simply writing a prompt. It's configuring an intelligent
development environment.

---

## SECTION 05 — Antigravity, UI/UX & Vibe Coding

**35:00–43:00 | 8 minutes**

### Part A — Google Antigravity

**35:00–38:00 | 3 minutes**

- Introduce the agent-oriented development environment.
- Show a prepared workflow involving: providing a development objective; reviewing the agent's
  plan; observing implementation; inspecting browser-based verification where supported;
  reviewing generated changes and evidence.
- Explain how an agent-oriented workspace differs from traditional IDE autocomplete.

### Part B — AI-assisted UI/UX

**38:00–40:00 | 2 minutes**

- Demo: requirement to wireframe.
- Give AI a simple product requirement: design an employee leave management dashboard with
  leave balance, pending requests, approval status and a leave application form.
- Show a generated wireframe using Figma or a suitable AI design tool.
- Explain information hierarchy, layout and user flow in simple terms.

### Part C — Vibe coding with Lovable

**40:00–43:00 | 3 minutes**

- Use the same wireframe or product requirement.
- Generate a functional prototype with Lovable.
- Show: prompt to interface; updating a component; changing the design; previewing the
  application; reviewing generated functionality.
- Briefly introduce v0 and similar tools.
- Important message: vibe coding is excellent for prototyping, but production software still
  requires architecture, security, testing and maintenance.

---

## SECTION 06 — AI Agents, Personal Assistants & Intelligent Automation

**43:00–51:00 | 8 minutes**

This should be the section where viewers discover that AI can do more than generate content.

### Part A — What is an AI agent?

**43:00–45:00 | 2 minutes**

- Explain the difference using a familiar example (chatbot vs AI agent table).
- Introduce personal agents, Grok, ChatGPT Dots, Claude Cowork, connected assistants and second
  brain systems.

### Part B — Lead research agent

**45:00–47:00 | 2 minutes**

- Lead research demonstration (research potential business leads → Excel workbook + outreach
  email draft).

### Part C — Scheduling and recurring AI tasks

**47:00–49:00 | 2 minutes**

Recovered outline — awaiting original curriculum verification. Supplied from the December 8
masterclass planning conversation; not claimed as a verbatim extract of the client-approved source.

- Scheduled AI tasks, recurring research, personal productivity assistants, cron jobs, and the
  difference between a scheduled script and an intelligent agent.
- Demonstration: recurring Python research or reporting task using cron.

### Part D — AI-assisted VPS management

**49:00–51:00 | 2 minutes**

Recovered outline — awaiting original curriculum verification. Supplied from the December 8
masterclass planning conversation; not claimed as a verbatim extract of the client-approved source.

- Restricted Linux VPS diagnostics: disk space, memory usage, running services and application health.
- Demonstration: read-only server diagnostics and AI-assisted diagnostic report generation.

---

## Section 07 — Trending GenAI Concepts You Should Know

**51:00–55:00 | 4 minutes**

Recovered outline — awaiting original source verification. The heading and timing were supplied
from previous masterclass planning conversations; approved subtopics have not been verified.

## Section 08 — From AI User to AI Engineer

**55:00–60:00 | 5 minutes**

Recovered outline — awaiting original source verification. The heading and timing were supplied
from previous masterclass planning conversations; approved subtopics have not been verified.

---

## Non-authoritative draft schedules (do NOT use as curriculum)

The supporting export contains three earlier draft timing proposals (e.g. 00–05/05–20/20–25…,
00–05/05–10/10–20…, and a "final recording schedule 20:00–47:00"). Per instructor instruction
these are NOT the authoritative curriculum and must never replace the section timestamps above.

---

## Source conflict log

| Item | Resolution |
|---|---|
| Draft schedules vs section timestamps | Section timestamps win (CURRICULUM.md authoritative) |
| "Claude Cowork" heading vs Codex substitution | Heading preserved; execution uses Codex workflows |
| News article date (ET hiring article shows Jul 26, 2026) | Clipping shown as captured; date noted honestly |
| Section 02 raw screenshot | Embedded on supporting export page 32; visible topic list checked against the list above |
