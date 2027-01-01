import React, { useState, useEffect, useCallback } from "react";
import {
  Users,
  FileSearch,
  Brain,
  BarChart3,
  Bot,
} from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);

  const fetchTotalEmployees = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:8000/api/employees");
      const result = await res.json();
      if (result.success) {
        setTotalEmployees(result.count);
      }
    } catch (error) {
      console.error("Total employees fetch failed:", error);
    }
  }, []);

  useEffect(() => {
    fetchTotalEmployees();
  }, [fetchTotalEmployees]);

  const cards = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: Users,
      color: "bg-blue-500",
      link: "/admin/total-employees",
    },
   
     
  ];

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back Admin 👋 Manage your employee system here.
        </p>
      </div>


      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((item) => {
          const Icon = item.icon;

          const cardContent = (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition"
            >

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-gray-500 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {item.value}
                  </h2>
                </div>


                <div
                  className={`${item.color} text-white p-4 rounded-xl`}
                >
                  <Icon size={28} />
                </div>

              </div>

            </div>
          );

          return item.link ? (
            <Link to={item.link} key={item.title}>
              {cardContent}
            </Link>
          ) : (
            <React.Fragment key={item.title}>{cardContent}</React.Fragment>
          );
        })}

      </div>


      {/* AI Section */}
      <div className="mt-8 bg-white rounded-2xl p-6 shadow-md">

        <div className="flex items-center gap-3 mb-4">
          <Bot className="text-indigo-600" />
          <h2 className="text-xl font-bold">
            AI Tools
          </h2>
        </div>


        <div className="grid md:grid-cols-3 gap-5">

          <div className="border rounded-xl p-5 hover:bg-indigo-50 transition">
            <h3 className="font-semibold">
              AI Assistant
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Chat with AI for employee management support.
            </p>
          </div>


          <div className="border rounded-xl p-5 hover:bg-indigo-50 transition">
            <h3 className="font-semibold">
              Resume Scanner
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Scan and analyze candidate resumes.
            </p>
          </div>


          <div className="border rounded-xl p-5 hover:bg-indigo-50 transition">
            <h3 className="font-semibold">
              AI Predictor
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Predict employee performance using AI.
            </p>
          </div>

        </div>

      </div>


    </div>
  );
};


export default AdminDashboard;
