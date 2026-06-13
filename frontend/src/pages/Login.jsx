import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Lock, LogIn, Mail } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/login", formData);
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success(`Welcome back, ${data.name}.`);
      navigate(data.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard");
    } catch (error) {
      toast.error(errorMessage(error, "Login failed."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600"><LogIn size={24} /></div>
          <h1 className="mt-4 text-3xl font-black text-slate-900">Sign in</h1>
          <p className="text-slate-500">Access your assessment dashboard</p>
        </div>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="relative block">
            <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input type="email" autoComplete="email" placeholder="Email address" className="w-full rounded-xl border border-slate-200 p-3 pl-10 outline-none focus:border-indigo-500" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required />
          </label>
          <label className="relative block">
            <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input type="password" autoComplete="current-password" placeholder="Password" className="w-full rounded-xl border border-slate-200 p-3 pl-10 outline-none focus:border-indigo-500" value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} required />
          </label>
          <button disabled={submitting} className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? "Signing in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">No account? <Link to="/signup" className="font-bold text-indigo-600">Create one</Link></p>
      </div>
    </div>
  );
};

export default Login;
