import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const { role } = useParams();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary routing
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Left Side */}
      <div className="hidden md:flex w-1/2 flex-col justify-center bg-indigo-950 p-12 text-white">
        <h1 className="text-4xl font-bold leading-tight mb-6">
          Employee
          <br />
          Management System
        </h1>

        <p className="text-slate-300 max-w-sm">
          {role === "admin"
            ? "Welcome to the Admin Portal. Manage employees, attendance, payroll, and announcements."
            : "Welcome to the Employee Portal. View attendance, payslips, leave requests, and more."}
        </p>
      </div>

      {/* Right Side */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {role === "admin" ? "Admin Login" : "Employee Login"}
          </h2>

          <p className="text-slate-500 mb-8">
            Sign in to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-700 py-3 text-white font-semibold hover:bg-indigo-800 transition"
            >
              Login
            </button>
          </form>

          <button
            onClick={() => navigate("/")}
            className="mt-6 w-full text-indigo-700 hover:underline"
          >
            ← Back to Portal Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;