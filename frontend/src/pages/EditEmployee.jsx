import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import axiosInstance from "../api/axios";
import MainLayout from "../layouts/MainLayout";

function EditEmployee() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [departments, setDepartments] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: "",
      joining_date: "",
    });

  useEffect(() => {
    fetchEmployee();
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    const res =
      await axiosInstance.get(
        "departments/"
      );

    setDepartments(res.data);
  };

  const fetchEmployee = async () => {
    const res =
      await axiosInstance.get(
        `employees/${id}/`
      );

    setFormData(res.data);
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

    await axiosInstance.put(
      `employees/${id}/`,
      formData
    );

    alert("Updated Successfully");

    navigate("/employees");
  };

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">
          Edit Employee
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <select
              name="department"
              value={
                formData.department || ""
              }
              onChange={handleChange}
              className="border p-3 rounded"
            >
              {departments.map((dept) => (
                <option
                  key={dept.id}
                  value={dept.id}
                >
                  {dept.name}
                </option>
              ))}
            </select>

            <input
              name="designation"
              value={
                formData.designation
              }
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="border p-3 rounded"
            />

            <input
              type="date"
              name="joining_date"
              value={
                formData.joining_date
              }
              onChange={handleChange}
              className="border p-3 rounded"
            />
          </div>

          <button
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded"
          >
            Update Employee
          </button>
        </form>
      </div>
    </MainLayout>
  );
}

export default EditEmployee;