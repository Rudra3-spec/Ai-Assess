// // import { useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import { Plus, Trash2, Save, BookOpen } from "lucide-react";

// // const CreateTest = () => {
// //   const [title, setTitle] = useState("");
// //   const [domain, setDomain] = useState("Coding");
// //   const [questions, setQuestions] = useState([
// //     { questionText: "", maxMarks: 10 },
// //   ]);

// //   const addQuestion = () => {
// //     setQuestions([...questions, { questionText: "", maxMarks: 10 }]);
// //   };

// //   const removeQuestion = (index) => {
// //     const updated = questions.filter((_, i) => i !== index);
// //     setQuestions(updated);
// //   };

// //   const handleTestSubmit = async (e) => {
// //     e.preventDefault();
// //     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
// //     try {
// //       const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
// //       await axios.post(
// //         "http://localhost:5000/api/tests",
// //         { title, domain, questions },
// //         config,
// //       );
// //       toast.success("Assessment Published!");
// //       setTitle("");
// //       setQuestions([{ questionText: "", maxMarks: 10 }]);
// //     } catch (err) {
// //       toast.error("Failed to publish");
// //     }
// //   };

// //   return (
// //     <div className="max-w-5xl mx-auto p-6">
// //       <div className="flex justify-between items-center mb-8 border-b pb-4">
// //         <h1 className="text-3xl font-black text-gray-900 italic">
// //           Create Assessment
// //         </h1>
// //         <BookOpen className="text-indigo-600" size={40} />
// //       </div>

// //       <form onSubmit={handleTestSubmit} className="space-y-8">
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border">
// //           <input
// //             type="text"
// //             placeholder="Test Title"
// //             value={title}
// //             className="w-full p-3 border-2 rounded-xl focus:border-indigo-500 outline-none"
// //             onChange={(e) => setTitle(e.target.value)}
// //             required
// //           />
// //           <select
// //             className="w-full p-3 border-2 rounded-xl outline-none"
// //             value={domain}
// //             onChange={(e) => setDomain(e.target.value)}
// //           >
// //             <option value="Coding">💻 Coding</option>
// //             <option value="Math">🔢 Mathematics</option>
// //             <option value="Speech">🎙️ Speech</option>
// //             <option value="Writing">📝 Writing</option>
// //           </select>
// //         </div>

// //         <div className="space-y-6">
// //           {questions.map((q, index) => (
// //             <div
// //               key={index}
// //               className="p-6 border-2 rounded-2xl bg-white relative"
// //             >
// //               <button
// //                 type="button"
// //                 onClick={() => removeQuestion(index)}
// //                 className="absolute top-4 right-4 text-red-400"
// //               >
// //                 <Trash2 size={20} />
// //               </button>
// //               <textarea
// //                 placeholder="Type question here..."
// //                 className="w-full p-4 border rounded-xl bg-gray-50 mb-4 outline-none"
// //                 onChange={(e) => {
// //                   const newQ = [...questions];
// //                   newQ[index].questionText = e.target.value;
// //                   setQuestions(newQ);
// //                 }}
// //               />
// //               <div className="flex items-center gap-2">
// //                 <label className="text-xs font-bold text-gray-500">
// //                   MAX MARKS:
// //                 </label>
// //                 <input
// //                   type="number"
// //                   className="w-20 p-2 border rounded-lg"
// //                   value={q.maxMarks}
// //                   onChange={(e) => {
// //                     const newQ = [...questions];
// //                     newQ[index].maxMarks = e.target.value;
// //                     setQuestions(newQ);
// //                   }}
// //                 />
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="flex gap-4">
// //           <button
// //             type="button"
// //             onClick={addQuestion}
// //             className="flex-1 p-4 border-2 border-dashed rounded-2xl text-gray-400 font-bold hover:text-indigo-600 transition tracking-tighter"
// //           >
// //             + ADD QUESTION
// //           </button>
// //           <button
// //             type="submit"
// //             className="flex-1 bg-indigo-600 text-white p-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-lg"
// //           >
// //             PUBLISH ASSESSMENT
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // };

// // export default CreateTest;

// import { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Plus, Trash2, BookOpen, ListPlus } from "lucide-react";

// const CreateTest = () => {
//   const [title, setTitle] = useState("");
//   const [domain, setDomain] = useState("Coding");
//   const [questions, setQuestions] = useState([
//     { questionText: "", maxMarks: 10, options: ["", "", "", ""] },
//   ]);

//   // Handle master domain changes and preset options array structure if MCQ is picked
//   const handleDomainChange = (newDomain) => {
//     setDomain(newDomain);
//     const updatedQuestions = questions.map((q) => ({
//       ...q,
//       options: newDomain === "MCQs" ? ["", "", "", ""] : [],
//     }));
//     setQuestions(updatedQuestions);
//   };

//   const addQuestion = () => {
//     setQuestions([
//       ...questions,
//       {
//         questionText: "",
//         maxMarks: domain === "MCQs" ? 1 : 10,
//         options: domain === "MCQs" ? ["", "", "", ""] : [],
//       },
//     ]);
//   };

//   const removeQuestion = (index) => {
//     const updated = questions.filter((_, i) => i !== index);
//     setQuestions(updated);
//   };

//   const updateOptionText = (qIndex, optIndex, val) => {
//     const updatedQ = [...questions];
//     updatedQ[qIndex].options[optIndex] = val;
//     setQuestions(updatedQ);
//   };

//   const addOptionField = (qIndex) => {
//     const updatedQ = [...questions];
//     updatedQ[qIndex].options.push("");
//     setQuestions(updatedQ);
//   };

//   const removeOptionField = (qIndex, optIndex) => {
//     const updatedQ = [...questions];
//     updatedQ[qIndex].options.splice(optIndex, 1);
//     setQuestions(updatedQ);
//   };

//   const handleTestSubmit = async (e) => {
//     e.preventDefault();
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//     try {
//       const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

//       // Clean up empty choices before sending off metadata payloads
//       const finalPayload = questions.map((q) => ({
//         ...q,
//         options:
//           domain === "MCQs" ? q.options.filter((o) => o.trim() !== "") : [],
//       }));

//       await axios.post(
//         "http://localhost:5000/api/tests",
//         { title, domain, questions: finalPayload },
//         config,
//       );
//       toast.success("Assessment Published!");
//       setTitle("");
//       setDomain("Coding");
//       setQuestions([{ questionText: "", maxMarks: 10, options: [] }]);
//     } catch (err) {
//       toast.error("Failed to publish assessment templates");
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex justify-between items-center mb-8 border-b pb-4">
//         <h1 className="text-3xl font-black text-gray-900 italic">
//           Create Assessment
//         </h1>
//         <BookOpen className="text-indigo-600" size={40} />
//       </div>

//       <form onSubmit={handleTestSubmit} className="space-y-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border">
//           <input
//             type="text"
//             placeholder="Test Title"
//             value={title}
//             className="w-full p-3 border-2 rounded-xl focus:border-indigo-500 outline-none font-bold text-gray-700"
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//           <select
//             className="w-full p-3 border-2 rounded-xl outline-none focus:border-indigo-500 font-bold text-gray-700 bg-white"
//             value={domain}
//             onChange={(e) => handleDomainChange(e.target.value)}
//           >
//             <option value="Coding">💻 Coding</option>
//             <option value="Mathematics">🔢 Mathematics</option>
//             <option value="Speech">🎙️ Speech</option>
//             <option value="Writing">📝 Writing</option>
//             <option value="Aptitude">🧠 Aptitude</option>
//             <option value="MCQs">🎯 MCQs</option>
//           </select>
//         </div>

//         <div className="space-y-6">
//           {questions.map((q, index) => (
//             <div
//               key={index}
//               className="p-6 border-2 rounded-2xl bg-white relative shadow-sm"
//             >
//               <button
//                 type="button"
//                 onClick={() => removeQuestion(index)}
//                 className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors"
//                 title="Remove Question"
//               >
//                 <Trash2 size={20} />
//               </button>

//               {/* Dynamic input text height adjustments depending on global domain state updates */}
//               {domain === "MCQs" ? (
//                 <input
//                   type="text"
//                   placeholder={`Type Multiple Choice Question ${index + 1} here...`}
//                   value={q.questionText}
//                   required
//                   className="w-full p-4 border-2 rounded-xl mb-4 outline-none focus:border-indigo-500 font-bold text-gray-700 bg-gray-50/50"
//                   onChange={(e) => {
//                     const newQ = [...questions];
//                     newQ[index].questionText = e.target.value;
//                     setQuestions(newQ);
//                   }}
//                 />
//               ) : (
//                 <textarea
//                   placeholder="Type descriptive evaluation problem question structural statement here..."
//                   value={q.questionText}
//                   required
//                   className="w-full p-4 border rounded-xl bg-gray-50 mb-4 outline-none focus:border-indigo-500 font-medium text-gray-700 min-h-[100px]"
//                   onChange={(e) => {
//                     const newQ = [...questions];
//                     newQ[index].questionText = e.target.value;
//                     setQuestions(newQ);
//                   }}
//                 />
//               )}

//               {/* ✅ THE DYNAMIC OPTION BUILDER RENDER BLOCKS */}
//               {domain === "MCQs" && (
//                 <div className="mb-6 space-y-3 pl-4 border-l-4 border-indigo-100">
//                   <p className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">
//                     Configure Answer Choices
//                   </p>
//                   {q.options?.map((opt, optIdx) => (
//                     <div key={optIdx} className="flex items-center gap-3">
//                       <span className="text-sm font-black text-gray-400 w-6">
//                         ({String.fromCharCode(65 + optIdx)})
//                       </span>
//                       <input
//                         type="text"
//                         placeholder={`Choice option matching schema pattern...`}
//                         value={opt}
//                         required
//                         className="flex-1 p-2.5 border rounded-xl outline-none focus:border-indigo-400 font-medium text-sm text-gray-700"
//                         onChange={(e) =>
//                           updateOptionText(index, optIdx, e.target.value)
//                         }
//                       />
//                       {q.options.length > 2 && (
//                         <button
//                           type="button"
//                           onClick={() => removeOptionField(index, optIdx)}
//                           className="text-gray-300 hover:text-red-400 p-1"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                   <button
//                     type="button"
//                     onClick={() => addOptionField(index)}
//                     className="mt-2 text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition-colors pl-6"
//                   >
//                     <ListPlus size={14} /> + Add Extra Alternative Choice Field
//                   </button>
//                 </div>
//               )}

//               <div className="flex items-center gap-3">
//                 <label className="text-xs font-black text-gray-400 uppercase tracking-wider">
//                   MAX MARKS:
//                 </label>
//                 <input
//                   type="number"
//                   min="1"
//                   required
//                   className="w-24 p-2 border-2 rounded-xl outline-none focus:border-indigo-500 font-bold text-gray-700"
//                   value={q.maxMarks}
//                   onChange={(e) => {
//                     const newQ = [...questions];
//                     newQ[index].maxMarks = Number(e.target.value) || 0;
//                     setQuestions(newQ);
//                   }}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <button
//             type="button"
//             onClick={addQuestion}
//             className="flex-1 p-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-black hover:text-indigo-600 hover:border-indigo-500 transition tracking-wider text-sm flex items-center justify-center gap-2"
//           >
//             <Plus size={18} /> ADD QUESTION
//           </button>
//           <button
//             type="submit"
//             className="flex-1 bg-indigo-600 text-white p-5 rounded-2xl font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-colors tracking-wider"
//           >
//             PUBLISH ASSESSMENT
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CreateTest;

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Plus, Trash2, BookOpen, ListPlus } from "lucide-react";

const CreateTest = () => {
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState("Coding");
  const [questions, setQuestions] = useState([
    { questionText: "", maxMarks: 10, options: ["", "", "", ""] },
  ]);

  // Handle master domain changes and preset options array structure if MCQ is picked
  const handleDomainChange = (newDomain) => {
    setDomain(newDomain);
    const updatedQuestions = questions.map((q) => ({
      ...q,
      maxMarks: newDomain === "MCQs" ? 1 : 10,
      options: newDomain === "MCQs" ? ["", "", "", ""] : [],
    }));
    setQuestions(updatedQuestions);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: "",
        maxMarks: domain === "MCQs" ? 1 : 10,
        options: domain === "MCQs" ? ["", "", "", ""] : [],
      },
    ]);
  };

  const removeQuestion = (index) => {
    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
  };

  const updateOptionText = (qIndex, optIndex, val) => {
    const updatedQ = [...questions];
    updatedQ[qIndex].options[optIndex] = val;
    setQuestions(updatedQ);
  };

  const addOptionField = (qIndex) => {
    const updatedQ = [...questions];
    updatedQ[qIndex].options.push("");
    setQuestions(updatedQ);
  };

  const removeOptionField = (qIndex, optIndex) => {
    const updatedQ = [...questions];
    updatedQ[qIndex].options.splice(optIndex, 1);
    setQuestions(updatedQ);
  };

  const handleTestSubmit = async (e) => {
    e.preventDefault();
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

      // ✅ FIXED PAYLOAD: Explicitly map the question schema properties (type, options)
      const finalPayload = questions.map((q) => ({
        questionText: q.questionText,
        maxMarks: q.maxMarks,
        type: domain === "MCQs" ? "mcq" : "subjective",
        options:
          domain === "MCQs" ? q.options.filter((o) => o.trim() !== "") : [],
      }));

      // ✅ FIXED VARIABLE: Payload variable name fixed to match schema ingestion structural requirements
      await axios.post(
        "http://localhost:5000/api/tests",
        { title, domain, questions: finalPayload },
        config,
      );

      toast.success("Assessment Published!");
      setTitle("");
      setDomain("Coding");
      setQuestions([{ questionText: "", maxMarks: 10, options: [] }]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to publish assessment templates");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-3xl font-black text-gray-900 italic">
          Create Assessment
        </h1>
        <BookOpen className="text-indigo-600" size={40} />
      </div>

      <form onSubmit={handleTestSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border">
          <input
            type="text"
            placeholder="Test Title"
            value={title}
            className="w-full p-3 border-2 rounded-xl focus:border-indigo-500 outline-none font-bold text-gray-700"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <select
            className="w-full p-3 border-2 rounded-xl outline-none focus:border-indigo-500 font-bold text-gray-700 bg-white"
            value={domain}
            onChange={(e) => handleDomainChange(e.target.value)}
          >
            <option value="Coding">💻 Coding</option>
            <option value="Mathematics">🔢 Mathematics</option>
            <option value="Speech">🎙️ Speech</option>
            <option value="Writing">📝 Writing</option>
            <option value="Aptitude">🧠 Aptitude</option>
            <option value="MCQs">🎯 MCQs</option>
          </select>
        </div>

        <div className="space-y-6">
          {questions.map((q, index) => (
            <div
              key={index}
              className="p-6 border-2 rounded-2xl bg-white relative shadow-sm"
            >
              <button
                type="button"
                onClick={() => removeQuestion(index)}
                className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove Question"
              >
                <Trash2 size={20} />
              </button>

              {domain === "MCQs" ? (
                <input
                  type="text"
                  placeholder={`Type Multiple Choice Question ${index + 1} here...`}
                  value={q.questionText}
                  required
                  className="w-full p-4 border-2 rounded-xl mb-4 outline-none focus:border-indigo-500 font-bold text-gray-700 bg-gray-50/50"
                  onChange={(e) => {
                    const newQ = [...questions];
                    newQ[index].questionText = e.target.value;
                    setQuestions(newQ);
                  }}
                />
              ) : (
                <textarea
                  placeholder="Type descriptive evaluation problem question structural statement here..."
                  value={q.questionText}
                  required
                  className="w-full p-4 border rounded-xl bg-gray-50 mb-4 outline-none focus:border-indigo-500 font-medium text-gray-700 min-h-[100px]"
                  onChange={(e) => {
                    const newQ = [...questions];
                    newQ[index].questionText = e.target.value;
                    setQuestions(newQ);
                  }}
                />
              )}

              {domain === "MCQs" && (
                <div className="mb-6 space-y-3 pl-4 border-l-4 border-indigo-100">
                  <p className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">
                    Configure Answer Choices
                  </p>
                  {q.options?.map((opt, optIdx) => (
                    <div key={optIdx} className="flex items-center gap-3">
                      <span className="text-sm font-black text-gray-400 w-6">
                        ({String.fromCharCode(65 + optIdx)})
                      </span>
                      <input
                        type="text"
                        placeholder={`Choice option matching schema pattern...`}
                        value={opt}
                        required
                        className="flex-1 p-2.5 border rounded-xl outline-none focus:border-indigo-400 font-medium text-sm text-gray-700"
                        onChange={(e) =>
                          updateOptionText(index, optIdx, e.target.value)
                        }
                      />
                      {q.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeOptionField(index, optIdx)}
                          className="text-gray-300 hover:text-red-400 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addOptionField(index)}
                    className="mt-2 text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition-colors pl-6"
                  >
                    <ListPlus size={14} /> + Add Extra Alternative Choice Field
                  </button>
                </div>
              )}

              <div className="flex items-center gap-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-wider">
                  MAX MARKS:
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  className="w-24 p-2 border-2 rounded-xl outline-none focus:border-indigo-500 font-bold text-gray-700"
                  value={q.maxMarks}
                  onChange={(e) => {
                    const newQ = [...questions];
                    newQ[index].maxMarks = Number(e.target.value) || 0;
                    setQuestions(newQ);
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={addQuestion}
            className="flex-1 p-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-black hover:text-indigo-600 hover:border-indigo-500 transition tracking-wider text-sm flex items-center justify-center gap-2"
          >
            <Plus size={18} /> ADD QUESTION
          </button>
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white p-5 rounded-2xl font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-colors tracking-wider"
          >
            PUBLISH ASSESSMENT
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTest;
