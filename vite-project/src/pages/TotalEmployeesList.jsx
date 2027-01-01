import { useState, useEffect, useCallback } from "react";
import { Users, RefreshCw } from "lucide-react";

const TotalEmployeesList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8000/api/employees");
      const result = await res.json();
      if (result.success) {
        setEmployees(result.data);
      } else {
        setError("Data load nahi ho paya");
      }
    } catch (err) {
      setError("Backend se connect nahi ho pa raha. Server chalu hai?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Users className="text-indigo-600" size={28} />
            Total Employees
          </h1>
          <p className="text-slate-400 mt-1">
            {employees.length} employee{employees.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <button
          onClick={fetchEmployees}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-14 rounded-xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-600">
          {error}
        </div>
      )}

      {!loading && !error && employees.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-400">
          Abhi tak koi employee add nahi hua hai
        </div>
      )}

      {!loading && !error && employees.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Name</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Email</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Phone</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Department</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Position</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id} className="border-b border-slate-100 last:border-none hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{emp.name}</td>
                  <td className="px-6 py-4 text-slate-500">{emp.email}</td>
                  <td className="px-6 py-4 text-slate-500">{emp.phone || "-"}</td>
                  <td className="px-6 py-4 text-slate-500">{emp.department}</td>
                  <td className="px-6 py-4 text-slate-500">{emp.position}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        emp.status === "active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TotalEmployeesList;
