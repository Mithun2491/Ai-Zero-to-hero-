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
