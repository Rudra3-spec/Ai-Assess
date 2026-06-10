// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Award, Target, Zap, Lightbulb, CheckCircle } from "lucide-react";

// const StudentResults = () => {
//   const [results, setResults] = useState([]);

//   useEffect(() => {
//     const fetchResults = async () => {
//       const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//       const { data } = await axios.get(
//         "http://localhost:5000/api/submissions/my-results",
//         {
//           headers: { Authorization: `Bearer ${userInfo.token}` },
//         },
//       );
//       setResults(data);
//     };
//     fetchResults();
//   }, []);

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <h1 className="text-3xl font-black mb-8 flex items-center gap-3">
//         <Award className="text-indigo-600" /> Your Performance Report
//       </h1>

//       <div className="space-y-10">
//         {results
//           .filter((r) => r.status === "Published")
//           .map((res) => (
//             <div
//               key={res._id}
//               className="bg-white rounded-3xl shadow-sm border p-8"
//             >
//               <div className="flex justify-between items-start border-b pb-6 mb-8">
//                 <div>
//                   <h2 className="text-2xl font-bold text-gray-800">
//                     {res.testPaper.title}
//                   </h2>
//                   <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
//                     {res.testPaper.domain}
//                   </span>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-sm text-gray-400 font-bold uppercase">
//                     Final Score
//                   </p>
//                   <p className="text-4xl font-black text-indigo-600">
//                     {res.totalScore}
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-8">
//                 {res.answers.map((ans, idx) => (
//                   <div
//                     key={idx}
//                     className="border-b last:border-0 pb-8 last:pb-0"
//                   >
//                     <p className="font-bold text-gray-800 text-lg mb-3">
//                       Q{idx + 1}: {res.testPaper.questions[idx]?.questionText}
//                     </p>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//                       <div className="bg-green-50 p-4 rounded-2xl">
//                         <div className="flex items-center gap-2 text-green-700 font-bold text-xs uppercase mb-2">
//                           <Zap size={14} /> Strong Point
//                         </div>
//                         <p className="text-sm text-green-900">
//                           {ans.strongPoint}
//                         </p>
//                       </div>

//                       <div className="bg-red-50 p-4 rounded-2xl">
//                         <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase mb-2">
//                           <Target size={14} /> Weak Point
//                         </div>
//                         <p className="text-sm text-red-900">{ans.weakPoint}</p>
//                       </div>

//                       <div className="bg-blue-50 p-4 rounded-2xl">
//                         <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase mb-2">
//                           <Lightbulb size={14} /> Suggestion
//                         </div>
//                         <p className="text-sm text-blue-900">
//                           {ans.suggestion}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// };

// export default StudentResults;

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Award,
  ChevronRight,
  X,
  Zap,
  Target,
  Lightbulb,
  HelpCircle,
} from "lucide-react";

const StudentResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState(null);

  const fetchMyResults = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) return;

    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // Make sure this backend route matches your submission controller route for a single student
      const { data } = await axios.get(
        "http://localhost:5000/api/submissions/my-submissions",
        config,
      );
      setResults(data);
    } catch (err) {
      toast.error("Failed to load your performance reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyResults();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center font-black text-gray-400 tracking-wider animate-pulse">
        Analyzing Performance Data...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Title Header */}
      <div className="flex items-center gap-3 mb-10 border-b pb-6">
        <Award className="text-indigo-600" size={36} />
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter">
          Your Performance Report
        </h1>
      </div>

      {results.length === 0 ? (
        <div className="text-center p-16 border-4 border-dashed border-gray-100 rounded-[2rem] bg-white">
          <HelpCircle className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-400 font-bold italic">
            No graded assessments found. Completed tests will appear here once
            reviewed by AI.
          </p>
        </div>
      ) : (
        /* Performance Cards Grid Layout */
        <div className="space-y-4">
          {results.map((res) => {
            const hasScore = res.totalScore !== undefined;
            return (
              <div
                key={res._id}
                onClick={() => setSelectedResult(res)}
                className="bg-white border-2 border-gray-100 p-6 rounded-3xl flex items-center justify-between hover:border-indigo-500 cursor-pointer transition-all hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <div>
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
                    {res.testPaper?.domain || "General"}
                  </span>
                  <h3 className="text-xl font-black text-gray-800 mt-3 group-hover:text-indigo-600 transition-colors">
                    {res.testPaper?.title || "Untitled Assessment"}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium mt-1">
                    Submitted on: {new Date(res.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-xs font-black text-gray-400 block uppercase tracking-wider mb-0.5">
                      Score Secured
                    </span>
                    <span className="text-2xl font-black text-gray-900">
                      {res.totalScore}{" "}
                      <span className="text-gray-300 text-sm font-bold">
                        Marks
                      </span>
                    </span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* --- DRILL DOWN MODAL VIEW: DETAILED BREAKDOWN OF INDIVIDUAL QUESTIONS --- */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto p-8 relative shadow-2xl border-4 border-white">
            <button
              onClick={() => setSelectedResult(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mb-8 border-b pb-6">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
                {selectedResult.testPaper?.domain} Feedback Analysis
              </span>
              <h2 className="text-3xl font-black text-gray-900 tracking-tighter mt-3">
                {selectedResult.testPaper?.title}
              </h2>
              <div className="mt-4 text-xl font-black text-indigo-600">
                Cumulative Performance Rank: {selectedResult.totalScore} Marks
              </div>
            </div>

            <div className="space-y-8">
              {selectedResult.answers?.map((ans, idx) => {
                const qData = selectedResult.testPaper?.questions?.[idx];
                return (
                  <div
                    key={idx}
                    className="border-b border-gray-100 pb-6 last:border-0"
                  >
                    <div className="flex justify-between items-start mb-3 gap-4">
                      <span className="bg-slate-900 text-white px-3 py-1 rounded-full font-bold text-xs whitespace-nowrap">
                        Question {idx + 1}
                      </span>
                      <span className="text-indigo-600 font-black text-lg">
                        {ans.marksObtained}{" "}
                        <span className="text-gray-300 text-xs">
                          / {qData?.maxMarks || 10}
                        </span>
                      </span>
                    </div>

                    <p className="font-bold text-gray-800 text-lg mb-3">
                      {qData?.questionText}
                    </p>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 italic text-gray-600 mb-4 text-sm shadow-inner">
                      "{ans.answerText}"
                    </div>

                    {/* Render Feedback Components only if they have been generated */}
                    {ans.strongPoint ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="bg-green-50/70 p-4 rounded-xl border border-green-100/50">
                          <p className="flex items-center gap-1.5 text-[9px] font-black text-green-700 uppercase mb-1">
                            <Zap size={12} /> Strong Point
                          </p>
                          <p className="text-xs text-green-900 font-medium leading-relaxed">
                            {ans.strongPoint}
                          </p>
                        </div>
                        <div className="bg-red-50/70 p-4 rounded-xl border border-red-100/50">
                          <p className="flex items-center gap-1.5 text-[9px] font-black text-red-700 uppercase mb-1">
                            <Target size={12} /> Weak Point
                          </p>
                          <p className="text-xs text-red-900 font-medium leading-relaxed">
                            {ans.weakPoint}
                          </p>
                        </div>
                        <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100/50">
                          <p className="flex items-center gap-1.5 text-[9px] font-black text-blue-700 uppercase mb-1">
                            <Lightbulb size={12} /> Suggestion
                          </p>
                          <p className="text-xs text-blue-900 font-medium leading-relaxed">
                            {ans.suggestion}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 italic font-medium">
                        Detailed structural feedback breakdown unavailable for
                        this entry item.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResults;
