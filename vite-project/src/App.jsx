import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";
 import {  TotalEmployeesList, AdminTotalEmployees, } from "./pages";

import LoginForm from "./components/LoginForm";

import {
  Layout,
  LoginLanding,
  Dashboard,
  Attendance,
  Leave,
    DepartmentsList,
  Announcements,
  PrintPayslip,
  Admin,
  AdminAnnouncement,
  AdminSettings,
  AdminDashboard,
  AIAssistant,
  ResumeScanner,
  AIPredictor,
   DataAnalytics,
} from "./pages";

const App = () => {
  return (
    <>
      <Toaster />

      <Routes>
        {/* Login Routes */}
        <Route path="/" element={<LoginLanding />} />
        <Route path="/login" element={<LoginLanding />} />
        <Route path="/login/:role" element={<LoginForm />} />

        {/* Employee Layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leave" element={<Leave />} />
           <Route path="departments" element={<DepartmentsList />} />
         
           <Route path="/total-employees" element={<TotalEmployeesList />} /> 
          <Route path="/announcements" element={<Announcements />} />
          
        </Route>

       
 {/* Admin Layout */}
<Route path="/admin" element={<Admin />}>
  <Route index element={<AdminDashboard />} />
  <Route path="assistant" element={<AIAssistant />} />
  <Route path="resume-scanner" element={<ResumeScanner />} />
  <Route path="predictor" element={<AIPredictor />} />
  <Route path="analytics" element={<DataAnalytics />} />
  <Route path="announcements" element={<AdminAnnouncement />} />
  <Route path="total-employees" element={<AdminTotalEmployees />} />
  <Route path="settings" element={<AdminSettings />} />
</Route>

        {/* Print */}
        <Route
          path="/prints/payslips/:id"
          element={<PrintPayslip />}
        />

        {/* Default */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;