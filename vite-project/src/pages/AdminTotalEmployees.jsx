import { useState, useEffect, useCallback } from "react";
import { Users, RefreshCw, Plus, Trash2, X } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  position: "",
};

const AdminTotalEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const [deletingId, setDeletingId] = useState(null);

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

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      const res = await fetch("http://localhost:8000/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (result.success) {
        setFormData(emptyForm);
        setShowForm(false);
        fetchEmployees(); // list turant refresh
      } else {
        setFormError(result.message || "Employee add nahi ho paya");
      }
    } catch (err) {
      setFormError("Backend se connect nahi ho pa raha");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEmployee = async (id) => {
    const confirmed = window.confirm("Kya aap sach me is employee ko delete karna chahti hain?");
    if (!confirmed) return;

    setDeletingId(id);
    try {
      const res = await fetch(`http://localhost:8000/api/employees/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        setEmployees((prev) => prev.filter((emp) => emp._id !== id));
      } else {
        alert(result.message || "Delete nahi ho paya");
      }
    } catch (err) {
      alert("Backend se connect nahi ho pa raha");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Users className="text-indigo-600" size={28} />
            Total Employees
          </h1>
          <p className="text-slate-400 mt-1">
            {employees.length} employee{employees.length !== 1 ? "s" : ""} total
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchEmployees}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            <Plus size={16} />
            Add Employee
          </button>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
            <button
              onClick={() => {
                setShowForm(false);
                setFormError("");
                setFormData(emptyForm);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-slate-900 mb-4">Add New Employee</h2>

            <form onSubmit={handleAddEmployee} className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Naam"
                value={formData.name}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleFormChange}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                name="position"
                placeholder="Position"
                value={formData.position}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {formError && (
                <p className="text-sm text-rose-600">{formError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
              >
                {submitting ? "Adding..." : "Add Employee"}
              </button>
            </form>
          </div>
        </div>
      )}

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
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Naam</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Email</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Phone</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Department</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Position</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500">Status</th>
                <th className="px-6 py-3 text-sm font-medium text-slate-500 text-right">Action</th>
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
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDeleteEmployee(emp._id)}
                      disabled={deletingId === emp._id}
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors disabled:opacity-50"
                      title="Delete employee"
                    >
                      <Trash2 size={16} />
                    </button>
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

export default AdminTotalEmployees;
