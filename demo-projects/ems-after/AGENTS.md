# AGENTS.md — EMS repository instructions

For OpenCode / agent sessions working in this repository.

- Run `pytest` before and after every change; the suite must stay green.
- Run `ruff check .`; never commit lint errors.
- Read `CLAUDE.md` for architecture and conventions — it is the same project.
- The HTML list view and the `/api/employees/` endpoint share filter semantics
  (`q`, `department`, `status`); change both together and add tests for both.
- Sample data is fictional (Northstar Technologies). No real personal data.
- Feature requests are tracked in `docs/` as numbered EMS-xxx documents with
  acceptance criteria; implement only what the criteria state.
