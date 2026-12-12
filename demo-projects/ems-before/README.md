# EMS — BEFORE (no search / no filters)

Django Employee Management System as it exists **before** the AI-assisted feature
work: the employee list page shows every row and nothing else.

## Run

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo     # optional demo data
python manage.py runserver
```

Open http://127.0.0.1:8000/ — you will see a plain table with no search box.

## Test

```bash
pytest
```

Expected: 3 passed (the suite proves the filters are *absent* — this is the
intentional starting state).

## Point of the demo

This is the starting state for the Section 04 "plan → implement → test → review"
workflow: the agent is asked to add search plus department/status filters.
