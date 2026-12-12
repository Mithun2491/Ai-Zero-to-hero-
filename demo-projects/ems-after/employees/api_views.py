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
