import React from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  Cpu,
  Zap,
  BarChart3,
  Globe,
  Target,
  ArrowRight,
} from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-white overflow-x-hidden relative">
      {/* --- BACKDROP GLOWS --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-950/20 blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] rounded-full bg-purple-950/15 blur-[150px]"></div>
      </div>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-950/50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
              <Brain className="text-white" size={22} />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic text-white">
              AI Assess
            </span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
            <a
              href="#features"
              className="hover:text-indigo-400 transition-colors"
            >
              Features
            </a>
            {/* ✅ WORKFLOW BUTTON REMOVED */}
            <Link
              to="/login"
              className="bg-white text-slate-950 px-6 py-3 rounded-xl hover:bg-indigo-400 hover:text-white transition-all font-black shadow-xl shadow-white/5"
            >
              Launch App
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-52 pb-28 px-6 z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2.5 bg-indigo-500/10 border border-indigo-500/20 px-5 py-2.5 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-[0.25em] mb-12 shadow-inner animate-pulse-slow">
            <Zap size={14} fill="currentColor" /> Unified Evaluation
            Intelligence
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-12 text-white">
            Grade Logic, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-violet-300 to-indigo-300">
              Not Just Syntax.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
            AI Assess translates complex student answers—from code to
            essays—into instant, actionable scores. Our Gemini-driven engine
            understands reasoning, not just keywords.
          </p>
          <div className="flex justify-center">
            <Link
              to="/login"
              className="group relative bg-indigo-600 text-white px-14 py-7 rounded-2xl font-black text-xl flex items-center gap-3.5 hover:bg-indigo-500 transition-all shadow-[0_0_50px_-10px_rgba(79,70,229,0.55)] active:scale-95"
            >
              Instant AI Feedback
              <Target
                size={22}
                className="group-hover:translate-x-1.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* --- BENTO FEATURE GRID (DARK PROFESSIONAL) --- */}
      <section
        id="features"
        className="relative max-w-7xl mx-auto px-6 py-24 z-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Feature: Semantic Intelligence */}
          <div className="md:col-span-2 bg-slate-900/50 backdrop-blur-lg border border-slate-800 rounded-[3.5rem] p-12 flex flex-col justify-between relative group overflow-hidden hover:border-indigo-500/30 transition-colors">
            <div className="z-10 relative">
              <div className="bg-indigo-500/10 w-16 h-16 rounded-3xl flex items-center justify-center mb-10 border border-indigo-500/20 shadow-inner">
                <Cpu className="text-indigo-400" size={32} />
              </div>
              <h3 className="text-4xl font-black mb-6 text-white tracking-tight">
                Understanding, Not Matching.
              </h3>
              <p className="text-slate-400 text-xl max-w-lg leading-relaxed font-medium">
                Our AI analyzes the semantic reasoning of an answer. It
                identifies conceptual clarity, even when students use diverse
                phrasing or unconventional approaches.
              </p>
            </div>
            {/* Subdued Glow Effect */}
            <div className="absolute -bottom-28 -right-28 bg-indigo-600/10 w-96 h-96 rounded-full blur-[110px] group-hover:bg-indigo-500/15 transition-all duration-700"></div>
          </div>

          {/* Feature 2: Insights */}
          <div className="bg-indigo-600 rounded-[3.5rem] p-12 text-white flex flex-col justify-between shadow-2xl shadow-indigo-950/25 hover:scale-[1.03] transition-transform">
            <div className="bg-white/10 w-16 h-16 rounded-3xl flex items-center justify-center mb-8 border border-white/10 shadow-inner">
              <BarChart3 className="text-white" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">
                Actionable Insights
              </h3>
              <p className="text-indigo-100 text-sm leading-relaxed font-medium">
                Automated identification of conceptual strength and weaknesses
                with specific improvement suggestions.
              </p>
            </div>
          </div>

          {/* Feature 3: Domains */}
          <div className="bg-slate-900/50 backdrop-blur-lg border border-slate-800 rounded-[3.5rem] p-12 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div className="bg-slate-800 w-16 h-16 rounded-3xl flex items-center justify-center shadow-inner mb-8">
              <Globe className="text-indigo-400" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-4 text-white tracking-tight">
                Omni-Domain
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Native support for evaluating code (Python, JS, Java), Math,
                Essay structure, and verbal logic.
              </p>
            </div>
          </div>

          {/* Feature 4: Efficiency */}
          <div className="md:col-span-2 bg-slate-900/50 backdrop-blur-lg border border-slate-800 rounded-[3.5rem] p-12 flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="bg-slate-800 w-16 h-16 rounded-3xl flex items-center justify-center mb-8">
                <Brain className="text-emerald-400" size={32} />
              </div>
              <h3 className="text-3xl font-black mb-4 text-white tracking-tight">
                90% Grading Reduction
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                AI creates the initial draft; teachers refine and confirm. Keep
                total control while reclaiming hundreds of hours.
              </p>
            </div>
            {/* ✅ QUOTE SECTION SIMPLIFIED AND ITALICS REMOVED */}
            <div className="flex-1 bg-slate-950/70 rounded-3xl p-8 border border-slate-800 text-slate-300 text-base shadow-inner relative leading-relaxed font-medium">
              "AI Assess bridged the gap between a student's 'almost right' and
              a teacher’s 'perfectly understood,' capturing the precise
              heartbeat of the student's reasoning."
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="relative max-w-7xl mx-auto px-6 py-28 border-t border-slate-900 z-10 flex flex-col md:flex-row justify-between items-center gap-16">
        <div className="flex items-center gap-3">
          <div className="bg-slate-800 p-2.5 rounded-xl">
            <Brain className="text-indigo-400" size={20} />
          </div>
          <span className="font-black uppercase tracking-[0.3em] text-sm text-white">
            AI Assess
          </span>
        </div>
        <p className="text-slate-600 text-[10px] font-black tracking-widest uppercase">
          © 2026 Crafted — Gemini-Powered Intelligence
        </p>
        <div className="flex gap-10 text-[10px] font-black uppercase tracking-widest text-slate-500">
          <a
            href="https://www.linkedin.com/in/rudraksh-11a51b368/"
            className="hover:text-indigo-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
