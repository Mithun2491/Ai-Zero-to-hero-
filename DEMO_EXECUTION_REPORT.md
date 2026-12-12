# Demo execution report — implementation in progress

## Master task demo 25 — deterministic agent workflow

- Files: `demonstrations/25-agent-workflow/agent.py`, `input/tasks.json`, `prompt.md`, `README.md`, `test_agent.py`, generated `output/execution.json`.
- `python agent.py`: exit 0; selected the local `list_open_tasks` tool and returned fictional tasks NS-101 and NS-103, with status `complete`.
- `python -m unittest -v`: 1 test passed, covering filtering, unsupported objectives and step limit.
- No AI model or external service was used. The optional prompt requires an assistant and manual execution. Packaging and app connection remain outstanding.

## Demo 13 — scheduled research briefing (local simulation)

- Files: `demonstrations/13-scheduled-research/research.py`, `config.json`, `input/articles.json`, `prompt.md`, `README.md`, `test_research.py`, and generated `output/briefing.md` and `output/run.log`.
- Executed: `python research.py --dry-run` — exit 0; displayed 2 unique fictional records and wrote no files.
- Executed: `python -m unittest -v` — 1 test passed, checking duplicate IDs and invalid records.
- Executed: `python research.py` — exit 0; wrote briefing with 2 unique records.
- No external account or API is required for the local script. It does not perform live research or use AI. The optional AI-review prompt requires an authenticated external assistant and must be run by the presenter.
- Manual recording steps: run the dry run and normal command, inspect the Markdown and log, then explain the example cron/Task Scheduler setup. No schedule was created.
- Remaining: package and connect the demo to an appropriate supplementary page without assigning an unapproved curriculum timestamp; verify scheduler execution separately if actually scheduled.

## Remaining demonstrations

Demos 01–12 and 14 have not been completed under the new per-folder specification in this session. Existing assets and the before/after EMS projects may be reused after checking their actual contents and tests. See `DEMO_AUDIT.md` for known mismatches; do not treat its existing status as proof of the new specification.
