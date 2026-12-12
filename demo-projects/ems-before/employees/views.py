from django.shortcuts import render

from .models import Employee


def employee_list(request):
    """Show every employee. No search or filtering yet."""
    employees = Employee.objects.all()
    return render(request, "employees/list.html", {"employees": employees})
