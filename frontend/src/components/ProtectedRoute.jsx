import { Navigate } from "react-router-dom";
import { getStoredUser } from "../lib/api";

const ProtectedRoute = ({ children, roleRequired }) => {
  const user = getStoredUser();

  if (!user?.token) return <Navigate to="/login" replace />;
  if (roleRequired && user.role !== roleRequired) {
    const dashboard =
      user.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard";
    return <Navigate to={dashboard} replace />;
  }
  return children;
};

export default ProtectedRoute;
