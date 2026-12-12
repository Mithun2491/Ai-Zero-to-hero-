---
name: code-review
description: Review Django/DRF changes in this repository for correctness, security and test coverage before merging.
---

# Code review skill

Use when asked to review a diff, PR or staged change in this repo.

## Checklist

1. **Correctness** — does the change match the stated acceptance criteria in
   the related `docs/EMS-xxx.md`?
2. **Parity** — if filter/query behaviour changes in `views.py`, does
   `api_views.py` change the same way (and vice versa)?
3. **Security** — no secrets committed, no real personal data, API stays
   `IsAuthenticated`, no shell=True or raw SQL with string interpolation.
4. **Tests** — every behaviour change has a test in `tests/`; tests name the
   behaviour, not the implementation.
5. **Lint** — `ruff check .` is clean.
6. **Scope** — no unrelated files in the diff; migrations only when the model
   actually changed.

## Output format

List findings as `severity | file:line | issue | suggested fix`. If there are
no findings, say "No issues found" and list what you checked.
