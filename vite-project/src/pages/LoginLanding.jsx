import React from "react";
import { useNavigate } from "react-router-dom";

const LoginLanding = () => {
  const navigate = useNavigate();

  const portals = [
  { label: "Admin Portal", path: "/login/admin" },
  { label: "Employee Portal", path: "/login/employee" },
];

  return (
    <div className="flex min-h-screen w-full">
      {/* Left branding panel */}
      <div className="hidden md:flex w-1/2 flex-col justify-center bg-indigo-950 p-12 text-white">
        <h1 className="text-4xl font-bold leading-tight mb-6">
          Employee
          <br />
          Management System
        </h1>
        <p className="text-slate-300 max-w-sm">
          Streamline your workforce operations, track attendance, manage
          payroll, and empower your team securely.
        </p>
      </div>

      {/* Right portal-select panel */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-white p-8">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">
            Welcome Back !
          </h2>
          <p className="text-slate-500 mb-8">
            Select your portal to securely access the system.
          </p>

          <div className="space-y-4">
            {portals.map(({ label, path }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="w-full flex items-center justify-between px-5 py-4 border border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-colors group"
              >
                <span className="text-slate-800 font-medium group-hover:text-indigo-700">
                  {label}
                </span>
                <span className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                  &#8594;
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default LoginLanding;