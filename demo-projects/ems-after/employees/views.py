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
