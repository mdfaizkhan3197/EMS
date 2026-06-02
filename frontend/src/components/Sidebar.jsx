import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  LogOut,
  CalendarDays,
  IndianRupee,
  X,
} from "lucide-react";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}

      <div
        className={`
          fixed top-0 left-0 z-50
          w-64 h-screen bg-slate-900 text-white
          transform transition-transform duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          md:translate-x-0
        `}
      >
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            EMS
          </h1>

          <button
            className="md:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          >
            <X size={22} />
          </button>
        </div>

        <nav className="p-4">
          <Link
            to="/dashboard"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800 mb-2"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/employees"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800 mb-2"
          >
            <Users size={20} />
            Employees
          </Link>

          <Link
            to="/departments"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800 mb-2"
          >
            <Building2 size={20} />
            Departments
          </Link>

          <Link
            to="/attendance"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800 mb-2"
          >
            <CalendarDays size={20} />
            Attendance
          </Link>

          <Link
            to="/leaves"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800 mb-2"
          >
            <CalendarDays size={20} />
            Leaves
          </Link>

          <Link
            to="/payroll"
            onClick={() =>
              setSidebarOpen(false)
            }
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-800"
          >
            <IndianRupee size={20} />
            Payroll
          </Link>

          <button
            onClick={logout}
            className="flex items-center gap-3 p-3 rounded hover:bg-red-600 w-full text-left mt-8"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;