import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeft, CheckCircle2, ChevronRight, Lightbulb, Play, Search, Target, Trash2, X, Zap } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const maxScore = (submission) =>
  submission.testPaper?.questions?.reduce((total, question) => total + question.maxMarks, 0) || 0;

const TeacherSubmissions = () => {
  const [tests, setTests] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [testsResponse, submissionsResponse] = await Promise.all([
        api.get("/tests"),
        api.get("/submissions/all"),
      ]);
      setTests(testsResponse.data);
      setSubmissions(submissionsResponse.data);
    } catch (error) {
      toast.error(errorMessage(error, "Could not load teacher dashboard."));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const visibleSubmissions = useMemo(
    () => submissions.filter((submission) =>
      submission.testPaper?._id === selectedTestId &&
      submission.student?.name?.toLowerCase().includes(search.toLowerCase())),
    [search, selectedTestId, submissions],
  );

  const removeTest = async (event, testId) => {
    event.stopPropagation();
    if (!window.confirm("Delete this assessment and every related submission?")) return;
    try {
      await api.delete(`/tests/${testId}`);
      toast.success("Assessment deleted.");
      await load();
    } catch (error) {
      toast.error(errorMessage(error, "Delete failed."));
    }
  };

  const evaluate = async () => {
    setBusy(true);
    const toastId = toast.loading("Gemini is grading this submission...");
    try {
      const { data } = await api.post("/ai/evaluate", { submissionId: selectedSubmission._id });
      setSelectedSubmission((current) => ({
        ...current,
        ...data.submission,
        student: current.student,
        testPaper: current.testPaper,
      }));
      toast.success("Evaluation complete.", { id: toastId });
      await load();
    } catch (error) {
      toast.error(errorMessage(error, "AI evaluation failed."), { id: toastId });
    } finally {
      setBusy(false);
    }
  };

  const publish = async () => {
    setBusy(true);
    try {
      const { data } = await api.put(`/submissions/${selectedSubmission._id}/publish`);
      setSelectedSubmission(data.submission);
      toast.success("Result published to the student.");
      await load();
    } catch (error) {
      toast.error(errorMessage(error, "Could not publish result."));
    } finally {
      setBusy(false);
    }
  };

  if (!selectedTestId) {
    return (
      <div className="mx-auto max-w-6xl p-2 sm:p-6">
        <h1 className="text-3xl font-black text-slate-900">Your assessments</h1>
        <p className="mt-2 text-slate-500">Open an assessment to grade and publish student work.</p>
        {tests.length === 0 ? <Empty text="No assessments yet. Create your first one from the sidebar." /> : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tests.map((test) => (
              <article key={test._id} onClick={() => setSelectedTestId(test._id)} className="group relative cursor-pointer rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg">
                <button aria-label={`Delete ${test.title}`} onClick={(event) => removeTest(event, test._id)} className="absolute right-5 top-5 rounded-xl bg-rose-50 p-2 text-rose-400 opacity-0 transition group-hover:opacity-100"><Trash2 size={18} /></button>
                <p className="text-xs font-black uppercase tracking-widest text-indigo-600">{test.domain}</p>
                <h2 className="mt-3 pr-8 text-xl font-black text-slate-900">{test.title}</h2>
                <div className="mt-6 flex items-center justify-between text-sm font-bold text-slate-400"><span>{test.questions.length} questions</span><ChevronRight /></div>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-2 sm:p-6">
      <button onClick={() => { setSelectedTestId(null); setSearch(""); }} className="flex items-center gap-2 font-bold text-slate-500 hover:text-indigo-600"><ArrowLeft size={18} /> Back to assessments</button>
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-3xl font-black text-slate-900">Student submissions</h1>
        <label className="relative"><Search className="absolute left-3 top-3 text-slate-400" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search student" className="rounded-xl border-2 border-slate-200 py-2.5 pl-10 pr-4 outline-none focus:border-indigo-500" /></label>
      </div>
      {visibleSubmissions.length === 0 ? <Empty text="No submissions found for this assessment." /> : (
        <div className="mt-7 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-400"><tr><th className="p-5">Student</th><th className="p-5">Status</th><th className="p-5">Score</th><th className="p-5 text-right">Action</th></tr></thead>
            <tbody>{visibleSubmissions.map((submission) => (
              <tr key={submission._id} className="border-t border-slate-100">
                <td className="p-5 font-bold text-slate-700">{submission.student?.name}</td>
                <td className="p-5"><Status status={submission.status} /></td>
                <td className="p-5 font-black text-slate-700">{submission.status === "Pending" ? "Not graded" : `${submission.totalScore} / ${maxScore(submission)}`}</td>
                <td className="p-5 text-right"><button onClick={() => setSelectedSubmission(submission)} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-black text-white hover:bg-indigo-700">View response</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {selectedSubmission && <SubmissionModal submission={selectedSubmission} busy={busy} onClose={() => setSelectedSubmission(null)} onEvaluate={evaluate} onPublish={publish} />}
    </div>
  );
};

const Status = ({ status }) => {
  const styles = status === "Published" ? "bg-emerald-100 text-emerald-700" : status === "Graded" ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700";
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${styles}`}>{status}</span>;
};

const Empty = ({ text }) => <div className="mt-8 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center font-bold text-slate-400">{text}</div>;

const SubmissionModal = ({ submission, busy, onClose, onEvaluate, onPublish }) => {
  const questionMap = new Map(submission.testPaper?.questions?.map((question) => [question._id, question]));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button onClick={onClose} className="float-right text-slate-400 hover:text-slate-900"><X /></button>
        <h2 className="text-3xl font-black text-slate-900">{submission.student?.name}</h2>
        <p className="mt-1 text-sm font-bold text-indigo-600">{submission.testPaper?.title}</p>
        <div className="mt-8 space-y-8">
          {submission.answers.map((answer, index) => {
            const question = questionMap.get(answer.questionId) || submission.testPaper?.questions?.[index];
            return (
              <section key={answer.questionId || index} className="border-b border-slate-100 pb-8">
                <div className="flex justify-between gap-4"><h3 className="font-bold text-slate-800">Q{index + 1}. {question?.questionText}</h3>{submission.status !== "Pending" && <span className="whitespace-nowrap font-black text-indigo-600">{answer.marksObtained} / {question?.maxMarks}</span>}</div>
                <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 font-sans text-sm text-slate-700">{answer.answerText}</pre>
                {submission.status !== "Pending" && <div className="mt-4 grid gap-3 md:grid-cols-3"><Feedback icon={Zap} tone="green" title="Strong point">{answer.strongPoint}</Feedback><Feedback icon={Target} tone="red" title="Weak point">{answer.weakPoint}</Feedback><Feedback icon={Lightbulb} tone="blue" title="Suggestion">{answer.suggestion}</Feedback></div>}
              </section>
            );
          })}
        </div>
        <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-2xl font-black text-slate-900">{submission.status === "Pending" ? "Awaiting evaluation" : `${submission.totalScore} / ${maxScore(submission)} marks`}</p>
          {submission.status === "Pending" && <button disabled={busy} onClick={onEvaluate} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-black text-white disabled:opacity-60"><Play size={18} /> Run AI evaluation</button>}
          {submission.status === "Graded" && <button disabled={busy} onClick={onPublish} className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-black text-white disabled:opacity-60"><CheckCircle2 size={18} /> Publish result</button>}
          {submission.status === "Published" && <Status status="Published" />}
        </div>
      </div>
    </div>
  );
};

const Feedback = ({ children, icon: Icon, title, tone }) => {
  const tones = { green: "bg-emerald-50 text-emerald-900", red: "bg-rose-50 text-rose-900", blue: "bg-blue-50 text-blue-900" };
  return <div className={`rounded-2xl p-4 text-sm ${tones[tone]}`}><p className="mb-2 flex items-center gap-2 text-xs font-black uppercase"><Icon size={14} /> {title}</p>{children}</div>;
};

export default TeacherSubmissions;
