import { useState, useEffect, useCallback } from "react";
import { Users, Building2, CalendarCheck, FileText, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Link } from "react-router-dom";

const dummyStats = {
  totalEmployees: { value: 5, trend: 12, direction: "up" },
  departments: { value: 2, trend: 0, direction: "flat" },
};

const cardTheme = {
  indigo: {
    icon: "bg-indigo-50 text-indigo-600",
    ring: "group-hover:ring-indigo-100",
    bar: "from-indigo-500 to-indigo-300",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-600",
    ring: "group-hover:ring-emerald-100",
    bar: "from-emerald-500 to-emerald-300",
  },

};

const StatCard = ({ icon: Icon, label, value, trend, direction, theme, link }) => {
  const t = cardTheme[theme];
  const trendUp = direction === "up";
  const trendDown = direction === "down";

  const cardContent = (
    <div
      className={`group relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${t.ring}`}
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.bar}`} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">{value}</p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${t.icon} transition-transform duration-300 group-hover:scale-110`}>
          <Icon size={20} />
        </div>
      </div>

      {direction !== "flat" && (
        <div className="mt-4 flex items-center gap-1 text-xs font-medium">
          {trendUp ? (
            <ArrowUpRight size={14} className="text-emerald-600" />
          ) : (
            <ArrowDownRight size={14} className="text-rose-600" />
          )}
          <span className={trendUp ? "text-emerald-600" : "text-rose-600"}>
            {Math.abs(trend)}%
          </span>
          <span className="text-slate-400">vs last month</span>
        </div>
      )}
    </div>
  );

  return link ? <Link to={link}>{cardContent}</Link> : cardContent;
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/employees");
      const result = await res.json();
      const totalCount = result.success ? result.count : 0;

      setStats({
        ...dummyStats,
        totalEmployees: {
          ...dummyStats.totalEmployees,
          value: totalCount,
        },
      });
    } catch (error) {
      console.error("Dashboard data fetch failed:", error);
      setStats(dummyStats);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-400 mt-1">Welcome back!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Total Employees"
          value={stats.totalEmployees.value}
          trend={stats.totalEmployees.trend}
          direction={stats.totalEmployees.direction}
          theme="indigo"
          link="/total-employees"
        />
        <StatCard
          icon={Building2}
          label="Departments"
          value={stats.departments.value}
          trend={stats.departments.trend}
          direction={stats.departments.direction}
          theme="emerald"
          link="/departments"
        />
      </div>
    </div>
  );
};

export default Dashboard;
