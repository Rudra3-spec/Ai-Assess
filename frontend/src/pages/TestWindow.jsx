import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import toast from "react-hot-toast";
import { ArrowLeft, Send } from "lucide-react";
import SpeechInput from "../components/SpeechInput";
import api, { errorMessage, getStoredUser } from "../lib/api";

const TestWindow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/tests/${id}`)
      .then(({ data }) => {
        setTest(data);
        setAnswers(data.questions.map((question) => ({
          questionId: question._id,
          answerText: "",
        })));
      })
      .catch((error) => {
        toast.error(errorMessage(error, "Could not load this assessment."));
        navigate("/student-dashboard");
      });
  }, [id, navigate]);

  const updateAnswer = (index, answerText) => {
    setAnswers((current) =>
      current.map((answer, answerIndex) =>
        answerIndex === index ? { ...answer, answerText: answerText || "" } : answer,
      ),
    );
  };

  const handleSubmit = async () => {
    if (answers.some((answer) => !answer.answerText.trim())) {
      toast.error("Answer every question before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/submissions", { testPaperId: id, answers });
      toast.success("Assessment submitted. Your teacher can now review it.");
      navigate("/student-dashboard");
    } catch (error) {
      toast.error(errorMessage(error, "Submission failed."));
    } finally {
      setSubmitting(false);
    }
  };

  if (!test) return <p className="p-10 text-center font-bold text-slate-400">Loading assessment...</p>;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <button onClick={() => navigate("/student-dashboard")} className="mb-5 flex items-center gap-2 font-bold text-slate-500 hover:text-indigo-600"><ArrowLeft size={18} /> Exit assessment</button>
        <header className="rounded-3xl bg-slate-950 p-7 text-white shadow-xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-300">{test.domain}</p>
          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h1 className="text-3xl font-black">{test.title}</h1>
            <p className="text-sm text-slate-400">{getStoredUser()?.name} · {test.questions.length} questions</p>
          </div>
        </header>

        <div className="mt-6 space-y-6">
          {test.questions.map((question, index) => (
            <section key={question._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-5">
                <h2 className="text-lg font-bold text-slate-800"><span className="mr-2 text-indigo-600">Q{index + 1}.</span>{question.questionText}</h2>
                <span className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-500">{question.maxMarks} marks</span>
              </div>
              <div className="mt-5">
                {question.type === "code" ? (
                  <div className="overflow-hidden rounded-2xl border border-slate-300">
                    <Editor height="360px" defaultLanguage="javascript" theme="vs-dark" value={answers[index]?.answerText} onChange={(value) => updateAnswer(index, value)} options={{ fontSize: 14, minimap: { enabled: false }, automaticLayout: true }} />
                  </div>
                ) : question.type === "speech" ? (
                  <SpeechInput onSpeechEnd={(transcript) => updateAnswer(index, transcript)} />
                ) : question.type === "mcq" ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => (
                      <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${answers[index]?.answerText === option ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-indigo-200"}`}>
                        <input type="radio" name={`question-${question._id}`} checked={answers[index]?.answerText === option} onChange={() => updateAnswer(index, option)} />
                        <span className="font-black text-slate-400">{String.fromCharCode(65 + optionIndex)}</span>
                        <span className="font-medium text-slate-700">{option}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea rows={7} value={answers[index]?.answerText} onChange={(event) => updateAnswer(index, event.target.value)} placeholder="Write a clear, complete response..." className="w-full rounded-2xl border-2 border-slate-200 p-4 outline-none focus:border-indigo-500" />
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl bg-white p-6 shadow-sm sm:flex-row">
          <p className="text-sm text-slate-500">Review every response. Submission is final.</p>
          <button onClick={handleSubmit} disabled={submitting} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 font-black text-white hover:bg-indigo-700 disabled:opacity-60">
            <Send size={18} /> {submitting ? "Submitting..." : "Final submission"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default TestWindow;
