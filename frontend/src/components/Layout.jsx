// import { useNavigate, Link } from "react-router-dom";
// import {
//   LayoutDashboard,
//   FilePlus,
//   ClipboardCheck,
//   LogOut,
//   User,
// } from "lucide-react";

// const Layout = ({ children }) => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("userInfo"));

//   const logout = () => {
//     localStorage.removeItem("userInfo");
//     navigate("/");
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-64 bg-indigo-900 text-white flex flex-col p-6 shadow-xl">
//         <div className="text-2xl font-black mb-10 flex items-center gap-2">
//           <span className="bg-white text-indigo-900 p-1 rounded">AI</span>{" "}
//           Assess
//         </div>

//         <nav className="flex-1 space-y-4">
//           {user?.role === "teacher" ? (
//             <>
//               <Link
//                 to="/teacher-dashboard"
//                 className="flex items-center gap-3 p-3 hover:bg-indigo-800 rounded-lg transition"
//               >
//                 <ClipboardCheck size={20} /> Submissions
//               </Link>
//               <Link
//                 to="/create-test"
//                 className="flex items-center gap-3 p-3 hover:bg-indigo-800 rounded-lg transition"
//               >
//                 <FilePlus size={20} /> Create Test
//               </Link>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/student-dashboard"
//                 className="flex items-center gap-3 p-3 hover:bg-indigo-800 rounded-lg transition"
//               >
//                 <LayoutDashboard size={20} /> Take Test
//               </Link>
//               <Link
//                 to="/student-results"
//                 className="flex items-center gap-3 p-3 hover:bg-indigo-800 rounded-lg transition"
//               >
//                 <ClipboardCheck size={20} /> My Results
//               </Link>
//             </>
//           )}
//         </nav>

//         <div className="mt-auto border-t border-indigo-700 pt-6">
//           <div className="flex items-center gap-3 mb-4">
//             <div className="bg-indigo-700 p-2 rounded-full">
//               <User size={20} />
//             </div>
//             <div className="text-sm truncate font-medium">{user?.name}</div>
//           </div>
//           <button
//             onClick={logout}
//             className="flex items-center gap-3 p-3 w-full text-red-300 hover:bg-red-900/30 rounded-lg transition"
//           >
//             <LogOut size={20} /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <main className="flex-1 overflow-y-auto p-10">{children}</main>
//     </div>
//   );
// };

// export default Layout;

import { useNavigate, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FilePlus,
  ClipboardCheck,
  LogOut,
  User,
  GraduationCap,
} from "lucide-react";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  const logout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  // Helper function to figure out if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar navigation element */}
      <aside className="w-64 bg-indigo-950 text-white flex flex-col p-6 shadow-xl z-20">
        <div className="text-2xl font-black mb-12 flex items-center gap-2 tracking-tighter">
          <div className="bg-white text-indigo-950 px-2 py-0.5 rounded font-black italic text-xl shadow-sm">
            AI
          </div>
          <span>Assess</span>
        </div>

        <nav className="flex-1 space-y-2">
          {user?.role === "teacher" ? (
            <>
              <Link
                to="/teacher-dashboard"
                className={`flex items-center gap-3 p-3.5 rounded-xl font-bold text-sm tracking-tight transition-all ${
                  isActive("/teacher-dashboard")
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                    : "text-indigo-200 hover:bg-indigo-900/50 hover:text-white"
                }`}
              >
                <ClipboardCheck size={18} /> Submissions
              </Link>
              <Link
                to="/create-test"
                className={`flex items-center gap-3 p-3.5 rounded-xl font-bold text-sm tracking-tight transition-all ${
                  isActive("/create-test")
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                    : "text-indigo-200 hover:bg-indigo-900/50 hover:text-white"
                }`}
              >
                <FilePlus size={18} /> Create Test
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/student-dashboard"
                className={`flex items-center gap-3 p-3.5 rounded-xl font-bold text-sm tracking-tight transition-all ${
                  isActive("/student-dashboard")
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                    : "text-indigo-200 hover:bg-indigo-900/50 hover:text-white"
                }`}
              >
                <LayoutDashboard size={18} /> Take Test
              </Link>
              <Link
                to="/student-results"
                className={`flex items-center gap-3 p-3.5 rounded-xl font-bold text-sm tracking-tight transition-all ${
                  isActive("/student-results")
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                    : "text-indigo-200 hover:bg-indigo-900/50 hover:text-white"
                }`}
              >
                <GraduationCap size={18} /> My Results
              </Link>
            </>
          )}
        </nav>

        {/* User profile tracking information card */}
        <div className="mt-auto border-t border-indigo-900/60 pt-6">
          <div className="flex items-center gap-3 mb-5 p-1">
            <div className="bg-indigo-900 text-indigo-300 p-2.5 rounded-xl border border-indigo-800/50">
              <User size={18} />
            </div>
            <div className="text-sm truncate font-bold text-white tracking-tight">
              {user?.name}
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 p-3.5 w-full text-red-300 hover:bg-red-950/40 rounded-xl font-bold text-sm transition-all"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Render Box */}
      <main className="flex-1 overflow-y-auto p-10 h-screen">{children}</main>
    </div>
  );
};

export default Layout;
