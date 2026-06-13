import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { GraduationCap, Lock, Mail, User, UserPlus } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const update = (key, value) => setFormData((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/register", formData);
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success("Account created.");
      navigate(data.role === "teacher" ? "/teacher-dashboard" : "/student-dashboard");
    } catch (error) {
      toast.error(errorMessage(error, "Registration failed."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600"><UserPlus size={24} /></div>
          <h1 className="mt-4 text-3xl font-black text-slate-900">Create account</h1>
          <p className="text-slate-500">Build or take smarter assessments</p>
        </div>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <Field icon={User} type="text" placeholder="Full name" value={formData.name} onChange={(value) => update("name", value)} autoComplete="name" />
          <Field icon={Mail} type="email" placeholder="Email address" value={formData.email} onChange={(value) => update("email", value)} autoComplete="email" />
          <Field icon={Lock} type="password" placeholder="Password (8+ characters)" value={formData.password} onChange={(value) => update("password", value)} autoComplete="new-password" minLength={8} />
          <div className="flex gap-2 rounded-xl bg-slate-100 p-1" aria-label="Account role">
            <RoleButton active={formData.role === "student"} onClick={() => update("role", "student")} icon={GraduationCap}>Student</RoleButton>
            <RoleButton active={formData.role === "teacher"} onClick={() => update("role", "teacher")} icon={User}>Teacher</RoleButton>
          </div>
          <button disabled={submitting} className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white hover:bg-indigo-700 disabled:opacity-60">
            {submitting ? "Creating account..." : "Sign up"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already registered? <Link to="/login" className="font-bold text-indigo-600">Login</Link></p>
      </div>
    </div>
  );
};

const Field = ({ icon: Icon, onChange, ...props }) => (
  <label className="relative block">
    <Icon className="absolute left-3 top-3.5 text-slate-400" size={18} />
    <input {...props} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-slate-200 p-3 pl-10 outline-none focus:border-indigo-500" required />
  </label>
);

const RoleButton = ({ active, children, icon: Icon, onClick }) => (
  <button type="button" onClick={onClick} className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 font-bold ${active ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500"}`}>
    <Icon size={18} /> {children}
  </button>
);

export default Signup;
