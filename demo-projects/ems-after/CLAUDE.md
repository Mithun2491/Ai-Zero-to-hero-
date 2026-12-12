# CLAUDE.md — Employee Management System (EMS)

Guidance for Claude Code working in this repository.

## Project

Django 5 + SQLite employee directory for the fictional company **Northstar
Technologies**. Server-rendered list page with free-text search and
department/status filters, plus a read-only REST API.

## Commands

```bash
python manage.py runserver      # dev server on :8000
python manage.py seed_demo      # load 8 fictional employees
pytest                          # full suite (search page + API)
ruff check .                    # lint — must be clean
ruff check . --fix              # auto-fix safe issues
```

## Architecture

- `employees/models.py` — single `Employee` model (name, email, department,
  status, joined_on).
- `employees/views.py` — HTML list view; query params `q`, `department`, `status`.
- `employees/api_views.py` — DRF `ReadOnlyModelViewSet` mirroring the same
  filters; Token authentication; 10 rows per page.
- `config/settings.py` — DRF + authtoken appended by the API work.

## Conventions

- Python style is enforced by ruff (E, F, I, UP rules); the PostToolUse hook
  runs `ruff check` after every edit.
- Tests live in `tests/` and must pass before any change is merged.
- Sample data is fictional — never add real personal data.
- Keep the HTML page and the API filters behaviourally identical.

## Definition of done

1. `pytest` exits 0.
2. `ruff check .` reports no issues.
3. New behaviour is covered by at least one test.
