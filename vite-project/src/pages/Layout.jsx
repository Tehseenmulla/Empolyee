import { Outlet } from "react-router-dom";
import Side from "../components/Side";

const Layout = () => {
  return (
    <div className="flex h-screen bg-slate-100">
      <Side />

      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;