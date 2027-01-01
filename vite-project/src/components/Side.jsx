import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";


import {
    Users,
  LayoutDashboard,
  CalendarDays,
  FileText,
  DollarSign,
  Settings,
  User,
  BarChart3,
  ScanSearch,
  Bell,
  Menu,
  X,
  ChevronRight,
   LogOut,
} from "lucide-react";

 

const Side = () => {
  const { pathname } = useLocation();

  const [userName, setUserName] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);



  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
{
      title: "Attendance",
      icon: CalendarDays,
      path: "/attendance",
    },
    {
      title: "Leave",
      icon: FileText,
      path: "/leave",
    },
  
    {
      title: "Announcements",
      icon: Bell,
      path: "/announcements",
    },
  

  ];

  return (
    <>
      {/* Mobile Button */}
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
        className={`fixed lg:static top-0 left-0 z-40 h-screen w-72 bg-[#111B43] text-white transform duration-300 ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="border-b border-white/10 p-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              <User size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Employee MS</h2>
              <p className="text-sm text-gray-400">
                Management System
              </p>
            </div>
          </div>
        </div>

        {/* Profile */}
     

        {/* Navigation */}
        <div className="px-5 pb-5">
          <p className="text-gray-500 uppercase text-xs tracking-widest mb-4">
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
                      ? "bg-[#2A3470] text-white"
                      : "hover:bg-[#1C274D] text-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon size={22} />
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
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>  <br></br> <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        {/* Logout Bottom */}
  <div className="border-t border-white/10 p-5 mt-auto">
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

export default Side;