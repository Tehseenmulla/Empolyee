import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  Brain,
  ScanSearch,
  BarChart3,
  Bell,
  Settings,
  User,
  Menu,
  X,
  ChevronRight,
  LogOut,
} from "lucide-react";

// Dummy Admin Data
export const dummyProfileData = {
  firstName: "Tehseen",
  lastName: "Mulla",
  role: "Administrator",
};

const AdminSidebar = () => {
  const { pathname } = useLocation();

  const [userName, setUserName] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setUserName(
      `${dummyProfileData.firstName} ${dummyProfileData.lastName}`
    );
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
    },
    {
      title: "AI Assistant",
      icon: Bot,
      path: "/admin/assistant",
    },
    {
      title: "Resume Scanner",
      icon: ScanSearch,
      path: "/admin/resume-scanner",
    },
    {
      title: "AI Predictor",
      icon: Brain,
      path: "/admin/predictor",
    },
  {
  title: "Announcements",
  icon: Bell,
  path: "/admin/announcements",
},
    {
      title: "Data Analytics",
      icon: BarChart3,
      path: "/admin/analytics",
    },

    {
      title: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
    
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-5 left-5 z-50 bg-[#111B43] p-2 rounded-lg text-white"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 lg:hidden z-30"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 z-40 h-screen w-72 bg-[#111B43] text-white flex flex-col transform duration-300 ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="border-b border-white/10 p-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center">
              <User size={24} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Admin Panel</h2>
              <p className="text-sm text-gray-400">
                Employee Management
              </p>
            </div>
          </div>
        </div>

        {/* Profile */}
        <div className="p-5">
          <div className="bg-[#1C274D] rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2B386A] flex items-center justify-center text-lg font-semibold">
              {dummyProfileData.firstName[0]}
            </div>

            <div>
              <h3 className="font-semibold text-lg">{userName}</h3>
              <p className="text-sm text-gray-400">
                {dummyProfileData.role}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-5 overflow-y-auto">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Navigation
          </p>

          <div className="space-y-2">
            {menus.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 transition-all ${
                    active
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "hover:bg-[#1C274D] text-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon size={21} />
                    <span className="font-medium">
                      {item.title}
                    </span>
                  </div>

                  {active && <ChevronRight size={18} />}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Logout */}
        <div className="border-t border-white/10 p-5">
          <Link
            to="/login"
            className="flex items-center gap-4 rounded-xl px-4 py-3 text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={22} />
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;