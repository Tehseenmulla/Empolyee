import React from "react";
import { Calendar, FileText, DollarSign, Bell } from "lucide-react";

const EmployeeDashboard = ({ data }) => {
  const emp = data.employee;

  const cards = [
    {
      icon: Calendar,
      value: data.currentMonthAttendance || 0,
      title: "Days Present",
      subtitle: "This Month",
    },
    {
      icon: FileText,
      value: data.pendingLeaves || 0,
      title: "Pending Leaves",
      subtitle: "Awaiting approval",
    },
    {
      icon: DollarSign,
      value: data.latestPayslip
        ? `₹${data.latestPayslip.netSalary?.toLocaleString()}`
        : "N/A",
      title: "Latest Payslip",
      subtitle: "Most recent payout",
    },
    {
      icon: Bell,
      value: data.announcements?.length || 0,
      title: "Announcements",
      subtitle: "New updates",
    },
  ];

  return (
    <div className="animate-fade-in">
      
      <div className="page-header">
        <h1 className="page-title">
          Welcome, {emp?.firstName}!
        </h1>

        <p className="page-subtitle">
          {emp?.position} - {emp?.department || "No department"}
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-6">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div 
              key={index}
              className="bg-white p-5 rounded-xl shadow-sm border"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-indigo-600" size={28} />

                <div>
                  <h2 className="text-2xl font-bold">
                    {card.value}
                  </h2>

                  <p className="font-medium">
                    {card.title}
                  </p>

                  <span className="text-sm text-gray-500">
                    {card.subtitle}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>


      {/* Announcement Section */}

      <div className="mt-8 bg-white rounded-xl shadow-sm border p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="text-indigo-600" />
          <h2 className="text-xl font-semibold">
            Announcements
          </h2>
        </div>

        {
          data.announcements?.length > 0 ? (
            data.announcements.map((item, index)=>(
              <div 
                key={index}
                className="border-b py-3 last:border-none"
              >
                <h3 className="font-medium">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.message}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">
              No announcements available
            </p>
          )
        }

      </div>

    </div>
  );
};

export default EmployeeDashboard;