import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ClipboardCheck, FilePlus, GraduationCap, LayoutDashboard, LogOut, Menu, User, X } from "lucide-react";
import { getStoredUser } from "../lib/api";

const Layout = ({ children }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = getStoredUser();

  const logout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };
  const links = user?.role === "teacher"
    ? [{ to: "/teacher-dashboard", label: "Submissions", icon: ClipboardCheck }, { to: "/create-test", label: "Create test", icon: FilePlus }]
    : [{ to: "/student-dashboard", label: "Take test", icon: LayoutDashboard }, { to: "/student-results", label: "My results", icon: GraduationCap }];

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <button onClick={() => setOpen(true)} className="fixed left-4 top-4 z-30 rounded-xl bg-slate-950 p-3 text-white shadow-lg lg:hidden" aria-label="Open navigation"><Menu /></button>
      {open && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-950 p-6 text-white shadow-xl transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <button onClick={() => setOpen(false)} className="absolute right-4 top-4 text-slate-400 lg:hidden" aria-label="Close navigation"><X /></button>
        <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-tight"><span className="rounded bg-white px-2 py-0.5 text-slate-950">AI</span> Assess</Link>
        <nav className="mt-12 flex-1 space-y-2">
          {links.map(({ to, label, icon: Icon }) => <Link key={to} to={to} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl p-3.5 text-sm font-bold transition ${location.pathname === to ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}><Icon size={18} /> {label}</Link>)}
        </nav>
        <div className="border-t border-slate-800 pt-5">
          <div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-slate-800 p-2 text-indigo-300"><User size={18} /></span><div className="min-w-0"><p className="truncate text-sm font-bold">{user?.name}</p><p className="text-xs capitalize text-slate-500">{user?.role}</p></div></div>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl p-3 text-sm font-bold text-rose-300 hover:bg-rose-950/50"><LogOut size={18} /> Logout</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 pt-20 lg:h-screen lg:overflow-y-auto lg:p-10">{children}</main>
    </div>
  );
};

export default Layout;
