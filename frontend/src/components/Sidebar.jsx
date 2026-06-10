import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  LogOut,
  PlusCircle,
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  return (
    <div className="w-64 bg-indigo-900 min-h-screen text-white p-6 flex flex-col">
      <h1 className="text-xl font-bold mb-10 flex items-center gap-2">
        🚀 AI Assess
      </h1>

      <nav className="flex-1 space-y-4">
        {user?.role === "student" ? (
          <>
            <Link
              to="/student-dashboard"
              className="flex items-center gap-3 hover:bg-indigo-800 p-3 rounded-lg"
            >
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link
              to="/student-results"
              className="flex items-center gap-3 hover:bg-indigo-800 p-3 rounded-lg"
            >
              <FileText size={20} /> My Results
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/teacher-dashboard"
              className="flex items-center gap-3 hover:bg-indigo-800 p-3 rounded-lg"
            >
              <ClipboardList size={20} /> View Submissions
            </Link>
            <Link
              to="/create-test"
              className="flex items-center gap-3 hover:bg-indigo-800 p-3 rounded-lg"
            >
              <PlusCircle size={20} /> Create Test
            </Link>
          </>
        )}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 text-red-300 hover:text-red-100 mt-auto p-3"
      >
        <LogOut size={20} /> Logout
      </button>
    </div>
  );
};

export default Sidebar;
