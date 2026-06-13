import { Link } from "react-router-dom";
import { BarChart3, Brain, Code2, FileUp, Mic, Sparkles } from "lucide-react";

const features = [
  { icon: Code2, title: "Multi-domain testing", text: "Coding, essays, speech, aptitude, and MCQs in one focused workspace." },
  { icon: Brain, title: "Meaning-aware grading", text: "Gemini evaluates reasoning and intent, not only keywords or perfect syntax." },
  { icon: BarChart3, title: "Actionable reports", text: "Every graded answer includes a score, strength, weakness, and next step." },
  { icon: FileUp, title: "PDF question generation", text: "Turn a syllabus chapter or slide deck into an editable assessment blueprint." },
  { icon: Mic, title: "Vocal assessment", text: "Capture speech responses through browser transcription and review them like any answer." },
  { icon: Sparkles, title: "Teacher-controlled AI", text: "Teachers review AI output before publishing results to students." },
];

const LandingPage = () => (
  <div className="min-h-screen overflow-hidden bg-slate-950 text-slate-200">
    <nav className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3 text-xl font-black text-white"><span className="rounded-xl bg-indigo-600 p-2"><Brain size={21} /></span>AI Assess</Link>
        <div className="flex items-center gap-3"><Link to="/login" className="px-4 py-2 font-bold text-slate-300 hover:text-white">Login</Link><Link to="/signup" className="rounded-xl bg-white px-5 py-3 font-black text-slate-950 hover:bg-indigo-400 hover:text-white">Get started</Link></div>
      </div>
    </nav>

    <main>
      <section className="relative px-6 py-28 text-center sm:py-36">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-indigo-300"><Sparkles size={14} /> Assessment intelligence for real classrooms</p>
          <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight text-white sm:text-7xl">Grade the thinking,<br /><span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">not just the syntax.</span></h1>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-400">Create rich assessments, generate questions from course PDFs, and turn student answers into transparent feedback teachers can review and trust.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Link to="/signup" className="rounded-2xl bg-indigo-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-indigo-950 hover:bg-indigo-500">Create an assessment</Link><Link to="/login" className="rounded-2xl border border-slate-700 px-8 py-4 text-lg font-black text-white hover:border-slate-500">Open dashboard</Link></div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 pb-28">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7"><span className="inline-flex rounded-2xl bg-indigo-500/10 p-3 text-indigo-300"><Icon size={24} /></span><h2 className="mt-5 text-xl font-black text-white">{title}</h2><p className="mt-3 leading-relaxed text-slate-400">{text}</p></article>)}
        </div>
      </section>
    </main>

    <footer className="border-t border-slate-900 px-6 py-8 text-center text-sm text-slate-600">AI Assessment Platform · Gemini-powered evaluation with teacher oversight</footer>
  </div>
);

export default LandingPage;
