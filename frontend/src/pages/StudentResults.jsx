import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Award, ChevronRight, HelpCircle, Lightbulb, Target, X, Zap } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const totalMarks = (result) =>
  result.testPaper?.questions?.reduce((total, question) => total + question.maxMarks, 0) || 0;

const StudentResults = () => {
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/submissions/my-results")
      .then(({ data }) => setResults(data))
      .catch((error) => toast.error(errorMessage(error, "Could not load results.")))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-10 text-center font-bold text-slate-400">Loading published results...</p>;

  return (
    <div className="mx-auto max-w-5xl p-2 sm:p-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-6">
        <Award className="text-indigo-600" size={34} />
        <div><h1 className="text-3xl font-black text-slate-900">Performance reports</h1><p className="text-slate-500">Only results published by your teacher appear here.</p></div>
      </div>
      {results.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-14 text-center">
          <HelpCircle className="mx-auto text-slate-300" size={44} />
          <p className="mt-4 font-bold text-slate-400">No published results yet.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {results.map((result) => (
            <button key={result._id} onClick={() => setSelected(result)} className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-lg">
              <div><p className="text-xs font-black uppercase tracking-widest text-indigo-600">{result.testPaper?.domain}</p><h2 className="mt-2 text-xl font-black text-slate-900">{result.testPaper?.title}</h2><p className="mt-1 text-xs text-slate-400">{new Date(result.createdAt).toLocaleDateString()}</p></div>
              <div className="flex items-center gap-5"><p className="text-right"><span className="block text-xs font-black uppercase text-slate-400">Score</span><span className="text-2xl font-black text-slate-900">{result.totalScore} <small className="text-sm text-slate-400">/ {totalMarks(result)}</small></span></p><ChevronRight className="text-slate-400" /></div>
            </button>
          ))}
        </div>
      )}
      {selected && <ResultModal result={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

const ResultModal = ({ result, onClose }) => {
  const questionMap = new Map(result.testPaper?.questions?.map((question) => [question._id, question]));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button onClick={onClose} className="float-right text-slate-400 hover:text-slate-900"><X /></button>
        <p className="text-xs font-black uppercase tracking-widest text-indigo-600">{result.testPaper?.domain}</p>
        <h2 className="mt-2 text-3xl font-black text-slate-900">{result.testPaper?.title}</h2>
        <p className="mt-2 text-xl font-black text-indigo-600">{result.totalScore} / {totalMarks(result)} marks</p>
        <div className="mt-8 space-y-8">
          {result.answers.map((answer, index) => {
            const question = questionMap.get(answer.questionId) || result.testPaper?.questions?.[index];
            return (
              <section key={answer.questionId || index} className="border-b border-slate-100 pb-8">
                <div className="flex justify-between gap-4"><h3 className="font-bold text-slate-800">Q{index + 1}. {question?.questionText}</h3><span className="whitespace-nowrap font-black text-indigo-600">{answer.marksObtained} / {question?.maxMarks}</span></div>
                <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 font-sans text-sm text-slate-700">{answer.answerText}</pre>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <Feedback icon={Zap} className="bg-emerald-50 text-emerald-900" title="Strong point">{answer.strongPoint}</Feedback>
                  <Feedback icon={Target} className="bg-rose-50 text-rose-900" title="Weak point">{answer.weakPoint}</Feedback>
                  <Feedback icon={Lightbulb} className="bg-blue-50 text-blue-900" title="Suggestion">{answer.suggestion}</Feedback>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Feedback = ({ children, className, icon: Icon, title }) => (
  <div className={`rounded-2xl p-4 text-sm ${className}`}><p className="mb-2 flex items-center gap-2 text-xs font-black uppercase"><Icon size={14} /> {title}</p>{children}</div>
);

export default StudentResults;
