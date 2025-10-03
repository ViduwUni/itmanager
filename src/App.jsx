import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Assets from "./pages/Assets.jsx";
import Employees from "./pages/Employees.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Assignments from "./pages/Assignments.jsx";
import LaptopsAssignmentsPage from "./pages/LaptopsAssignmentsPage.jsx";
import MobileAssignmentsPage from "./pages/MobilesAssignmentsPage.jsx";
import DonglesAssignmentsPage from "./pages/DonglesAssignmentsPage.jsx";
import PeripheralsAssignmentsPage from "./pages/PeripheralsAssignmentsPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navbar />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="assets" element={<Assets />} />
          <Route path="employees" element={<Employees />} />
          <Route path="assignments" element={<Assignments />} />
          <Route
            path="/assignments/laptops"
            element={<LaptopsAssignmentsPage />}
          />
          <Route
            path="/assignments/mobiles"
            element={<MobileAssignmentsPage />}
          />
          <Route
            path="/assignments/dongles"
            element={<DonglesAssignmentsPage />}
          />
          <Route
            path="/assignments/peripherals"
            element={<PeripheralsAssignmentsPage />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
