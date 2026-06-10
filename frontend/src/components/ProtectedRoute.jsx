import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";

/**
 * @param {JSX.Element} children - The component to render if authorized
 * @param {string} roleRequired - "teacher" or "student"
 */
const ProtectedRoute = ({ children, roleRequired }) => {
  // Retrieve user data from localStorage
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // 1. Check if user is logged in at all
  if (!userInfo || !userInfo.token) {
    // If not, redirect to login page
    return <Navigate to="/" replace />;
  }

  // 2. Check if the user has the required role for this route
  if (roleRequired && userInfo.role !== roleRequired) {
    // If a student tries to enter teacher area, or vice versa:
    toast.error(`Access Denied: ${roleRequired} privileges required.`);

    // Redirect them to their respective dashboard
    const redirectPath =
      userInfo.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard";

    return <Navigate to={redirectPath} replace />;
  }

  // 3. If everything is fine, render the requested page
  return children;
};

export default ProtectedRoute;
