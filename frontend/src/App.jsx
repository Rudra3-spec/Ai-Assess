import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { getStoredUser } from "./lib/api";
import CreateTest from "./pages/CreateTest";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import StudentResults from "./pages/StudentResults";
import TeacherSubmissions from "./pages/TeacherSubmissions";
import TestWindow from "./pages/TestWindow";

const AuthRoute = ({ children }) => {
  const user = getStoredUser();
  if (!user?.token) return children;
  return (
    <Navigate
      to={user.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard"}
      replace
    />
  );
};

const DashboardRoute = ({ role, children }) => (
  <ProtectedRoute roleRequired={role}>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: { borderRadius: "12px", background: "#111827", color: "#fff" },
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
        <Route path="/signup" element={<AuthRoute><Signup /></AuthRoute>} />
        <Route path="/student-dashboard" element={<DashboardRoute role="student"><StudentDashboard /></DashboardRoute>} />
        <Route path="/student-results" element={<DashboardRoute role="student"><StudentResults /></DashboardRoute>} />
        <Route path="/test/:id" element={<ProtectedRoute roleRequired="student"><TestWindow /></ProtectedRoute>} />
        <Route path="/teacher-dashboard" element={<DashboardRoute role="teacher"><TeacherSubmissions /></DashboardRoute>} />
        <Route path="/create-test" element={<DashboardRoute role="teacher"><CreateTest /></DashboardRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
