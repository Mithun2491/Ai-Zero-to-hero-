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
