import React, { useState, useEffect, useCallback } from "react";
import { Users, Building2, RefreshCw } from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#06B6D4", "#A855F7"];

const DataAnalytics = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/employees");
      const result = await res.json();
      if (result.success) {
        setEmployees(result.data);
      }
    } catch (error) {
      console.error("Analytics data fetch failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Employees ko department ke hisaab se group karo (real data se)
  const departmentData = Object.values(
    employees.reduce((acc, emp) => {
      const dept = emp.department || "Unassigned";
      if (!acc[dept]) {
        acc[dept] = { name: dept, value: 0 };
      }
      acc[dept].value += 1;
      return acc;
    }, {})
  );

  const activeCount = employees.filter((e) => e.status === "active").length;
  const inactiveCount = employees.filter((e) => e.status === "inactive").length;

  const cards = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Active Employees",
      value: activeCount,
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Inactive Employees",
      value: inactiveCount,
      icon: Users,
      color: "bg-red-500",
    },
    {
      title: "Total Departments",
      value: departmentData.length,
      icon: Building2,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="p-6 min-h-screen bg-slate-100">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Data Analytics</h1>
          <p className="text-gray-500 mt-2">Real-time employee data overview</p>
        </div>
        <button
          onClick={fetchEmployees}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition"
            >
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
              </div>
              <div className={`${card.color} p-4 rounded-full text-white`}>
                <Icon size={30} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Department Chart */}
      <div className="mt-10">
        <div className="bg-white rounded-xl shadow p-5">
          <h2 className="text-xl font-semibold mb-4">Department Distribution</h2>

          {departmentData.length === 0 ? (
            <p className="text-slate-400 text-center py-10">
              Abhi tak koi employee add nahi hua hai
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={departmentData} dataKey="value" nameKey="name" outerRadius={100} label>
                  {departmentData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white mt-10 rounded-xl shadow-md">
        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold">Employee List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-left">Department</th>
                <th className="p-4 text-left">Position</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-slate-400">
                    Abhi tak koi employee add nahi hua hai
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{emp.name}</td>
                    <td className="p-4">{emp.department}</td>
                    <td className="p-4">{emp.position}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          emp.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataAnalytics;
