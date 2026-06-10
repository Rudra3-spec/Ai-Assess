// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import {
// //   Play,
// //   Eye,
// //   X,
// //   Trash2,
// //   Search,
// //   ArrowLeft,
// //   ChevronRight,
// //   Zap,
// //   Target,
// //   Lightbulb,
// // } from "lucide-react";

// // const TeacherSubmissions = () => {
// //   const [allTests, setAllTests] = useState([]);
// //   const [allSubmissions, setAllSubmissions] = useState([]);
// //   const [viewState, setViewState] = useState("tests"); // "tests" or "students"
// //   const [selectedTestId, setSelectedTestId] = useState(null);
// //   const [selectedSub, setSelectedSub] = useState(null);
// //   const [searchQuery, setSearchQuery] = useState("");

// //   const fetchData = async () => {
// //     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
// //     const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
// //     try {
// //       const [testsRes, subsRes] = await Promise.all([
// //         axios.get("http://localhost:5000/api/tests", config),
// //         axios.get("http://localhost:5000/api/submissions/all", config),
// //       ]);
// //       setAllTests(testsRes.data);
// //       setAllSubmissions(subsRes.data);
// //     } catch (err) {
// //       toast.error("Failed to fetch data");
// //     }
// //   };

// //   useEffect(() => {
// //     fetchData();
// //   }, []);

// //   const handleDeleteTest = async (e, id) => {
// //     e.stopPropagation(); // Prevents opening the test list when clicking delete
// //     if (
// //       !window.confirm(
// //         "Are you sure? This will delete the test and all student responses.",
// //       )
// //     )
// //       return;

// //     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
// //     try {
// //       await axios.delete(`http://localhost:5000/api/tests/${id}`, {
// //         headers: { Authorization: `Bearer ${userInfo.token}` },
// //       });
// //       toast.success("Test Deleted successfully");
// //       fetchData();
// //     } catch (err) {
// //       toast.error("Delete failed. Ensure the route exists on backend.");
// //     }
// //   };

// //   const runAI = async (id) => {
// //     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
// //     const tId = toast.loading("Gemini AI is analyzing responses...");
// //     try {
// //       const { data } = await axios.post(
// //         "http://localhost:5000/api/ai/evaluate",
// //         { submissionId: id },
// //         {
// //           headers: { Authorization: `Bearer ${userInfo.token}` },
// //         },
// //       );
// //       toast.success("AI Evaluation complete!", { id: tId });

// //       // Update the local state for the modal immediately to show results
// //       setSelectedSub(data.submission);
// //       fetchData(); // Refresh background data
// //     } catch (err) {
// //       toast.error("AI Evaluation failed", { id: tId });
// //     }
// //   };

// //   const filteredSubmissions = allSubmissions.filter(
// //     (s) =>
// //       s.testPaper?._id === selectedTestId &&
// //       s.student?.name.toLowerCase().includes(searchQuery.toLowerCase()),
// //   );

// //   return (
// //     <div className="max-w-6xl mx-auto p-6">
// //       {/* --- LEVEL 1: TESTS LIST --- */}
// //       {viewState === "tests" && (
// //         <>
// //           <h1 className="text-3xl font-black mb-8 text-gray-900 tracking-tighter">
// //             Active Assessments
// //           </h1>
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {allTests.map((test) => (
// //               <div
// //                 key={test._id}
// //                 onClick={() => {
// //                   setSelectedTestId(test._id);
// //                   setViewState("students");
// //                 }}
// //                 className="bg-white border-2 border-gray-100 p-8 rounded-[2rem] hover:border-indigo-500 cursor-pointer transition-all group relative shadow-sm hover:shadow-xl hover:-translate-y-1"
// //               >
// //                 {/* ✅ DELETE BUTTON RE-ADDED HERE */}
// //                 <button
// //                   onClick={(e) => handleDeleteTest(e, test._id)}
// //                   className="absolute top-5 right-5 p-3 rounded-2xl bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all duration-300 z-10"
// //                   title="Delete Test"
// //                 >
// //                   <Trash2 size={20} />
// //                 </button>

// //                 <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-3">
// //                   {test.domain}
// //                 </p>
// //                 <h3 className="text-2xl font-black text-gray-800 mb-6 group-hover:text-indigo-600 transition">
// //                   {test.title}
// //                 </h3>
// //                 <div className="flex items-center justify-between text-sm font-bold text-gray-400">
// //                   <span className="group-hover:text-indigo-600 transition">
// //                     View Student Responses
// //                   </span>
// //                   <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition">
// //                     <ChevronRight size={20} />
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </>
// //       )}

// //       {/* --- LEVEL 2: STUDENTS LIST --- */}
// //       {viewState === "students" && (
// //         <>
// //           <button
// //             onClick={() => {
// //               setViewState("tests");
// //               setSearchQuery("");
// //             }}
// //             className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-bold mb-6 transition"
// //           >
// //             <ArrowLeft size={18} /> Back to Tests
// //           </button>
// //           <div className="flex justify-between items-center mb-8">
// //             <h2 className="text-3xl font-black text-gray-900 tracking-tighter">
// //               Submissions
// //             </h2>
// //             <div className="relative w-64">
// //               <Search
// //                 className="absolute left-3 top-3 text-gray-400"
// //                 size={18}
// //               />
// //               <input
// //                 type="text"
// //                 placeholder="Search student..."
// //                 className="w-full pl-10 pr-4 py-2 border-2 rounded-xl focus:border-indigo-500 outline-none"
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //               />
// //             </div>
// //           </div>

// //           <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
// //             <table className="w-full text-left">
// //               <thead className="bg-gray-50 border-b">
// //                 <tr>
// //                   <th className="p-5 text-xs font-black text-gray-400 uppercase">
// //                     Student
// //                   </th>
// //                   <th className="p-5 text-xs font-black text-gray-400 uppercase">
// //                     Score Status
// //                   </th>
// //                   <th className="p-5 text-xs font-black text-gray-400 uppercase text-right">
// //                     Action
// //                   </th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {filteredSubmissions.map((s) => (
// //                   <tr
// //                     key={s._id}
// //                     className="border-b last:border-0 hover:bg-gray-50 transition"
// //                   >
// //                     <td className="p-5 font-bold text-gray-700">
// //                       {s.student?.name}
// //                     </td>
// //                     <td className="p-5">
// //                       {s.totalScore > 0 ? (
// //                         <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
// //                           Graded: {s.totalScore} Marks
// //                         </span>
// //                       ) : (
// //                         <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
// //                           Pending AI Review
// //                         </span>
// //                       )}
// //                     </td>
// //                     <td className="p-5 text-right">
// //                       <button
// //                         onClick={() => setSelectedSub(s)}
// //                         className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-black hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition"
// //                       >
// //                         VIEW RESPONSE
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //             {filteredSubmissions.length === 0 && (
// //               <p className="p-10 text-center text-gray-400 font-medium">
// //                 No student submissions found for this test.
// //               </p>
// //             )}
// //           </div>
// //         </>
// //       )}

// //       {/* --- LEVEL 3: MODAL (Individual Student Responses) --- */}
// //       {selectedSub && (
// //         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
// //           <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl border-4 border-white">
// //             <button
// //               onClick={() => setSelectedSub(null)}
// //               className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"
// //             >
// //               <X />
// //             </button>

// //             <div className="mb-10 border-b pb-6">
// //               <h2 className="text-4xl font-black text-gray-900 tracking-tighter">
// //                 {selectedSub.student?.name}
// //               </h2>
// //               <p className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mt-2">
// //                 {selectedSub.testPaper?.title}
// //               </p>
// //             </div>

// //             <div className="space-y-12">
// //               {selectedSub.answers?.map((ans, idx) => {
// //                 const qData = selectedSub.testPaper?.questions?.[idx];
// //                 const isEvaluated =
// //                   ans.strongPoint &&
// //                   ans.strongPoint !== "Manual Review Needed" &&
// //                   ans.strongPoint !== "Evaluation unavailable";

// //                 return (
// //                   <div key={idx} className="relative">
// //                     <div className="flex justify-between items-center mb-4">
// //                       <span className="bg-gray-900 text-white px-4 py-1 rounded-full font-bold text-xs">
// //                         Question {idx + 1}
// //                       </span>
// //                       {isEvaluated && (
// //                         <span className="text-indigo-600 font-black text-xl">
// //                           {ans.marksObtained}{" "}
// //                           <span className="text-gray-300 text-sm">
// //                             / {qData?.maxMarks}
// //                           </span>
// //                         </span>
// //                       )}
// //                     </div>

// //                     <p className="font-bold text-gray-800 text-xl mb-4 leading-snug">
// //                       {qData?.questionText}
// //                     </p>

// //                     <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 italic text-gray-600 mb-6 shadow-inner">
// //                       "{ans.answerText}"
// //                     </div>

// //                     {isEvaluated ? (
// //                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
// //                         <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
// //                           <p className="flex items-center gap-2 text-[10px] font-black text-green-700 uppercase mb-2">
// //                             <Zap size={14} /> Strong Point
// //                           </p>
// //                           <p className="text-sm text-green-900 leading-relaxed font-medium">
// //                             {ans.strongPoint}
// //                           </p>
// //                         </div>
// //                         <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
// //                           <p className="flex items-center gap-2 text-[10px] font-black text-red-700 uppercase mb-2">
// //                             <Target size={14} /> Weak Point
// //                           </p>
// //                           <p className="text-sm text-red-900 leading-relaxed font-medium">
// //                             {ans.weakPoint}
// //                           </p>
// //                         </div>
// //                         <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
// //                           <p className="flex items-center gap-2 text-[10px] font-black text-blue-700 uppercase mb-2">
// //                             <Lightbulb size={14} /> Suggestion
// //                           </p>
// //                           <p className="text-sm text-blue-900 leading-relaxed font-medium">
// //                             {ans.suggestion}
// //                           </p>
// //                         </div>
// //                       </div>
// //                     ) : (
// //                       <div className="text-center p-6 bg-indigo-50/50 rounded-2xl border-2 border-dashed border-indigo-100">
// //                         <p className="text-indigo-400 font-bold italic">
// //                           AI feedback is hidden. Click "RUN AI EVALUATION" below
// //                           to generate marks and insights.
// //                         </p>
// //                       </div>
// //                     )}
// //                   </div>
// //                 );
// //               })}
// //             </div>

// //             <div className="mt-12 pt-8 border-t-4 border-double flex items-center justify-between">
// //               <div>
// //                 <p className="text-gray-400 font-bold text-xs uppercase mb-1">
// //                   Total Assessment Score
// //                 </p>
// //                 <div className="text-4xl font-black text-gray-900">
// //                   {selectedSub.totalScore || 0}{" "}
// //                   <span className="text-gray-300 text-xl">Marks</span>
// //                 </div>
// //               </div>
// //               <button
// //                 onClick={() => runAI(selectedSub._id)}
// //                 className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-95"
// //               >
// //                 <Play size={20} fill="white" /> RUN AI EVALUATION
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default TeacherSubmissions;

// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import {
//   Play,
//   Eye,
//   X,
//   Trash2,
//   Search,
//   ArrowLeft,
//   ChevronRight,
//   Zap,
//   Target,
//   Lightbulb,
// } from "lucide-react";

// const TeacherSubmissions = () => {
//   const [allTests, setAllTests] = useState([]);
//   const [allSubmissions, setAllSubmissions] = useState([]);
//   const [viewState, setViewState] = useState("tests"); // "tests" or "students"
//   const [selectedTestId, setSelectedTestId] = useState(null);
//   const [selectedSub, setSelectedSub] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   const fetchData = async () => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//     const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//     try {
//       const [testsRes, subsRes] = await Promise.all([
//         axios.get("http://localhost:5000/api/tests", config),
//         axios.get("http://localhost:5000/api/submissions/all", config),
//       ]);
//       setAllTests(testsRes.data);
//       setAllSubmissions(subsRes.data);
//     } catch (err) {
//       toast.error("Failed to fetch data");
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDeleteTest = async (e, id) => {
//     e.stopPropagation(); // Prevents opening the test list when clicking delete
//     if (
//       !window.confirm(
//         "Are you sure? This will delete the test and all student responses.",
//       )
//     )
//       return;

//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//     try {
//       await axios.delete(`http://localhost:5000/api/tests/${id}`, {
//         headers: { Authorization: `Bearer ${userInfo.token}` },
//       });
//       toast.success("Test Deleted successfully");
//       fetchData();
//     } catch (err) {
//       toast.error("Delete failed. Ensure the route exists on backend.");
//     }
//   };

//   const runAI = async (id) => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//     const tId = toast.loading("Gemini AI is analyzing responses...");
//     try {
//       const { data } = await axios.post(
//         "http://localhost:5000/api/ai/evaluate",
//         { submissionId: id },
//         {
//           headers: { Authorization: `Bearer ${userInfo.token}` },
//         },
//       );
//       toast.success("AI Evaluation complete!", { id: tId });

//       // Update the local state for the modal immediately to show results
//       setSelectedSub(data.submission);
//       fetchData(); // Refresh background data
//     } catch (err) {
//       toast.error("AI Evaluation failed", { id: tId });
//     }
//   };

//   const filteredSubmissions = allSubmissions.filter(
//     (s) =>
//       s.testPaper?._id === selectedTestId &&
//       s.student?.name.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       {/* --- LEVEL 1: TESTS LIST --- */}
//       {viewState === "tests" && (
//         <>
//           <h1 className="text-3xl font-black mb-8 text-gray-900 tracking-tighter">
//             Active Assessments
//           </h1>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {allTests.map((test) => (
//               <div
//                 key={test._id}
//                 onClick={() => {
//                   setSelectedTestId(test._id);
//                   setViewState("students");
//                 }}
//                 className="bg-white border-2 border-gray-100 p-8 rounded-[2rem] hover:border-indigo-500 cursor-pointer transition-all group relative shadow-sm hover:shadow-xl hover:-translate-y-1"
//               >
//                 <button
//                   onClick={(e) => handleDeleteTest(e, test._id)}
//                   className="absolute top-5 right-5 p-3 rounded-2xl bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all duration-300 z-10"
//                   title="Delete Test"
//                 >
//                   <Trash2 size={20} />
//                 </button>

//                 <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-3">
//                   {test.domain}
//                 </p>
//                 <h3 className="text-2xl font-black text-gray-800 mb-6 group-hover:text-indigo-600 transition">
//                   {test.title}
//                 </h3>
//                 <div className="flex items-center justify-between text-sm font-bold text-gray-400">
//                   <span className="group-hover:text-indigo-600 transition">
//                     View Student Responses
//                   </span>
//                   <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition">
//                     <ChevronRight size={20} />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* --- LEVEL 2: STUDENTS LIST --- */}
//       {viewState === "students" && (
//         <>
//           <button
//             onClick={() => {
//               setViewState("tests");
//               setSearchQuery("");
//             }}
//             className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-bold mb-6 transition"
//           >
//             <ArrowLeft size={18} /> Back to Tests
//           </button>
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-black text-gray-900 tracking-tighter">
//               Submissions
//             </h2>
//             <div className="relative w-64">
//               <Search
//                 className="absolute left-3 top-3 text-gray-400"
//                 size={18}
//               />
//               <input
//                 type="text"
//                 placeholder="Search student..."
//                 className="w-full pl-10 pr-4 py-2 border-2 rounded-xl focus:border-indigo-500 outline-none"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>
//           </div>

//           <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
//             <table className="w-full text-left">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="p-5 text-xs font-black text-gray-400 uppercase">
//                     Student
//                   </th>
//                   <th className="p-5 text-xs font-black text-gray-400 uppercase">
//                     Score Status
//                   </th>
//                   <th className="p-5 text-xs font-black text-gray-400 uppercase text-right">
//                     Action
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredSubmissions.map((s) => (
//                   <tr
//                     key={s._id}
//                     className="border-b last:border-0 hover:bg-gray-50 transition"
//                   >
//                     <td className="p-5 font-bold text-gray-700">
//                       {s.student?.name}
//                     </td>
//                     <td className="p-5">
//                       {/* ✅ FIXED ROW CHECK: Correctly updates row appearance when status changes to Graded */}
//                       {s.status === "Graded" ||
//                       s.totalScore > 0 ||
//                       (s.answers &&
//                         s.answers[0]?.strongPoint &&
//                         s.answers[0]?.strongPoint !==
//                           "Evaluation unavailable") ? (
//                         <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
//                           Graded: {s.totalScore || 0} Marks
//                         </span>
//                       ) : (
//                         <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
//                           Pending AI Review
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-5 text-right">
//                       <button
//                         onClick={() => setSelectedSub(s)}
//                         className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-black hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition"
//                       >
//                         VIEW RESPONSE
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {filteredSubmissions.length === 0 && (
//               <p className="p-10 text-center text-gray-400 font-medium">
//                 No student submissions found for this test.
//               </p>
//             )}
//           </div>
//         </>
//       )}

//       {/* --- LEVEL 3: MODAL (Individual Student Responses) --- */}
//       {selectedSub && (
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl border-4 border-white">
//             <button
//               onClick={() => setSelectedSub(null)}
//               className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"
//             >
//               <X />
//             </button>

//             <div className="mb-10 border-b pb-6">
//               <h2 className="text-4xl font-black text-gray-900 tracking-tighter">
//                 {selectedSub.student?.name}
//               </h2>
//               <p className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mt-2">
//                 {selectedSub.testPaper?.title}
//               </p>
//             </div>

//             <div className="space-y-12">
//               {selectedSub.answers?.map((ans, idx) => {
//                 const qData = selectedSub.testPaper?.questions?.[idx];
//                 const isEvaluated =
//                   ans.strongPoint &&
//                   ans.strongPoint !== "Manual Review Needed" &&
//                   ans.strongPoint !== "Evaluation unavailable";

//                 return (
//                   <div key={idx} className="relative">
//                     <div className="flex justify-between items-center mb-4">
//                       <span className="bg-gray-900 text-white px-4 py-1 rounded-full font-bold text-xs">
//                         Question {idx + 1}
//                       </span>
//                       {isEvaluated && (
//                         <span className="text-indigo-600 font-black text-xl">
//                           {ans.marksObtained}{" "}
//                           <span className="text-gray-300 text-sm">
//                             / {qData?.maxMarks}
//                           </span>
//                         </span>
//                       )}
//                     </div>

//                     <p className="font-bold text-gray-800 text-xl mb-4 leading-snug">
//                       {qData?.questionText}
//                     </p>

//                     <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 italic text-gray-600 mb-6 shadow-inner">
//                       "{ans.answerText}"
//                     </div>

//                     {isEvaluated ? (
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                         <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
//                           <p className="flex items-center gap-2 text-[10px] font-black text-green-700 uppercase mb-2">
//                             <Zap size={14} /> Strong Point
//                           </p>
//                           <p className="text-sm text-green-900 leading-relaxed font-medium">
//                             {ans.strongPoint}
//                           </p>
//                         </div>
//                         <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
//                           <p className="flex items-center gap-2 text-[10px] font-black text-red-700 uppercase mb-2">
//                             <Target size={14} /> Weak Point
//                           </p>
//                           <p className="text-sm text-red-900 leading-relaxed font-medium">
//                             {ans.weakPoint}
//                           </p>
//                         </div>
//                         <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
//                           <p className="flex items-center gap-2 text-[10px] font-black text-blue-700 uppercase mb-2">
//                             <Lightbulb size={14} /> Suggestion
//                           </p>
//                           <p className="text-sm text-blue-900 leading-relaxed font-medium">
//                             {ans.suggestion}
//                           </p>
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="text-center p-6 bg-indigo-50/50 rounded-2xl border-2 border-dashed border-indigo-100">
//                         <p className="text-indigo-400 font-bold italic">
//                           AI feedback is hidden. Click "RUN AI EVALUATION" below
//                           to generate marks and insights.
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="mt-12 pt-8 border-t-4 border-double flex items-center justify-between">
//               <div>
//                 <p className="text-gray-400 font-bold text-xs uppercase mb-1">
//                   Total Assessment Score
//                 </p>
//                 <div className="text-4xl font-black text-gray-900">
//                   {selectedSub.totalScore || 0}{" "}
//                   <span className="text-gray-300 text-xl">Marks</span>
//                 </div>
//               </div>
//               <button
//                 onClick={() => runAI(selectedSub._id)}
//                 className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-95"
//               >
//                 <Play size={20} fill="white" /> RUN AI EVALUATION
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TeacherSubmissions;

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Play,
  Eye,
  X,
  Trash2,
  Search,
  ArrowLeft,
  ChevronRight,
  Zap,
  Target,
  Lightbulb,
} from "lucide-react";

const TeacherSubmissions = () => {
  const [allTests, setAllTests] = useState([]);
  const [allSubmissions, setAllSubmissions] = useState([]);
  const [viewState, setViewState] = useState("tests"); // "tests" or "students"
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [selectedSub, setSelectedSub] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
    try {
      const [testsRes, subsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/tests", config),
        axios.get("http://localhost:5000/api/submissions/all", config),
      ]);
      setAllTests(testsRes.data);
      setAllSubmissions(subsRes.data);
    } catch (err) {
      toast.error("Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteTest = async (e, id) => {
    e.stopPropagation(); // Prevents opening the test list when clicking delete
    if (
      !window.confirm(
        "Are you sure? This will delete the test and all student responses.",
      )
    )
      return;

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    try {
      await axios.delete(`http://localhost:5000/api/tests/${id}`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      toast.success("Test Deleted successfully");
      fetchData();
    } catch (err) {
      toast.error("Delete failed. Ensure the route exists on backend.");
    }
  };

  const runAI = async (id) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const tId = toast.loading("Gemini AI is analyzing responses...");
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/ai/evaluate",
        { submissionId: id },
        {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        },
      );
      toast.success("AI Evaluation complete!", { id: tId });

      // Update the local state for the modal immediately to show results
      setSelectedSub(data.submission);
      fetchData(); // Refresh background data
    } catch (err) {
      toast.error("AI Evaluation failed", { id: tId });
    }
  };

  const filteredSubmissions = allSubmissions.filter(
    (s) =>
      s.testPaper?._id === selectedTestId &&
      s.student?.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* --- LEVEL 1: TESTS LIST --- */}
      {viewState === "tests" && (
        <>
          <h1 className="text-3xl font-black mb-8 text-gray-900 tracking-tighter">
            Active Assessments
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allTests.map((test) => (
              <div
                key={test._id}
                onClick={() => {
                  setSelectedTestId(test._id);
                  setViewState("students");
                }}
                className="bg-white border-2 border-gray-100 p-8 rounded-[2rem] hover:border-indigo-500 cursor-pointer transition-all group relative shadow-sm hover:shadow-xl hover:-translate-y-1"
              >
                <button
                  onClick={(e) => handleDeleteTest(e, test._id)}
                  className="absolute top-5 right-5 p-3 rounded-2xl bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all duration-300 z-10"
                  title="Delete Test"
                >
                  <Trash2 size={20} />
                </button>

                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-3">
                  {test.domain}
                </p>
                <h3 className="text-2xl font-black text-gray-800 mb-6 group-hover:text-indigo-600 transition">
                  {test.title}
                </h3>
                <div className="flex items-center justify-between text-sm font-bold text-gray-400">
                  <span className="group-hover:text-indigo-600 transition">
                    View Student Responses
                  </span>
                  <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* --- LEVEL 2: STUDENTS LIST --- */}
      {viewState === "students" && (
        <>
          <button
            onClick={() => {
              setViewState("tests");
              setSearchQuery("");
            }}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-bold mb-6 transition"
          >
            <ArrowLeft size={18} /> Back to Tests
          </button>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter">
              Submissions
            </h2>
            <div className="relative w-64">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search student..."
                className="w-full pl-10 pr-4 py-2 border-2 rounded-xl focus:border-indigo-500 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-5 text-xs font-black text-gray-400 uppercase">
                    Student
                  </th>
                  <th className="p-5 text-xs font-black text-gray-400 uppercase">
                    Score Status
                  </th>
                  <th className="p-5 text-xs font-black text-gray-400 uppercase text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((s) => {
                  // ✅ Compute maximum possible aggregate marks based on questions nested array properties
                  const maxTestScore =
                    s.testPaper?.questions?.reduce(
                      (acc, q) => acc + (q.maxMarks || 0),
                      0,
                    ) || 0;

                  const isGraded =
                    s.status === "Graded" ||
                    s.totalScore > 0 ||
                    (s.answers &&
                      s.answers[0]?.strongPoint &&
                      s.answers[0]?.strongPoint !== "Evaluation unavailable");

                  return (
                    <tr
                      key={s._id}
                      className="border-b last:border-0 hover:bg-gray-50 transition"
                    >
                      <td className="p-5 font-bold text-gray-700">
                        {s.student?.name}
                      </td>
                      <td className="p-5">
                        {/* ✅ RENDER TARGET UPDATED: Formatted score matrix to reflect secured / maximum marks */}
                        {isGraded ? (
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                            Graded: {s.totalScore || 0} / {maxTestScore} Marks
                          </span>
                        ) : (
                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                            Pending AI Review
                          </span>
                        )}
                      </td>
                      <td className="p-5 text-right">
                        <button
                          onClick={() => setSelectedSub(s)}
                          className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-black hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition"
                        >
                          VIEW RESPONSE
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredSubmissions.length === 0 && (
              <p className="p-10 text-center text-gray-400 font-medium">
                No student submissions found for this test.
              </p>
            )}
          </div>
        </>
      )}

      {/* --- LEVEL 3: MODAL (Individual Student Responses) --- */}
      {selectedSub && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl border-4 border-white">
            <button
              onClick={() => setSelectedSub(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"
            >
              <X />
            </button>

            <div className="mb-10 border-b pb-6">
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter">
                {selectedSub.student?.name}
              </h2>
              <p className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mt-2">
                {selectedSub.testPaper?.title}
              </p>
            </div>

            <div className="space-y-12">
              {selectedSub.answers?.map((ans, idx) => {
                const qData = selectedSub.testPaper?.questions?.[idx];
                const isEvaluated =
                  ans.strongPoint &&
                  ans.strongPoint !== "Manual Review Needed" &&
                  ans.strongPoint !== "Evaluation unavailable";

                return (
                  <div key={idx} className="relative">
                    <div className="flex justify-between items-center mb-4">
                      <span className="bg-gray-900 text-white px-4 py-1 rounded-full font-bold text-xs">
                        Question {idx + 1}
                      </span>
                      {isEvaluated && (
                        <span className="text-indigo-600 font-black text-xl">
                          {ans.marksObtained}{" "}
                          <span className="text-gray-300 text-sm">
                            / {qData?.maxMarks}
                          </span>
                        </span>
                      )}
                    </div>

                    <p className="font-bold text-gray-800 text-xl mb-4 leading-snug">
                      {qData?.questionText}
                    </p>

                    <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 italic text-gray-600 mb-6 shadow-inner">
                      "{ans.answerText}"
                    </div>

                    {isEvaluated ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
                          <p className="flex items-center gap-2 text-[10px] font-black text-green-700 uppercase mb-2">
                            <Zap size={14} /> Strong Point
                          </p>
                          <p className="text-sm text-green-900 leading-relaxed font-medium">
                            {ans.strongPoint}
                          </p>
                        </div>
                        <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
                          <p className="flex items-center gap-2 text-[10px] font-black text-red-700 uppercase mb-2">
                            <Target size={14} /> Weak Point
                          </p>
                          <p className="text-sm text-red-900 leading-relaxed font-medium">
                            {ans.weakPoint}
                          </p>
                        </div>
                        <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                          <p className="flex items-center gap-2 text-[10px] font-black text-blue-700 uppercase mb-2">
                            <Lightbulb size={14} /> Suggestion
                          </p>
                          <p className="text-sm text-blue-900 leading-relaxed font-medium">
                            {ans.suggestion}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-6 bg-indigo-50/50 rounded-2xl border-2 border-dashed border-indigo-100">
                        <p className="text-indigo-400 font-bold italic">
                          AI feedback is hidden. Click "RUN AI EVALUATION" below
                          to generate marks and insights.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-12 pt-8 border-t-4 border-double flex items-center justify-between">
              <div>
                <p className="text-gray-400 font-bold text-xs uppercase mb-1">
                  Total Assessment Score
                </p>
                <div className="text-4xl font-black text-gray-900">
                  {selectedSub.totalScore || 0}{" "}
                  <span className="text-gray-300 text-xl">
                    /{" "}
                    {selectedSub.testPaper?.questions?.reduce(
                      (acc, q) => acc + (q.maxMarks || 0),
                      0,
                    ) || 0}{" "}
                    Marks
                  </span>
                </div>
              </div>
              <button
                onClick={() => runAI(selectedSub._id)}
                className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-95"
              >
                <Play size={20} fill="white" /> RUN AI EVALUATION
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherSubmissions;
