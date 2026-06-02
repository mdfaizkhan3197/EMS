import { useEffect, useState } from "react";
import {
  Users,
  Building2,
  Calendar,
  IndianRupee,
  Clock3,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../api/axios";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
    total_employees: 0,
    total_departments: 0,
    total_salary: 0,
    pending_leaves: 0,
    total_payroll: 0,
    today_attendance: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axiosInstance.get(
        "dashboard-stats/"
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Total Employees",
      value: stats.total_employees,
      icon: <Users size={32} />,
    },
    {
      title: "Departments",
      value: stats.total_departments,
      icon: <Building2 size={32} />,
    },
    {
      title: "Attendance Today",
      value: stats.today_attendance,
      icon: <Calendar size={32} />,
    },
    {
      title: "Pending Leaves",
      value: stats.pending_leaves,
      icon: <Clock3 size={32} />,
    },
    {
      title: "Total Payroll",
      value: `₹${Number(
        stats.total_payroll || 0
      ).toLocaleString()}`,
      icon: <IndianRupee size={32} />,
    },
    {
      title: "Total Salary",
      value: `₹${Number(
        stats.total_salary || 0
      ).toLocaleString()}`,
      icon: <IndianRupee size={32} />,
    },
  ];

  const employeeChartData = [
    {
      name: "Employees",
      value: stats.total_employees,
    },
    {
      name: "Departments",
      value: stats.total_departments,
    },
  ];

  const hrmsChartData = [
    {
      name: "Attendance",
      value: stats.today_attendance,
    },
    {
      name: "Pending Leaves",
      value: stats.pending_leaves,
    },
    {
      name: "Payroll",
      value: Number(
        stats.total_payroll
      ),
    },
  ];

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
  ];

  return (
    <MainLayout>
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-gray-500 text-sm">
                    {card.title}
                  </h2>

                  <p className="text-3xl font-bold mt-2">
                    {card.value}
                  </p>
                </div>

                <div className="text-blue-600">
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-10">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">
              Employees Overview
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <BarChart
                data={employeeChartData}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="value"
                  radius={[
                    8, 8, 0, 0,
                  ]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">
              HRMS Overview
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <PieChart>
                <Pie
                  data={hrmsChartData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {hrmsChartData.map(
                    (
                      entry,
                      index
                    ) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index %
                              COLORS.length
                          ]
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;