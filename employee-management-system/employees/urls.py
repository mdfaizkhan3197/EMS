from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    EmployeeViewSet,
    DepartmentViewSet,
    AttendanceViewSet,
    LeaveViewSet,
    PayrollViewSet,
    dashboard_stats,
)

router = DefaultRouter()

router.register(
    r'employees',
    EmployeeViewSet
)

router.register(
    r'departments',
    DepartmentViewSet
)

router.register(
    r'attendance',
    AttendanceViewSet,
    basename='attendance'
)

router.register(
    r'leaves',
    LeaveViewSet,
    basename='leave'
)

router.register(
    r'payrolls',
    PayrollViewSet
)

urlpatterns = [
    path(
        "dashboard-stats/",
        dashboard_stats,
        name="dashboard-stats"
    ),
]

urlpatterns += router.urls