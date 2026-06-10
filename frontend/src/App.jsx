// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// // Layout & Components
// import Layout from "./components/Layout";
// import ProtectedRoute from "./components/ProtectedRoute";

// // Pages
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import StudentDashboard from "./pages/StudentDashboard";
// import StudentResults from "./pages/StudentResults";
// import TestWindow from "./pages/TestWindow";
// import TeacherSubmissions from "./pages/TeacherSubmissions";
// import CreateTest from "./pages/CreateTest";

// /**
//  * Helper component to redirect logged-in users away from Auth pages
//  */
// const AuthRoute = ({ children }) => {
//   const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//   if (userInfo) {
//     return (
//       <Navigate
//         to={
//           userInfo.role === "teacher"
//             ? "/teacher-dashboard"
//             : "/student-dashboard"
//         }
//         replace
//       />
//     );
//   }
//   return children;
// };

// function App() {
//   return (
//     <Router>
//       {/* Global Toast Notifications */}
//       <Toaster
//         position="top-center"
//         reverseOrder={false}
//         toastOptions={{
//           duration: 3000,
//           style: { borderRadius: "12px", background: "#333", color: "#fff" },
//         }}
//       />

//       <Routes>
//         {/* --- PUBLIC / AUTH ROUTES --- */}
//         <Route
//           path="/"
//           element={
//             <AuthRoute>
//               <Login />
//             </AuthRoute>
//           }
//         />
//         <Route
//           path="/signup"
//           element={
//             <AuthRoute>
//               <Signup />
//             </AuthRoute>
//           }
//         />

//         {/* --- STUDENT PROTECTED ROUTES --- */}
//         <Route
//           path="/student-dashboard"
//           element={
//             <ProtectedRoute roleRequired="student">
//               <Layout>
//                 <StudentDashboard />
//               </Layout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/student-results"
//           element={
//             <ProtectedRoute roleRequired="student">
//               <Layout>
//                 <StudentResults />
//               </Layout>
//             </ProtectedRoute>
//           }
//         />
//         {/* Full-screen mode for assessments to improve student focus */}
//         <Route
//           path="/test/:id"
//           element={
//             <ProtectedRoute roleRequired="student">
//               <TestWindow />
//             </ProtectedRoute>
//           }
//         />

//         {/* --- TEACHER PROTECTED ROUTES --- */}
//         <Route
//           path="/teacher-dashboard"
//           element={
//             <ProtectedRoute roleRequired="teacher">
//               <Layout>
//                 <TeacherSubmissions />
//               </Layout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/create-test"
//           element={
//             <ProtectedRoute roleRequired="teacher">
//               <Layout>
//                 <CreateTest />
//               </Layout>
//             </ProtectedRoute>
//           }
//         />

//         {/* --- CATCH-ALL REDIRECT --- */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Layout & Components
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import LandingPage from "./pages/LandingPage"; // ✅ Import Landing Page
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import StudentResults from "./pages/StudentResults";
import TestWindow from "./pages/TestWindow";
import TeacherSubmissions from "./pages/TeacherSubmissions";
import CreateTest from "./pages/CreateTest";

/**
 * Helper component to redirect logged-in users away from Public pages
 * to their specific dashboards.
 */
const AuthRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  if (userInfo) {
    return (
      <Navigate
        to={
          userInfo.role === "teacher"
            ? "/teacher-dashboard"
            : "/student-dashboard"
        }
        replace
      />
    );
  }
  return children;
};

function App() {
  return (
    <Router>
      {/* Global Toast Notifications */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: { borderRadius: "12px", background: "#333", color: "#fff" },
        }}
      />

      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        {/* Landing Page is now the default entry point */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth pages redirect to dashboard if user is already logged in */}
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthRoute>
              <Signup />
            </AuthRoute>
          }
        />

        {/* --- STUDENT PROTECTED ROUTES --- */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute roleRequired="student">
              <Layout>
                <StudentDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-results"
          element={
            <ProtectedRoute roleRequired="student">
              <Layout>
                <StudentResults />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:id"
          element={
            <ProtectedRoute roleRequired="student">
              <TestWindow />
            </ProtectedRoute>
          }
        />

        {/* --- TEACHER PROTECTED ROUTES --- */}
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute roleRequired="teacher">
              <Layout>
                <TeacherSubmissions />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-test"
          element={
            <ProtectedRoute roleRequired="teacher">
              <Layout>
                <CreateTest />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* --- CATCH-ALL REDIRECT --- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
