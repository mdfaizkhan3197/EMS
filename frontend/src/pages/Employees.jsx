import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../api/axios";
import { useNavigate } from "react-router-dom";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchEmployees = async () => {
    try {
      const res = await axiosInstance.get("employees/");
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(`employees/${id}/`);

      setEmployees((prev) =>
        prev.filter((emp) => emp.id !== id)
      );

      alert("Employee deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete employee");
    }
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold">
            Employees
          </h1>

          <button
            onClick={() =>
              navigate("/employees/add")
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Employee
          </button>
        </div>

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border p-3 rounded-lg mb-6"
        />

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">
                  Name
                </th>
                <th className="p-4 text-left">
                  Email
                </th>
                <th className="p-4 text-left">
                  Phone
                </th>
                <th className="p-4 text-left">
                  Department
                </th>
                <th className="p-4 text-left">
                  Designation
                </th>
                <th className="p-4 text-left">
                  Salary
                </th>
                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="p-6 text-center"
                  >
                    Loading...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="p-6 text-center"
                  >
                    No Employees Found
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-4">
                      {emp.name}
                    </td>

                    <td className="p-4">
                      {emp.email}
                    </td>

                    <td className="p-4">
                      {emp.phone}
                    </td>

                    <td className="p-4">
                      {emp.department_name}
                    </td>

                    <td className="p-4">
                      {emp.designation}
                    </td>

                    <td className="p-4">
                      ₹{emp.salary}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            navigate(
                              `/employees/edit/${emp.id}`
                            )
                          }
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteEmployee(emp.id)
                          }
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

export default Employees;