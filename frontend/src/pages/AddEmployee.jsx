import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import MainLayout from "../layouts/MainLayout";

function AddEmployee() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await axiosInstance.get("departments/");
      setDepartments(res.data);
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
        "employees/",
        formData
      );

      alert("Employee Added Successfully");
      navigate("/employees");
    } catch (error) {
      console.log(error);
      alert("Failed to add employee");
    }
  };

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">
          Add Employee
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <select
              name="department"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            >
              <option value="">
                Select Department
              </option>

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
              type="text"
              name="designation"
              placeholder="Designation"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />

            <input
              type="date"
              name="joining_date"
              onChange={handleChange}
              className="border p-3 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded"
          >
            Add Employee
          </button>
        </form>
      </div>
    </MainLayout>
  );
}

export default AddEmployee;