// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Editor from "@monaco-editor/react"; // Run: npm install @monaco-editor/react
// import SpeechInput from "../components/SpeechInput"; // The component we created earlier

// const TestWindow = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [test, setTest] = useState(null);
//   const [answers, setAnswers] = useState([]);

//   useEffect(() => {
//     const fetchTest = async () => {
//       const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//       if (!userInfo) {
//         toast.error("Please login first");
//         navigate("/");
//         return;
//       }

//       try {
//         const { data } = await axios.get(
//           `http://localhost:5000/api/tests/${id}`,
//           {
//             headers: { Authorization: `Bearer ${userInfo.token}` },
//           },
//         );
//         setTest(data);
//         // Initialize answer array with empty strings
//         setAnswers(
//           data.questions.map((q) => ({ questionId: q._id, answerText: "" })),
//         );
//       } catch (err) {
//         toast.error("Could not fetch test details");
//       }
//     };
//     fetchTest();
//   }, [id, navigate]);

//   // Helper to update specific answer in the array
//   const updateAnswer = (index, value) => {
//     const newAnswers = [...answers];
//     newAnswers[index].answerText = value;
//     setAnswers(newAnswers);
//   };

//   const handleSubmit = async () => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//     try {
//       await axios.post(
//         "http://localhost:5000/api/submissions",
//         {
//           testPaperId: id,
//           answers,
//         },
//         { headers: { Authorization: `Bearer ${userInfo.token}` } },
//       );
//       toast.success("Submitted! Awaiting AI Evaluation.");
//       navigate("/student-dashboard");
//     } catch (err) {
//       toast.error("Submission failed");
//     }
//   };

//   if (!test)
//     return (
//       <div className="p-10 text-center animate-pulse">
//         Loading {test?.domain} Assessment...
//       </div>
//     );

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white shadow-2xl min-h-screen my-10 rounded-2xl">
//       {/* Header */}
//       <div className="flex justify-between items-center border-b pb-4 mb-8">
//         <div>
//           <h1 className="text-3xl font-black text-gray-800">{test.title}</h1>
//           <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
//             Domain: {test.domain}
//           </span>
//         </div>
//         <div className="text-right text-sm text-gray-500 font-mono">
//           User: {JSON.parse(localStorage.getItem("userInfo"))?.name}
//         </div>
//       </div>

//       {/* Questions Loop */}
//       {test.questions.map((q, index) => (
//         <div
//           key={q._id}
//           className="mb-12 p-6 rounded-xl border border-gray-100 bg-gray-50 shadow-sm"
//         >
//           <p className="font-bold text-xl text-gray-700 mb-4">
//             <span className="text-indigo-600 mr-2">Q{index + 1}.</span>
//             {q.questionText}
//           </p>

//           {/* DYNAMIC INPUT LOGIC BASED ON DOMAIN */}
//           {test.domain === "Coding" ? (
//             <div className="rounded-lg overflow-hidden border-2 border-gray-200">
//               <Editor
//                 height="350px"
//                 defaultLanguage="javascript"
//                 theme="vs-dark"
//                 value={answers[index]?.answerText}
//                 onChange={(value) => updateAnswer(index, value)}
//                 options={{ fontSize: 14, minimap: { enabled: false } }}
//               />
//             </div>
//           ) : test.domain === "Speech" ? (
//             <SpeechInput
//               onSpeechEnd={(transcript) => updateAnswer(index, transcript)}
//             />
//           ) : (
//             <textarea
//               className="w-full p-5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none"
//               rows="6"
//               placeholder="Provide your detailed response here..."
//               value={answers[index]?.answerText}
//               onChange={(e) => updateAnswer(index, e.target.value)}
//             />
//           )}

//           <div className="mt-3 text-right">
//             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
//               Marks: {q.maxMarks}
//             </span>
//           </div>
//         </div>
//       ))}

//       {/* Footer / Submit */}
//       <div className="mt-10 p-6 bg-indigo-50 rounded-2xl flex items-center justify-between">
//         <p className="text-indigo-800 text-sm italic">
//           Please review your answers before submitting. AI will evaluate
//           immediately.
//         </p>
//         <button
//           onClick={handleSubmit}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
//         >
//           Final Submission
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TestWindow;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Editor from "@monaco-editor/react"; // Run: npm install @monaco-editor/react
import SpeechInput from "../components/SpeechInput"; // The component we created earlier

const TestWindow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const fetchTest = async () => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      if (!userInfo) {
        toast.error("Please login first");
        navigate("/");
        return;
      }

      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/tests/${id}`,
          {
            headers: { Authorization: `Bearer ${userInfo.token}` },
          },
        );
        setTest(data);
        // Initialize answer array with empty strings
        setAnswers(
          data.questions.map((q) => ({ questionId: q._id, answerText: "" })),
        );
      } catch (err) {
        toast.error("Could not fetch test details");
      }
    };
    fetchTest();
  }, [id, navigate]);

  // Helper to update specific answer in the array
  const updateAnswer = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index].answerText = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    try {
      await axios.post(
        "http://localhost:5000/api/submissions",
        {
          testPaperId: id,
          answers,
        },
        { headers: { Authorization: `Bearer ${userInfo.token}` } },
      );
      toast.success("Submitted! Awaiting AI Evaluation.");
      navigate("/student-dashboard");
    } catch (err) {
      toast.error("Submission failed");
    }
  };

  if (!test)
    return (
      <div className="p-10 text-center animate-pulse text-lg font-bold text-gray-500">
        Loading Assessment...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-2xl min-h-screen my-10 rounded-2xl">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">
            {test.title}
          </h1>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mt-2 inline-block">
            Domain: {test.domain}
          </span>
        </div>
        <div className="text-right text-sm text-gray-500 font-mono">
          User: {JSON.parse(localStorage.getItem("userInfo"))?.name}
        </div>
      </div>

      {/* Questions Loop */}
      {test.questions.map((q, index) => (
        <div
          key={q._id}
          className="mb-12 p-6 rounded-xl border border-gray-100 bg-gray-50 shadow-sm"
        >
          <p className="font-bold text-xl text-gray-700 mb-4">
            <span className="text-indigo-600 mr-2">Q{index + 1}.</span>
            {q.questionText}
          </p>

          {/* DYNAMIC INPUT LOGIC BASED ON DOMAIN */}
          {test.domain === "Coding" ? (
            <div className="rounded-lg overflow-hidden border-2 border-gray-200">
              <Editor
                height="350px"
                defaultLanguage="javascript"
                theme="vs-dark"
                value={answers[index]?.answerText}
                onChange={(value) => updateAnswer(index, value)}
                options={{ fontSize: 14, minimap: { enabled: false } }}
              />
            </div>
          ) : test.domain === "Speech" ? (
            <SpeechInput
              onSpeechEnd={(transcript) => updateAnswer(index, transcript)}
            />
          ) : test.domain === "MCQs" ? (
            /* ✅ NEW MCQ OPTION RENDER INTERFACE */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {q.options?.map((opt, optIdx) => {
                const optionLetter = String.fromCharCode(65 + optIdx); // A, B, C, D...
                const isSelected = answers[index]?.answerText === opt;

                return (
                  <label
                    key={optIdx}
                    className={`flex items-center gap-4 p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/70 shadow-sm"
                        : "border-gray-200 hover:border-indigo-200 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={opt}
                      checked={isSelected}
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                      onChange={() => updateAnswer(index, opt)}
                    />
                    <span className="text-sm font-black text-gray-400">
                      ({optionLetter})
                    </span>
                    <span className="text-sm font-bold text-gray-700">
                      {opt}
                    </span>
                  </label>
                );
              })}
            </div>
          ) : (
            <textarea
              className="w-full p-5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none font-medium text-gray-700"
              rows="6"
              placeholder="Provide your detailed response here..."
              value={answers[index]?.answerText}
              onChange={(e) => updateAnswer(index, e.target.value)}
            />
          )}

          <div className="mt-3 text-right">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Marks: {q.maxMarks}
            </span>
          </div>
        </div>
      ))}

      {/* Footer / Submit */}
      <div className="mt-10 p-6 bg-indigo-50 rounded-2xl flex items-center justify-between">
        <p className="text-indigo-800 text-sm italic">
          Please review your answers before submitting. AI will evaluate
          immediately.
        </p>
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
        >
          Final Submission
        </button>
      </div>
    </div>
  );
};

export default TestWindow;
