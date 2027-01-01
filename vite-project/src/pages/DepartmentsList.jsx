import { useState, useEffect, useCallback } from "react";
import { Building2, RefreshCw, Users } from "lucide-react";

const DepartmentsList = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8000/api/employees");
      const result = await res.json();

      if (result.success) {
        // Employees ko department ke hisaab se group karo
        const grouped = {};
        result.data.forEach((emp) => {
          const dept = emp.department || "Unassigned";
          if (!grouped[dept]) {
            grouped[dept] = [];
          }
          grouped[dept].push(emp);
        });

        // Object ko array me convert karo, sorted by employee count (zyada wale pehle)
        const deptArray = Object.entries(grouped)
          .map(([name, employees]) => ({ name, employees }))
          .sort((a, b) => b.employees.length - a.employees.length);

        setDepartments(deptArray);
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
    fetchDepartments();
  }, [fetchDepartments]);

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Building2 className="text-indigo-600" size={28} />
            Departments
          </h1>
          <p className="text-slate-400 mt-1">
            {departments.length} department{departments.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <button
          onClick={fetchDepartments}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-600">
          {error}
        </div>
      )}

      {!loading && !error && departments.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-400">
          Abhi tak koi department nahi mila — pehle kuch employees add karo
        </div>
      )}

      {!loading && !error && departments.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <div
              key={dept.name}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">{dept.name}</h2>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Users size={18} />
                </div>
              </div>

              <p className="text-3xl font-bold text-slate-900 mb-4">
                {dept.employees.length}
                <span className="text-sm font-normal text-slate-400 ml-1">
                  employee{dept.employees.length !== 1 ? "s" : ""}
                </span>
              </p>

              <div className="space-y-1">
                {dept.employees.slice(0, 3).map((emp) => (
                  <p key={emp._id} className="text-sm text-slate-500 truncate">
                    {emp.name} — {emp.position}
                  </p>
                ))}
                {dept.employees.length > 3 && (
                  <p className="text-sm text-slate-400">
                    +{dept.employees.length - 3} more
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DepartmentsList;
