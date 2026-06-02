import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../api/axios";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchDepartments = async () => {
    try {
      const res = await axiosInstance.get("departments/");
      setDepartments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axiosInstance.put(
          `departments/${editingId}/`,
          {
            name,
            description,
          }
        );

        alert("Department Updated");
      } else {
        await axiosInstance.post(
          "departments/",
          {
            name,
            description,
          }
        );

        alert("Department Added");
      }

      setName("");
      setDescription("");
      setEditingId(null);

      fetchDepartments();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  const editDepartment = (dept) => {
    setEditingId(dept.id);
    setName(dept.name);
    setDescription(dept.description);
  };

  const deleteDepartment = async (id) => {
    const confirmDelete = window.confirm(
      "Delete Department?"
    );

    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(
        `departments/${id}/`
      );

      fetchDepartments();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">
          Departments
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow mb-6"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Department Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="border p-3 rounded"
              required
            />

            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="border p-3 rounded"
            />
          </div>

          <button
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
          >
            {editingId
              ? "Update Department"
              : "Add Department"}
          </button>
        </form>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">
                  Name
                </th>
                <th className="p-4 text-left">
                  Description
                </th>
                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {departments.map((dept) => (
                <tr
                  key={dept.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {dept.name}
                  </td>

                  <td className="p-4">
                    {dept.description}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          editDepartment(dept)
                        }
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteDepartment(
                            dept.id
                          )
                        }
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

export default Departments;