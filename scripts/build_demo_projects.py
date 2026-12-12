"""Generate the EMS before/after demonstration repositories.

Run from the repository root:  python scripts/build_demo_projects.py

- demo-projects/ems-before : Django Employee Management System WITHOUT search/filter
- demo-projects/ems-after  : reference implementation WITH search, department/status
                             filters and a pytest suite

Both projects are then zipped into public/demo-projects/*.zip so the recording
workspace can offer them as working downloads in dev and production builds.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEMO = ROOT / "demo-projects"
PUBLIC_ZIP = ROOT / "public" / "demo-projects"

SETTINGS = '''\
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = "demo-only-not-for-production"
DEBUG = True
ALLOWED_HOSTS = ["*"]

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "employees",
]

MIDDLEWARE = [
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
'''

SETTINGS_AFTER_EXTRA = '''
# --- added by the AI-assisted workflow (DRF API layer) ---
INSTALLED_APPS += [
    "rest_framework",
    "rest_framework.authtoken",
]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.TokenAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 10,
}
'''

URLS = '''\
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("employees.urls")),
]
'''

URLS_AFTER = '''\
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("employees.api_urls")),
    path("", include("employees.urls")),
]
'''

MODEL = '''\
from django.db import models


class Employee(models.Model):
    class Department(models.TextChoices):
        ENGINEERING = "Engineering", "Engineering"
        QA = "QA", "QA"
        DESIGN = "Design", "Design"
        SUPPORT = "Support", "Support"
        SALES = "Sales", "Sales"

    class Status(models.TextChoices):
        ACTIVE = "Active", "Active"
        ON_LEAVE = "On leave", "On leave"
        INACTIVE = "Inactive", "Inactive"

    name = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=40, choices=Department.choices)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    joined_on = models.DateField()

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return f"{self.name} ({self.department})"
'''

ADMIN_PY = '''\
from django.contrib import admin

from .models import Employee

admin.site.register(Employee)
'''

VIEWS_BEFORE = '''\
from django.shortcuts import render

from .models import Employee


def employee_list(request):
    """Show every employee. No search or filtering yet."""
    employees = Employee.objects.all()
    return render(request, "employees/list.html", {"employees": employees})
'''

VIEWS_AFTER = '''\
from django.db.models import Q
from django.shortcuts import render

from .models import Employee


def employee_list(request):
    """Searchable, filterable employee list.

    Query parameters
    ----------------
    q          free-text search over name and email
    department exact department match (empty = all)
    status     exact status match (empty = all)
    """
    employees = Employee.objects.all()

    q = request.GET.get("q", "").strip()
    department = request.GET.get("department", "").strip()
    status = request.GET.get("status", "").strip()

    if q:
        employees = employees.filter(Q(name__icontains=q) | Q(email__icontains=q))
    if department:
        employees = employees.filter(department=department)
    if status:
        employees = employees.filter(status=status)

    context = {
        "employees": employees,
        "q": q,
        "selected_department": department,
        "selected_status": status,
        "departments": Employee.Department.choices,
        "statuses": Employee.Status.choices,
    }
    return render(request, "employees/list.html", context)
'''

TEMPLATE = '''\
{% load static %}
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Employee Management System</title>
  <style>
    body { font-family: Georgia, serif; background: #FAF9F6; color: #242424; margin: 0; }
    header { background: #EFEEE9; padding: 18px 28px; border-bottom: 1px solid #D8D7D2; }
    header h1 { margin: 0; font-size: 22px; }
    main { max-width: 960px; margin: 24px auto; padding: 0 20px; }
    table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #D8D7D2; }
    th, td { border-bottom: 1px solid #D8D7D2; padding: 9px 12px; text-align: left; font-size: 14px; }
    th { background: #EFEEE9; }
    .chip { padding: 2px 10px; border-radius: 10px; font-size: 12px; background: #F3E7E1; }
  </style>
</head>
<body>
  <header><h1>Employee Management System</h1></header>
  <main>
{% if employees %}
    <table>
      <thead>
        <tr><th>Name</th><th>Email</th><th>Department</th><th>Status</th><th>Joined</th></tr>
      </thead>
      <tbody>
      {% for e in employees %}
        <tr>
          <td>{{ e.name }}</td>
          <td>{{ e.email }}</td>
          <td>{{ e.department }}</td>
          <td><span class="chip">{{ e.status }}</span></td>
          <td>{{ e.joined_on }}</td>
        </tr>
      {% endfor %}
      </tbody>
    </table>
{% else %}
    <p>No employees found.</p>
{% endif %}
  </main>
</body>
</html>
'''

TEMPLATE_AFTER = '''\
{% load static %}
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Employee Management System</title>
  <style>
    body { font-family: Georgia, serif; background: #FAF9F6; color: #242424; margin: 0; }
    header { background: #EFEEE9; padding: 18px 28px; border-bottom: 1px solid #D8D7D2; }
    header h1 { margin: 0; font-size: 22px; }
    main { max-width: 960px; margin: 24px auto; padding: 0 20px; }
    form.filters { display: flex; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
    form.filters input, form.filters select { padding: 8px 10px; border: 1px solid #D8D7D2; border-radius: 6px; font-size: 14px; background: #fff; }
    form.filters button { padding: 8px 16px; background: #B56E50; color: #fff; border: 0; border-radius: 6px; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #D8D7D2; }
    th, td { border-bottom: 1px solid #D8D7D2; padding: 9px 12px; text-align: left; font-size: 14px; }
    th { background: #EFEEE9; }
    .chip { padding: 2px 10px; border-radius: 10px; font-size: 12px; background: #F3E7E1; }
    .count { font-size: 13px; color: #666; margin-bottom: 8px; }
  </style>
</head>
<body>
  <header><h1>Employee Management System</h1></header>
  <main>
    <form class="filters" method="get" action="">
      <input type="text" name="q" value="{{ q }}" placeholder="Search name or email…">
      <select name="department">
        <option value="">All departments</option>
        {% for value, label in departments %}
        <option value="{{ value }}" {% if value == selected_department %}selected{% endif %}>{{ label }}</option>
        {% endfor %}
      </select>
      <select name="status">
        <option value="">All statuses</option>
        {% for value, label in statuses %}
        <option value="{{ value }}" {% if value == selected_status %}selected{% endif %}>{{ label }}</option>
        {% endfor %}
      </select>
      <button type="submit">Apply</button>
      <a href="{% url 'employee_list' %}" style="align-self:center;font-size:13px;">Reset</a>
    </form>
    <div class="count">{{ employees|length }} employee{{ employees|length|pluralize }}</div>
{% if employees %}
    <table>
      <thead>
        <tr><th>Name</th><th>Email</th><th>Department</th><th>Status</th><th>Joined</th></tr>
      </thead>
      <tbody>
      {% for e in employees %}
        <tr>
          <td>{{ e.name }}</td>
          <td>{{ e.email }}</td>
          <td>{{ e.department }}</td>
          <td><span class="chip">{{ e.status }}</span></td>
          <td>{{ e.joined_on }}</td>
        </tr>
      {% endfor %}
      </tbody>
    </table>
{% else %}
    <p>No employees match your filters.</p>
{% endif %}
  </main>
</body>
</html>
'''

TESTS = '''\
import datetime

import pytest
from django.urls import reverse

from employees.models import Employee


@pytest.fixture
def employees(db):
    return [
        Employee.objects.create(
            name="Asha Menon",
            email="asha@northstar.example",
            department="Engineering",
            status="Active",
            joined_on=datetime.date(2023, 4, 12),
        ),
        Employee.objects.create(
            name="Rahul Verma",
            email="rahul@northstar.example",
            department="QA",
            status="On leave",
            joined_on=datetime.date(2022, 11, 2),
        ),
        Employee.objects.create(
            name="Priya Nair",
            email="priya@northstar.example",
            department="Engineering",
            status="Active",
            joined_on=datetime.date(2024, 1, 22),
        ),
    ]


@pytest.mark.django_db
def test_list_shows_everyone(client, employees):
    response = client.get(reverse("employee_list"))
    assert response.status_code == 200
    assert response.context["employees"].count() == 3


@pytest.mark.django_db
def test_search_by_name(client, employees):
    response = client.get(reverse("employee_list"), {"q": "asha"})
    names = [e.name for e in response.context["employees"]]
    assert names == ["Asha Menon"]


@pytest.mark.django_db
def test_search_by_email(client, employees):
    response = client.get(reverse("employee_list"), {"q": "rahul@"})
    assert [e.name for e in response.context["employees"]] == ["Rahul Verma"]


@pytest.mark.django_db
def test_filter_by_department(client, employees):
    response = client.get(reverse("employee_list"), {"department": "Engineering"})
    assert response.context["employees"].count() == 2


@pytest.mark.django_db
def test_filter_by_status(client, employees):
    response = client.get(reverse("employee_list"), {"status": "On leave"})
    assert [e.name for e in response.context["employees"]] == ["Rahul Verma"]


@pytest.mark.django_db
def test_combined_filters(client, employees):
    response = client.get(
        reverse("employee_list"), {"department": "Engineering", "status": "Active", "q": "priya"}
    )
    assert [e.name for e in response.context["employees"]] == ["Priya Nair"]


@pytest.mark.django_db
def test_no_match_returns_empty(client, employees):
    response = client.get(reverse("employee_list"), {"q": "zzz-no-such-person"})
    assert response.context["employees"].count() == 0
'''

README_BEFORE = '''\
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
'''

README_AFTER = '''\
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
'''

SEED = '''\
from datetime import date

from django.core.management.base import BaseCommand

from employees.models import Employee

SEED = [
    ("Asha Menon", "asha@northstar.example", "Engineering", "Active", date(2023, 4, 12)),
    ("Rahul Verma", "rahul@northstar.example", "QA", "On leave", date(2022, 11, 2)),
    ("Priya Nair", "priya@northstar.example", "Engineering", "Active", date(2024, 1, 22)),
    ("Kabir Singh", "kabir@northstar.example", "Support", "Active", date(2021, 7, 30)),
    ("Meera Iyer", "meera@northstar.example", "Design", "Active", date(2023, 9, 5)),
    ("Joel Mathew", "joel@northstar.example", "Sales", "Inactive", date(2020, 2, 18)),
    ("Sara Khan", "sara@northstar.example", "QA", "Active", date(2024, 6, 1)),
    ("Dev Patel", "dev@northstar.example", "Engineering", "On leave", date(2022, 3, 14)),
]


class Command(BaseCommand):
    help = "Load the fictional Northstar Technologies demo employees."

    def handle(self, *args, **options):
        created = 0
        for name, email, dept, status, joined in SEED:
            _, was_created = Employee.objects.get_or_create(
                email=email,
                defaults={
                    "name": name,
                    "department": dept,
                    "status": status,
                    "joined_on": joined,
                },
            )
            created += int(was_created)
        self.stdout.write(self.style.SUCCESS(f"Seeded {created} employees."))
'''

PYTEST_INI = """\
[pytest]
DJANGO_SETTINGS_MODULE = config.settings
python_files = tests.py test_*.py
"""

TESTS_BEFORE = '''\
import datetime

import pytest
from django.urls import reverse

from employees.models import Employee


@pytest.fixture
def employees(db):
    return [
        Employee.objects.create(
            name="Asha Menon",
            email="asha@northstar.example",
            department="Engineering",
            status="Active",
            joined_on=datetime.date(2023, 4, 12),
        ),
        Employee.objects.create(
            name="Rahul Verma",
            email="rahul@northstar.example",
            department="QA",
            status="On leave",
            joined_on=datetime.date(2022, 11, 2),
        ),
    ]


@pytest.mark.django_db
def test_list_shows_everyone(client, employees):
    response = client.get(reverse("employee_list"))
    assert response.status_code == 200
    assert response.context["employees"].count() == 2


@pytest.mark.django_db
def test_before_state_has_no_filters(client, employees):
    """The BEFORE repo intentionally ships without search or filter UI."""
    response = client.get(reverse("employee_list"))
    content = response.content.decode()
    assert 'name="q"' not in content
    assert 'name="department"' not in content
    assert 'name="status"' not in content


@pytest.mark.django_db
def test_query_params_are_ignored(client, employees):
    """No filter logic yet — ?q=zzz still returns everyone."""
    response = client.get(reverse("employee_list"), {"q": "zzz-no-such-person"})
    assert response.context["employees"].count() == 2
'''

REQUIREMENTS = "Django>=5.0,<6.0\npytest>=8.0\npytest-django>=4.8\n"

REQUIREMENTS_AFTER = (
    "Django>=5.0,<6.0\n"
    "djangorestframework>=3.15\n"
    "pytest>=8.0\n"
    "pytest-django>=4.8\n"
    "ruff>=0.6\n"
)

# --------------------------------------------------------------------------
# Phase 5 additions — API layer, agent configs, docs (ems-after only)
# --------------------------------------------------------------------------

SERIALIZERS = '''\
from rest_framework import serializers

from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = ["id", "name", "email", "department", "status", "joined_on"]
'''

API_VIEWS = '''\
from django.db.models import Q
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Employee
from .serializers import EmployeeSerializer


class EmployeeViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only employee API.

    Query parameters
    ----------------
    q          free-text search over name and email
    department exact department match
    status     exact status match

    Authentication: Token (Authorization: Token <key>)
    Pagination: PageNumberPagination, 10 per page.
    """

    serializer_class = EmployeeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Employee.objects.all()
        q = self.request.query_params.get("q", "").strip()
        department = self.request.query_params.get("department", "").strip()
        status = self.request.query_params.get("status", "").strip()
        if q:
            queryset = queryset.filter(Q(name__icontains=q) | Q(email__icontains=q))
        if department:
            queryset = queryset.filter(department=department)
        if status:
            queryset = queryset.filter(status=status)
        return queryset
'''

API_URLS = '''\
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .api_views import EmployeeViewSet

router = DefaultRouter()
router.register("employees", EmployeeViewSet, basename="api-employee")

urlpatterns = [
    path("", include(router.urls)),
]
'''

API_TESTS = '''\
import datetime

import pytest
from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token
from rest_framework.test import APIClient

from employees.models import Employee


@pytest.fixture
def api_client(db):
    user = User.objects.create_user(username="demo", password="demo-pass-123")
    token = Token.objects.create(user=user)
    client = APIClient()
    client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
    return client


@pytest.fixture
def employees(db):
    return [
        Employee.objects.create(
            name="Asha Menon",
            email="asha@northstar.example",
            department="Engineering",
            status="Active",
            joined_on=datetime.date(2023, 4, 12),
        ),
        Employee.objects.create(
            name="Rahul Verma",
            email="rahul@northstar.example",
            department="QA",
            status="On leave",
            joined_on=datetime.date(2022, 11, 2),
        ),
        Employee.objects.create(
            name="Priya Nair",
            email="priya@northstar.example",
            department="Engineering",
            status="Active",
            joined_on=datetime.date(2024, 1, 22),
        ),
    ]


@pytest.mark.django_db
def test_api_requires_token(employees):
    response = APIClient().get("/api/employees/")
    assert response.status_code == 401


@pytest.mark.django_db
def test_api_lists_employees(api_client, employees):
    response = api_client.get("/api/employees/")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 3
    assert len(data["results"]) == 3


@pytest.mark.django_db
def test_api_search_filter(api_client, employees):
    response = api_client.get("/api/employees/", {"q": "asha"})
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 1
    assert data["results"][0]["name"] == "Asha Menon"


@pytest.mark.django_db
def test_api_department_filter(api_client, employees):
    response = api_client.get("/api/employees/", {"department": "QA"})
    data = response.json()
    assert data["count"] == 1
    assert data["results"][0]["name"] == "Rahul Verma"


@pytest.mark.django_db
def test_api_pagination_shape(api_client, employees):
    response = api_client.get("/api/employees/")
    data = response.json()
    assert set(data) == {"count", "next", "previous", "results"}
'''

CLAUDE_MD = '''\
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
'''

AGENTS_MD_REPO = '''\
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
'''

SETTINGS_JSON = '''\
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "ruff check --fix \\"$CLAUDE_FILE_PATHS\\" || ruff check \\"$CLAUDE_FILE_PATHS\\""
          }
        ]
      }
    ]
  }
}
'''

CODE_REVIEW_SKILL = '''\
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
'''

SECURITY_REVIEWER_AGENT = '''\
---
name: security-reviewer
description: Reviews diffs for security issues in the EMS repository — auth, input handling, secrets, dependency risk.
tools:
  - Read
  - Grep
  - Bash
model: inherit
---

# Security reviewer agent

You review changes in this Django/DRF repository with a security lens only.
You do not comment on style or architecture — ruff and the code-review skill
handle those.

## Scope

- Authentication and permission changes (`IsAuthenticated`, Token auth,
  session/CSRF handling).
- Input handling: query parameters reaching ORM filters or SQL.
- Secrets: keys, tokens, passwords in code, settings or migrations.
- File and path handling in management commands or uploads.
- New dependencies: known-risky packages, unpinned versions.

## Rules

- Read only; never modify files.
- Report each finding with severity (critical/high/medium/low), file:line,
  and a concrete fix.
- If nothing is found, state "No security findings" explicitly.
- Sample data is fictional; do not flag the Northstar demo data itself.
'''

EMS_104 = '''\
# EMS-104 — Export the filtered employee list to CSV

**Status:** open
**Requested for:** Section 04 demo follow-up ("what would you ask next?")
**Author:** fictional product owner, Northstar Technologies

## Problem

HR currently copies rows out of the employee page by hand whenever they need
to send a headcount list to finance. The API already serves the same data, but
there is no export path that respects the active filters.

## Proposal

Add a CSV export that honours the same query parameters as the list view
(`q`, `department`, `status`).

## Acceptance criteria

- [ ] `GET /export/employees.csv` returns `text/csv` with a UTF-8 BOM so Excel
      opens it correctly.
- [ ] Columns: `name, email, department, status, joined_on` (header row first).
- [ ] The same `q`, `department`, `status` filters apply as on `/`.
- [ ] Export respects the current authentication requirements of the app
      (session or logged-in user; no anonymous scrape).
- [ ] A test covers: header row, filtered row count, and content-type.
- [ ] `pytest` and `ruff check .` both pass.
- [ ] The HTML list view gains an "Export CSV" link that preserves the active
      filters in the href.

## Out of scope

- XLSX export, scheduled exports, per-department permissions.
'''

API_EXAMPLES = '''\
# Before / after — API examples

These are the exact calls used in the Section 04 recording. **Before** is the
repository state prior to the AI-assisted work; **after** is the reference
implementation.

## BEFORE — no API exists

```bash
curl -i http://127.0.0.1:8000/api/employees/
```

```http
HTTP/1.1 404 Not Found
```

Only the HTML page is available:

```bash
curl -s "http://127.0.0.1:8000/?q=asha" | grep -c "<tr>"
# 1  (the filtered table row)
```

## AFTER — token-authenticated, paginated API

Create a token once:

```bash
python manage.py shell -c \\
  "from django.contrib.auth.models import User; from rest_framework.authtoken.models import Token; \\
u, _ = User.objects.get_or_create(username='demo'); print(Token.objects.get_or_create(user=u)[0].key)"
```

List (10 per page):

```bash
curl -i -H "Authorization: Token <your-token>" \\
  http://127.0.0.1:8000/api/employees/
```

```http
HTTP/1.1 200 OK
{
  "count": 8,
  "next": null,
  "previous": null,
  "results": [
    {"id": 1, "name": "Asha Menon", "email": "asha@northstar.example",
     "department": "Engineering", "status": "Active", "joined_on": "2023-04-12"}
  ]
}
```

Filtered search — same semantics as the page:

```bash
curl -H "Authorization: Token <your-token>" \\
  "http://127.0.0.1:8000/api/employees/?q=asha&department=Engineering"
```

Without a token the API refuses:

```bash
curl -i http://127.0.0.1:8000/api/employees/
# HTTP/1.1 401 Unauthorized
```
'''

RUFF_TOML = '''\
line-length = 100
target-version = "py312"

[lint]
select = ["E", "F", "I", "UP"]
ignore = ["E501"]
'''


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8", newline="\n")


def scaffold(base: Path, *, after: bool) -> None:
    if base.exists():
        shutil.rmtree(base)

    write(base / "manage.py", '''\
#!/usr/bin/env python
import os
import sys


def main() -> None:
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    from django.core.management import execute_from_command_line

    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
''')
    write(base / "requirements.txt", REQUIREMENTS_AFTER if after else REQUIREMENTS)
    write(base / "pytest.ini", PYTEST_INI)
    write(base / "README.md", README_AFTER if after else README_BEFORE)

    write(base / "config" / "__init__.py", "")
    write(
        base / "config" / "settings.py",
        SETTINGS + SETTINGS_AFTER_EXTRA if after else SETTINGS,
    )
    write(base / "config" / "urls.py", URLS_AFTER if after else URLS)
    write(base / "config" / "wsgi.py", '''\
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()
''')
    write(base / "config" / "asgi.py", '''\
import os

from django.core.asgi import get_asgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_asgi_application()
''')

    write(base / "employees" / "__init__.py", "")
    write(base / "employees" / "apps.py", '''\
from django.apps import AppConfig


class EmployeesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "employees"
''')
    write(base / "employees" / "models.py", MODEL)
    write(base / "employees" / "admin.py", ADMIN_PY)
    write(base / "employees" / "views.py", VIEWS_AFTER if after else VIEWS_BEFORE)
    write(base / "employees" / "urls.py", '''\
from django.urls import path

from . import views

urlpatterns = [
    path("", views.employee_list, name="employee_list"),
]
''')
    write(base / "employees" / "migrations" / "__init__.py", "")
    write(base / "employees" / "management" / "__init__.py", "")
    write(base / "employees" / "management" / "commands" / "__init__.py", "")
    write(base / "employees" / "management" / "commands" / "seed_demo.py", SEED)
    write(
        base / "employees" / "templates" / "employees" / "list.html",
        TEMPLATE_AFTER if after else TEMPLATE,
    )

    if after:
        write(base / "employees" / "serializers.py", SERIALIZERS)
        write(base / "employees" / "api_views.py", API_VIEWS)
        write(base / "employees" / "api_urls.py", API_URLS)
        write(base / "tests" / "__init__.py", "")
        write(base / "tests" / "test_search.py", TESTS)
        write(base / "tests" / "test_api.py", API_TESTS)
        write(base / "CLAUDE.md", CLAUDE_MD)
        write(base / "AGENTS.md", AGENTS_MD_REPO)
        write(base / ".claude" / "settings.json", SETTINGS_JSON)
        write(base / ".claude" / "skills" / "code-review" / "SKILL.md", CODE_REVIEW_SKILL)
        write(base / ".claude" / "agents" / "security-reviewer.md", SECURITY_REVIEWER_AGENT)
        write(base / "docs" / "EMS-104.md", EMS_104)
        write(base / "docs" / "api-examples.md", API_EXAMPLES)
        write(base / "ruff.toml", RUFF_TOML)
    else:
        write(base / "tests" / "__init__.py", "")
        write(base / "tests" / "test_before.py", TESTS_BEFORE)


def make_zip(folder: Path, zip_path: Path) -> None:
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    if zip_path.exists():
        zip_path.unlink()
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for file in sorted(folder.rglob("*")):
            if (
                file.is_file()
                and file.name != "db.sqlite3"
                and not ({"__pycache__", ".pytest_cache", ".ruff_cache"} & set(file.parts))
            ):
                zf.write(file, file.relative_to(folder.parent))


def main() -> int:
    before = DEMO / "ems-before"
    after = DEMO / "ems-after"
    scaffold(before, after=False)
    scaffold(after, after=True)

    # migrate both so reviewers can run immediately; then remove local db from zips anyway
    for proj in (before, after):
        subprocess.run(
            [sys.executable, "manage.py", "makemigrations", "employees"],
            cwd=proj,
            check=True,
        )
        subprocess.run([sys.executable, "manage.py", "migrate", "--noinput"], cwd=proj, check=True)
        subprocess.run([sys.executable, "manage.py", "seed_demo"], cwd=proj, check=True)

    # run both test suites — they must pass before we ship
    for proj, label in ((before, "ems-before"), (after, "ems-after")):
        result = subprocess.run([sys.executable, "-m", "pytest", "-q"], cwd=proj, check=False)
        if result.returncode != 0:
            print(f"{label} test suite FAILED", file=sys.stderr)
            return result.returncode

    # lint gate — ruff must be clean on the reference implementation
    lint = subprocess.run(["ruff", "check", "."], cwd=after, check=False)
    if lint.returncode != 0:
        print("ems-after ruff check FAILED", file=sys.stderr)
        return lint.returncode

    make_zip(before, PUBLIC_ZIP / "ems-before.zip")
    make_zip(after, PUBLIC_ZIP / "ems-after.zip")
    print("Built:", before, "and", after)
    print("Zipped:", PUBLIC_ZIP / "ems-before.zip", PUBLIC_ZIP / "ems-after.zip")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
