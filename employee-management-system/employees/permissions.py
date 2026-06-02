from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            hasattr(request.user, "employee") and
            request.user.employee.role == "Admin"
        )


class IsHR(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            hasattr(request.user, "employee") and
            request.user.employee.role == "HR"
        )


class IsEmployee(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            hasattr(request.user, "employee") and
            request.user.employee.role == "Employee"
        )


class IsAdminOrHR(BasePermission):
    def has_permission(self, request, view):
        try:
            print(
                request.user.username,
                request.user.employee.role
            )

            return (
                request.user.employee.role
                in ["Admin", "HR"]
            )

        except Exception as e:
            print(e)
            return False