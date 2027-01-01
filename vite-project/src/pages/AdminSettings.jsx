import React, { useState } from "react";
import { Save, User, Mail, Lock, Bell } from "lucide-react";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    name: "Tehseen Mulla",
    email: "admin@example.com",
    password: "",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    alert("Settings Saved Successfully!");
  };

  return (
    <div className="p-8 bg-slate-100 min-h-screen">
      <h1 className="text-3xl font-bold text-slate-800">
        Admin Settings
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your administrator account settings.
      </p>

      <div className="bg-white rounded-2xl shadow-md p-8 mt-8 max-w-3xl">

        {/* Name */}
        <div className="mb-6">
          <label className="font-medium flex items-center gap-2 mb-2">
            <User size={18} />
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="font-medium flex items-center gap-2 mb-2">
            <Mail size={18} />
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="font-medium flex items-center gap-2 mb-2">
            <Lock size={18} />
            New Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter new password"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between border rounded-lg p-4 mb-8">
          <div className="flex items-center gap-3">
            <Bell className="text-indigo-600" />
            <span className="font-medium">
              Enable Notifications
            </span>
          </div>

          <input
            type="checkbox"
            name="notifications"
            checked={formData.notifications}
            onChange={handleChange}
            className="w-5 h-5"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition"
        >
          <Save size={18} />
          Save Settings
        </button>

      </div>
    </div>
  );
};

export default AdminSettings;