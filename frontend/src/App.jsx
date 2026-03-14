import { Route, Routes } from "react-router-dom";
import { ToastProvider } from "./hooks/useToast";
import DashboardLayout from "./layouts/DashboardLayout";
import Attendance from "./pages/Attendance";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/attendance" element={<Attendance />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}
