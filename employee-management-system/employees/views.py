from django.db.models import Sum

from rest_framework import viewsets
from rest_framework.decorators import (
    api_view,
    permission_classes,
)
from rest_framework.permissions import (
    IsAuthenticated,
)
from rest_framework.response import Response

from .models import (
    Department,
    Employee,
    Attendance,
    Leave,
    Payroll,
)

from .serializers import (
    DepartmentSerializer,
    EmployeeSerializer,
    AttendanceSerializer,
    LeaveSerializer,
    PayrollSerializer,
)

from .permissions import (
    IsAdminOrHR,
)


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all().order_by("name")
    serializer_class = DepartmentSerializer
    permission_classes = [IsAdminOrHR]


class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by("-id")
    serializer_class = EmployeeSerializer
    permission_classes = [IsAdminOrHR]


class AttendanceViewSet(viewsets.ModelViewSet):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        role = self.request.user.employee.role

        if role in ["Admin", "HR"]:
            return Attendance.objects.all().order_by("-date")

        return Attendance.objects.filter(
            employee__user=self.request.user
        ).order_by("-date")

    def get_permissions(self):
        if self.action in [
            "create",
            "update",
            "partial_update",
            "destroy",
        ]:
            return [IsAdminOrHR()]

        return [IsAuthenticated()]
    
    def get_permissions(self):
        if self.request.method in ["POST", "PUT", "PATCH", "DELETE"]:
            return [IsAdminOrHR()]
        return [IsAuthenticated()]


class LeaveViewSet(viewsets.ModelViewSet):
    serializer_class = LeaveSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        role = self.request.user.employee.role

        if role in ["Admin", "HR"]:
            return Leave.objects.all().order_by("-id")

        return Leave.objects.filter(
            employee__user=self.request.user
        ).order_by("-id")

    def get_permissions(self):
        if self.action in [
            "update",
            "partial_update",
            "destroy",
        ]:
            return [IsAdminOrHR()]

        return [IsAuthenticated()]

    def perform_create(self, serializer):
        role = self.request.user.employee.role

        if role == "Employee":
            serializer.save(
                employee=self.request.user.employee
            )
        else:
            serializer.save()

    def get_permissions(self):
        if self.request.method in ["PUT", "PATCH", "DELETE"]:
            return [IsAdminOrHR()]
        return [IsAuthenticated()]


class PayrollViewSet(viewsets.ModelViewSet):
    queryset = Payroll.objects.all().order_by("-id")
    serializer_class = PayrollSerializer
    permission_classes = [IsAdminOrHR]


@api_view(["GET"])
@permission_classes([IsAdminOrHR])
def dashboard_stats(request):

    total_employees = Employee.objects.count()

    total_departments = Department.objects.count()

    total_salary = (
        Employee.objects.aggregate(
            total=Sum("salary")
        )["total"]
        or 0
    )

    pending_leaves = Leave.objects.filter(
        status="Pending"
    ).count()

    total_payroll = (
        Payroll.objects.aggregate(
            total=Sum("net_salary")
        )["total"]
        or 0
    )

    today_attendance = Attendance.objects.filter(
        status="Present"
    ).count()

    return Response({
        "total_employees": total_employees,
        "total_departments": total_departments,
        "total_salary": total_salary,
        "pending_leaves": pending_leaves,
        "total_payroll": total_payroll,
        "today_attendance": today_attendance,
    })