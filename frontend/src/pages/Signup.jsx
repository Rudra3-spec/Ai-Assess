import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  UserPlus,
  Mail,
  Lock,
  User as UserIcon,
  GraduationCap,
} from "lucide-react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
      );
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success("Account created successfully!");
      navigate(
        data.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard",
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl border border-gray-100">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <UserPlus size={24} />
          </div>
          <h2 className="mt-4 text-3xl font-black text-gray-900">
            Create Account
          </h2>
          <p className="text-gray-500">Join the AI assessment revolution</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="relative">
            <UserIcon
              className="absolute left-3 top-3.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-xl border border-gray-200 p-3 pl-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-gray-200 p-3 pl-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-gray-200 p-3 pl-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          <div className="flex gap-4 p-1 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "student" })}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${formData.role === "student" ? "bg-white shadow-sm text-indigo-600 font-bold" : "text-gray-500"}`}
            >
              <GraduationCap size={18} /> Student
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "teacher" })}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${formData.role === "teacher" ? "bg-white shadow-sm text-indigo-600 font-bold" : "text-gray-500"}`}
            >
              <UserIcon size={18} /> Teacher
            </button>
          </div>

          <button className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 hover:underline font-bold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
