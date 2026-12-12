# EMS — AFTER (search + filters + REST API)

Reference implementation of the work added during the Section 04 demo:
free-text search over name/email, department and status filters, URL-encoded
state, a pytest suite, and — added in the follow-up workflow — a
token-authenticated, paginated read-only REST API.

## Run

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Open http://127.0.0.1:8000/?q=asha&department=Engineering and watch the table
and count update. API: `/api/employees/` (Token auth, see `docs/api-examples.md`).

## Test and lint

```bash
pytest              # expected: 12 passed
ruff check .        # expected: clean
```

## Agent configs

- `CLAUDE.md` / `AGENTS.md` — project instructions for coding agents.
- `.claude/settings.json` — PostToolUse hook runs `ruff check --fix`.
- `.claude/skills/code-review/SKILL.md`, `.claude/agents/security-reviewer.md`.
- `docs/EMS-104.md` — next feature request with acceptance criteria.
