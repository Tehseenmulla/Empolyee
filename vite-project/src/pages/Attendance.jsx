import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  Calendar,
  Clock,
  Users,
  Save,
} from "lucide-react";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendanceTimes, setAttendanceTimes] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Saved attendance timings
  useEffect(() => {
    const savedTimes = localStorage.getItem(
      "employeeAttendanceTimes"
    );

    if (savedTimes) {
      setAttendanceTimes(JSON.parse(savedTimes));
    }
  }, []);

  // Fetch actual employees
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:8000/api/employees"
      );

      const result = await res.json();

      console.log("Employees API:", result);

      if (result.success) {
        const employeeList =
          result.employees ||
          result.data ||
          result.users ||
          [];

        setEmployees(employeeList);
      } else {
        setEmployees([]);
      }
    } catch (error) {
      console.error(
        "Failed to fetch employees:",
        error
      );

      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  // Get employee ID
  const getEmployeeId = (employee, index) => {
    return employee.id || employee._id || index;
  };

  // Get employee name
  const getEmployeeName = (employee) => {
    const firstName =
      employee.firstName ||
      employee.firstname ||
      "";

    const lastName =
      employee.lastName ||
      employee.lastname ||
      "";

    return (
      employee.name ||
      `${firstName} ${lastName}`.trim() ||
      "Unknown Employee"
    );
  };

  // Get department
  const getDepartment = (employee) => {
    return (
      employee.department ||
      employee.departmentName ||
      "-"
    );
  };

  // Get today's date
  const today = new Date()
    .toISOString()
    .split("T")[0];

  // Selected date
  const selectedDate = dateFilter || today;

  // Get saved timing
  const getTime = (employee, index, type) => {
    const employeeId = getEmployeeId(employee, index);

    return (
      attendanceTimes[selectedDate]?.[employeeId]?.[type] ||
      ""
    );
  };

  // Change Check In / Check Out
  const handleTimeChange = (
    employee,
    index,
    type,
    value
  ) => {
    const employeeId = getEmployeeId(employee, index);

    setAttendanceTimes((prev) => ({
      ...prev,

      [selectedDate]: {
        ...(prev[selectedDate] || {}),

        [employeeId]: {
          ...(prev[selectedDate]?.[employeeId] || {}),
          [type]: value,
        },
      },
    }));
  };

  // Save timing
  const saveAttendance = () => {
    localStorage.setItem(
      "employeeAttendanceTimes",
      JSON.stringify(attendanceTimes)
    );

    alert("Attendance timing saved successfully!");
  };

  // Search
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const name = getEmployeeName(employee);

      const department = getDepartment(employee);

      return (
        name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        department
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [employees, search]);

  // Export CSV
  const exportCSV = () => {
    const rows = [
      [
        "Employee",
        "Department",
        "Date",
        "Check In",
        "Check Out",
      ],
    ];

    filteredEmployees.forEach((employee, index) => {
      rows.push([
        getEmployeeName(employee),
        getDepartment(employee),
        selectedDate,
        getTime(employee, index, "checkIn") || "--",
        getTime(employee, index, "checkOut") || "--",
      ]);
    });

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${value}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance.csv";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Attendance
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage employee check-in and check-out timings
          </p>
        </div>

        <button
          onClick={saveAttendance}
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Save size={18} />
          Save Attendance
        </button>

      </div>


      {/* Summary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        {/* Total Employees */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Total Employees
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {employees.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Users size={21} />
            </div>

          </div>

        </div>


        {/* Checked In */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Checked In
              </p>

              <p className="mt-2 text-3xl font-bold text-emerald-600">
                {
                  filteredEmployees.filter(
                    (employee, index) =>
                      getTime(
                        employee,
                        index,
                        "checkIn"
                      )
                  ).length
                }
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Clock size={21} />
            </div>

          </div>

        </div>


        {/* Checked Out */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Checked Out
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {
                  filteredEmployees.filter(
                    (employee, index) =>
                      getTime(
                        employee,
                        index,
                        "checkOut"
                      )
                  ).length
                }
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Clock size={21} />
            </div>

          </div>

        </div>

      </div>


      {/* Search and Date */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* Search */}
          <div className="relative">

            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search employee or department..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

          </div>


          {/* Date */}
          <div className="relative">

            <Calendar
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="date"
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value)
              }
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

          </div>

        </div>

      </div>


      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead className="border-b border-slate-200 bg-slate-50">

              <tr>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Employee
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Department
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Check In
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Check Out
                </th>

              </tr>

            </thead>


            <tbody className="divide-y divide-slate-100">

              {loading ? (

                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    Loading employees...
                  </td>
                </tr>

              ) : filteredEmployees.length > 0 ? (

                filteredEmployees.map(
                  (employee, index) => {

                    const name =
                      getEmployeeName(employee);

                    const department =
                      getDepartment(employee);

                    const checkIn =
                      getTime(
                        employee,
                        index,
                        "checkIn"
                      );

                    const checkOut =
                      getTime(
                        employee,
                        index,
                        "checkOut"
                      );

                    return (
                      <tr
                        key={getEmployeeId(
                          employee,
                          index
                        )}
                        className="transition hover:bg-slate-50"
                      >

                        {/* Employee */}
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
                              {name
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>

                              <p className="font-semibold text-slate-800">
                                {name}
                              </p>

                              {employee.email && (
                                <p className="text-xs text-slate-400">
                                  {employee.email}
                                </p>
                              )}

                            </div>

                          </div>

                        </td>


                        {/* Department */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {department}
                        </td>


                        {/* Date */}
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {selectedDate}
                        </td>


                        {/* Check In */}
                        <td className="px-6 py-4">

                          <input
                            type="time"
                            value={checkIn}
                            onChange={(e) =>
                              handleTimeChange(
                                employee,
                                index,
                                "checkIn",
                                e.target.value
                              )
                            }
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                          />

                        </td>


                        {/* Check Out */}
                        <td className="px-6 py-4">

                          <input
                            type="time"
                            value={checkOut}
                            onChange={(e) =>
                              handleTimeChange(
                                employee,
                                index,
                                "checkOut",
                                e.target.value
                              )
                            }
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                        </td>

                      </tr>
                    );
                  }
                )

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="px-6 py-14 text-center"
                  >

                    <Users
                      size={42}
                      className="mx-auto mb-3 text-slate-300"
                    />

                    <p className="font-semibold text-slate-700">
                      No employees found
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Attendance;
