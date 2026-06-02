import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../api/axios";
import {
  CalendarDays,
  Clock3,
  CheckCircle,
  XCircle,
} from "lucide-react";

function Leaves() {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    leave_type: "",
    start_date: "",
    end_date: "",
    reason: "",
  });

  useEffect(() => {
    fetchEmployees();
    fetchLeaves();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axiosInstance.get(
        "employees/"
      );
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await axiosInstance.get(
        "leaves/"
      );
      setLeaves(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosInstance.post(
        "leaves/",
        formData
      );

      alert("Leave Applied");

      setFormData({
        employee: "",
        leave_type: "",
        start_date: "",
        end_date: "",
        reason: "",
      });

      fetchLeaves();
    } catch (error) {
      console.log(error);
      alert("Failed");
    }
  };

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      const leave = leaves.find(
        (l) => l.id === id
      );

      await axiosInstance.put(
        `leaves/${id}/`,
        {
          ...leave,
          status,
        }
      );

      fetchLeaves();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteLeave = async (id) => {
    if (
      !window.confirm(
        "Delete Leave Request?"
      )
    )
      return;

    await axiosInstance.delete(
      `leaves/${id}/`
    );

    fetchLeaves();
  };

  const filteredLeaves =
    leaves.filter((leave) =>
      leave.employee_name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  const pendingCount = leaves.filter(
    (l) => l.status === "Pending"
  ).length;

  const approvedCount = leaves.filter(
    (l) => l.status === "Approved"
  ).length;

  const rejectedCount = leaves.filter(
    (l) => l.status === "Rejected"
  ).length;

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8">
          Leave Management
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex justify-between">
              <div>
                <p className="text-gray-500">
                  Pending
                </p>
                <h2 className="text-3xl font-bold">
                  {pendingCount}
                </h2>
              </div>
              <Clock3 size={32} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex justify-between">
              <div>
                <p className="text-gray-500">
                  Approved
                </p>
                <h2 className="text-3xl font-bold">
                  {approvedCount}
                </h2>
              </div>
              <CheckCircle size={32} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex justify-between">
              <div>
                <p className="text-gray-500">
                  Rejected
                </p>
                <h2 className="text-3xl font-bold">
                  {rejectedCount}
                </h2>
              </div>
              <XCircle size={32} />
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">
            Apply Leave
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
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
              type="text"
              name="leave_type"
              placeholder="Leave Type"
              value={formData.leave_type}
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <textarea
              name="reason"
              placeholder="Reason"
              value={formData.reason}
              onChange={handleChange}
              className="border p-3 rounded md:col-span-2"
              rows="3"
            />
          </div>

          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded">
            Apply Leave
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
                  Leave Type
                </th>
                <th className="p-4 text-left">
                  Start
                </th>
                <th className="p-4 text-left">
                  End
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
              {filteredLeaves.map(
                (leave) => (
                  <tr
                    key={leave.id}
                    className="border-t"
                  >
                    <td className="p-4">
                      {
                        leave.employee_name
                      }
                    </td>

                    <td className="p-4">
                      {
                        leave.leave_type
                      }
                    </td>

                    <td className="p-4">
                      {
                        leave.start_date
                      }
                    </td>

                    <td className="p-4">
                      {leave.end_date}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white ${
                          leave.status ===
                          "Approved"
                            ? "bg-green-500"
                            : leave.status ===
                              "Rejected"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                        }`}
                      >
                        {leave.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            updateStatus(
                              leave.id,
                              "Approved"
                            )
                          }
                          className="bg-green-600 text-white px-3 py-1 rounded"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(
                              leave.id,
                              "Rejected"
                            )
                          }
                          className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() =>
                            deleteLeave(
                              leave.id
                            )
                          }
                          className="bg-gray-700 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

export default Leaves;