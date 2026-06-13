import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BookOpen, CheckCircle2 } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);
  const [submittedIds, setSubmittedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/tests"), api.get("/submissions/mine")])
      .then(([testsResponse, submissionsResponse]) => {
        setTests(testsResponse.data);
        setSubmittedIds(new Set(submissionsResponse.data.map((item) => item.testPaper)));
      })
      .catch((error) => toast.error(errorMessage(error, "Could not load assessments.")))
      .finally(() => setLoading(false));
  }, []);

  const available = useMemo(
    () => tests.filter((test) => !submittedIds.has(test._id)),
    [tests, submittedIds],
  );

  if (loading) return <p className="p-10 text-center font-bold text-slate-400">Loading assessments...</p>;

  return (
    <div className="mx-auto max-w-6xl p-2 sm:p-6">
      <h1 className="text-3xl font-black text-slate-900">Available assessments</h1>
      <p className="mt-2 text-slate-500">Choose an assessment. Each one can be submitted once.</p>
      {available.length === 0 ? (
        <div className="mt-10 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-14 text-center">
          <CheckCircle2 className="mx-auto text-emerald-500" size={42} />
          <p className="mt-4 font-bold text-slate-600">You are all caught up.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {available.map((test) => (
            <article key={test._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <BookOpen className="text-indigo-600" />
              <p className="mt-5 text-xs font-black uppercase tracking-widest text-indigo-600">{test.domain}</p>
              <h2 className="mt-2 text-xl font-black text-slate-900">{test.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{test.questions.length} questions</p>
              <Link to={`/test/${test._id}`} className="mt-6 block rounded-xl bg-indigo-600 py-3 text-center font-bold text-white hover:bg-indigo-700">Start assessment</Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
