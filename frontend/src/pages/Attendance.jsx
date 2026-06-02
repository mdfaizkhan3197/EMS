import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../api/axios";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    date: "",
    check_in: "",
    check_out: "",
    status: "Present",
  });

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axiosInstance.get("employees/");
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await axiosInstance.get("attendance/");
      setAttendance(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosInstance.post(
        "attendance/",
        formData
      );

      alert("Attendance Added");

      setFormData({
        employee: "",
        date: "",
        check_in: "",
        check_out: "",
        status: "Present",
      });

      fetchAttendance();
    } catch (error) {
      console.log(error);
      alert("Failed to add attendance");
    }
  };

  const deleteAttendance = async (id) => {
    const confirmDelete = window.confirm(
      "Delete Attendance?"
    );

    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(
        `attendance/${id}/`
      );

      fetchAttendance();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  const filteredAttendance =
    attendance.filter((item) =>
      item.employee_name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">
          Attendance
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow mb-6"
        >
          <div className="grid md:grid-cols-5 gap-4">
            <select
              name="employee"
              value={formData.employee}
              onChange={handleChange}
              className="border p-3 rounded"
              required
            >
              <option value="">
                Select Employee
              </option>

              {employees.map((emp) => (
                <option
                  key={emp.id}
                  value={emp.id}
                >
                  {emp.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="time"
              name="check_in"
              value={formData.check_in}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <input
              type="time"
              name="check_out"
              value={formData.check_out}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border p-3 rounded"
            >
              <option value="Present">
                Present
              </option>

              <option value="Absent">
                Absent
              </option>

              <option value="Leave">
                Leave
              </option>
            </select>
          </div>

          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Mark Attendance
          </button>
        </form>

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
                  Employee
                </th>
                <th className="p-4 text-left">
                  Date
                </th>
                <th className="p-4 text-left">
                  Check In
                </th>
                <th className="p-4 text-left">
                  Check Out
                </th>
                <th className="p-4 text-left">
                  Status
                </th>
                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="p-6 text-center"
                  >
                    No Attendance Found
                  </td>
                </tr>
              ) : (
                filteredAttendance.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t"
                  >
                    <td className="p-4">
                      {item.employee_name}
                    </td>

                    <td className="p-4">
                      {item.date}
                    </td>

                    <td className="p-4">
                      {item.check_in}
                    </td>

                    <td className="p-4">
                      {item.check_out}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          item.status === "Present"
                            ? "bg-green-500"
                            : item.status === "Absent"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          deleteAttendance(
                            item.id
                          )
                        }
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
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

export default Attendance;