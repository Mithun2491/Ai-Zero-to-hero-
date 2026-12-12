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
