import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom"; // Added Link
import toast from "react-hot-toast";
import { LogIn, Mail, Lock } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
      );
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success(`Welcome back, ${data.name}!`);

      // Redirect based on role
      navigate(
        data.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard",
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <LogIn size={24} />
          </div>
          <h2 className="mt-4 text-3xl font-black text-gray-900">Sign in</h2>
          <p className="text-gray-500">Access your assessment dashboard</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative">
              <Mail
                className="absolute left-3 top-3.5 text-gray-400"
                size={18}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-gray-200 p-3 pl-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="relative">
              <Lock
                className="absolute left-3 top-3.5 text-gray-400"
                size={18}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-xl border border-gray-200 p-3 pl-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
              />
            </div>
          </div>

          <button className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 active:scale-[0.98]">
            Login
          </button>
        </form>

        {/* --- THIS IS THE MISSING SIGNUP LINK --- */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
