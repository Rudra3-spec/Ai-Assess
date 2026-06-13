import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { BookOpen, FileUp, ListPlus, Plus, Sparkles, Trash2 } from "lucide-react";
import api, { errorMessage } from "../lib/api";

const DOMAINS = ["Coding", "Mathematics", "Speech", "Writing", "Aptitude", "MCQs"];
const QUESTION_TYPES = [
  ["subjective", "Essay / descriptive"],
  ["code", "Coding"],
  ["mcq", "Multiple choice"],
  ["speech", "Speech"],
];
const emptyQuestion = (domain) => ({
  questionText: "",
  maxMarks: domain === "MCQs" ? 1 : 10,
  idealAnswer: "",
  type: domain === "MCQs" ? "mcq" : domain === "Coding" ? "code" : domain === "Speech" ? "speech" : "subjective",
  options: domain === "MCQs" ? ["", "", "", ""] : [],
});

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const CreateTest = () => {
  const fileInput = useRef(null);
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState("Coding");
  const [questions, setQuestions] = useState([emptyQuestion("Coding")]);
  const [generating, setGenerating] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [fileName, setFileName] = useState("");

  const updateQuestion = (index, patch) => {
    setQuestions((current) =>
      current.map((question, questionIndex) =>
        questionIndex === index ? { ...question, ...patch } : question,
      ),
    );
  };

  const changeDomain = (nextDomain) => {
    setDomain(nextDomain);
    if (nextDomain === "MCQs") {
      setQuestions((current) =>
        current.map((question) => ({ ...question, ...emptyQuestion(nextDomain), questionText: question.questionText })),
      );
    }
  };

  const generateFromPdf = async (file) => {
    if (!file || file.type !== "application/pdf") {
      toast.error("Choose a PDF syllabus or slide deck.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("PDF size must be 10 MB or less.");
      return;
    }

    setGenerating(true);
    setFileName(file.name);
    try {
      const { data } = await api.post(
        "/ai/generate-assessment",
        {
          fileData: await fileToBase64(file),
          fileName: file.name,
          mimeType: file.type,
          questionCount: 8,
        },
        { timeout: 90000 },
      );
      const generatedDomain = DOMAINS.includes(data.domain) ? data.domain : "Writing";
      setTitle(data.title);
      setDomain(generatedDomain);
      setQuestions(
        data.questions.map((question) => ({
          questionText: String(question.questionText || ""),
          maxMarks: Math.max(1, Number(question.maxMarks) || 5),
          idealAnswer: String(question.idealAnswer || ""),
          type: ["code", "subjective", "mcq", "speech"].includes(question.type)
            ? question.type
            : "subjective",
          options: Array.isArray(question.options) ? question.options : [],
        })),
      );
      toast.success("Blueprint generated. Review it before publishing.");
    } catch (error) {
      toast.error(errorMessage(error, "Could not generate an assessment."));
    } finally {
      setGenerating(false);
    }
  };

  const publish = async (event) => {
    event.preventDefault();
    if (!questions.length) return toast.error("Add at least one question.");
    setPublishing(true);
    try {
      await api.post("/tests", { title, domain, questions });
      toast.success("Assessment published.");
      setTitle("");
      setDomain("Coding");
      setQuestions([emptyQuestion("Coding")]);
      setFileName("");
    } catch (error) {
      toast.error(errorMessage(error, "Failed to publish assessment."));
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl p-2 sm:p-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Create assessment</h1>
          <p className="mt-1 text-slate-500">Build manually or generate an editable blueprint from a PDF.</p>
        </div>
        <BookOpen className="text-indigo-600" size={38} />
      </div>

      <section className="mt-8 rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 p-7">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-2 font-black text-indigo-900"><Sparkles size={19} /> Generate from syllabus</p>
            <p className="mt-1 text-sm text-indigo-700">Upload a PDF chapter or slide deck. Gemini will draft a grounded question mix.</p>
            {fileName && <p className="mt-2 text-xs font-bold text-indigo-500">{fileName}</p>}
          </div>
          <input ref={fileInput} type="file" accept="application/pdf" className="hidden" onChange={(event) => generateFromPdf(event.target.files?.[0])} />
          <button type="button" disabled={generating} onClick={() => fileInput.current?.click()} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-700 disabled:opacity-60">
            <FileUp size={18} /> {generating ? "Generating..." : "Upload PDF"}
          </button>
        </div>
      </section>

      <form onSubmit={publish} className="mt-8 space-y-7">
        <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
          <label className="text-sm font-bold text-slate-600">Assessment title
            <input value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 w-full rounded-xl border-2 border-slate-200 p-3 outline-none focus:border-indigo-500" required maxLength={160} />
          </label>
          <label className="text-sm font-bold text-slate-600">Domain
            <select value={domain} onChange={(event) => changeDomain(event.target.value)} className="mt-2 w-full rounded-xl border-2 border-slate-200 bg-white p-3 outline-none focus:border-indigo-500">
              {DOMAINS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        {questions.map((question, index) => (
          <article key={index} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <button type="button" aria-label={`Remove question ${index + 1}`} disabled={questions.length === 1} onClick={() => setQuestions((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="absolute right-5 top-5 text-slate-300 hover:text-rose-500 disabled:hidden"><Trash2 size={19} /></button>
            <p className="mb-4 text-xs font-black uppercase tracking-widest text-indigo-600">Question {index + 1}</p>
            <textarea value={question.questionText} onChange={(event) => updateQuestion(index, { questionText: event.target.value })} placeholder="Write the question..." rows={3} className="w-full rounded-xl border-2 border-slate-200 p-4 outline-none focus:border-indigo-500" required />
            <label className="mt-4 block text-sm font-bold text-slate-600">Response type
              <select
                value={question.type}
                onChange={(event) => {
                  const type = event.target.value;
                  updateQuestion(index, {
                    type,
                    options: type === "mcq" && question.options.length < 2 ? ["", "", "", ""] : question.options,
                  });
                }}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3"
              >
                {QUESTION_TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>

            {question.type === "mcq" && (
              <div className="mt-4 space-y-3">
                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex gap-2">
                    <input value={option} onChange={(event) => updateQuestion(index, { options: question.options.map((item, itemIndex) => itemIndex === optionIndex ? event.target.value : item) })} placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`} className="flex-1 rounded-xl border border-slate-200 p-3" required />
                    {question.options.length > 2 && <button type="button" onClick={() => updateQuestion(index, { options: question.options.filter((_, itemIndex) => itemIndex !== optionIndex) })} className="text-slate-300 hover:text-rose-500"><Trash2 size={17} /></button>}
                  </div>
                ))}
                <button type="button" onClick={() => updateQuestion(index, { options: [...question.options, ""] })} className="flex items-center gap-2 text-sm font-bold text-indigo-600"><ListPlus size={16} /> Add option</button>
                <label className="block text-sm font-bold text-slate-600">Correct answer
                  <select value={question.idealAnswer} onChange={(event) => updateQuestion(index, { idealAnswer: event.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3" required>
                    <option value="">Select the correct option</option>
                    {question.options.filter(Boolean).map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              </div>
            )}

            {question.type !== "mcq" && (
              <label className="mt-4 block text-sm font-bold text-slate-600">Reference answer or grading rubric
                <textarea value={question.idealAnswer} onChange={(event) => updateQuestion(index, { idealAnswer: event.target.value })} placeholder="Optional, but improves grading consistency..." rows={3} className="mt-2 w-full rounded-xl border border-slate-200 p-3" />
              </label>
            )}
            <label className="mt-4 block text-sm font-bold text-slate-600">Maximum marks
              <input type="number" min="1" max="100" value={question.maxMarks} onChange={(event) => updateQuestion(index, { maxMarks: Number(event.target.value) })} className="mt-2 block w-28 rounded-xl border border-slate-200 p-3" required />
            </label>
          </article>
        ))}

        <div className="flex flex-col gap-4 sm:flex-row">
          <button type="button" onClick={() => setQuestions((current) => [...current, emptyQuestion(domain)])} className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 p-4 font-black text-slate-500 hover:border-indigo-500 hover:text-indigo-600"><Plus size={18} /> Add question</button>
          <button disabled={publishing || generating} className="flex-1 rounded-2xl bg-indigo-600 p-4 font-black text-white hover:bg-indigo-700 disabled:opacity-60">{publishing ? "Publishing..." : "Publish assessment"}</button>
        </div>
      </form>
    </div>
  );
};

export default CreateTest;
