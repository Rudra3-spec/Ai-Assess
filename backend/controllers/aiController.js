// // // const { GoogleGenerativeAI } = require("@google/generative-ai");
// // // const Submission = require("../models/Submission");

// // // // ✅ Initialize Gemini with the API Key from .env
// // // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // // exports.evaluateSubmission = async (req, res) => {
// // //   try {
// // //     const { submissionId } = req.body;

// // //     // 1. Fetch submission and populate the test paper questions
// // //     const submission =
// // //       await Submission.findById(submissionId).populate("testPaper");

// // //     if (!submission) {
// // //       return res.status(404).json({ message: "Submission not found" });
// // //     }

// // //     // ✅ Using the latest model
// // //     const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

// // //     const evaluatedAnswers = [];
// // //     let totalScore = 0;

// // //     // 2. Loop through each student answer for evaluation
// // //     for (let i = 0; i < submission.answers.length; i++) {
// // //       const studentAns = submission.answers[i].answerText;
// // //       const questionData = submission.testPaper.questions[i];

// // //       // Optimized prompt to force strictly formatted JSON
// // //       const prompt = `
// // //         You are an expert academic professor in the field of ${submission.testPaper.domain}.
// // //         Task: Grade the student's answer based on professional accuracy.

// // //         Question: ${questionData.questionText}
// // //         Student Answer: ${studentAns}
// // //         Max Marks: ${questionData.maxMarks}

// // //         Return ONLY a JSON object with this exact structure:
// // //         {
// // //           "score": number,
// // //           "strongPoint": "text",
// // //           "weakPoint": "text",
// // //           "suggestion": "text"
// // //         }
// // //       `;

// // //       try {
// // //         const result = await model.generateContent(prompt);
// // //         const response = await result.response;
// // //         let text = response.text();

// // //         console.log(`--- Gemini Output for Q${i + 1} ---`);
// // //         console.log(text);

// // //         // ✅ STEP 1: RESILIENT EXTRACTION
// // //         // This regex finds the first '{' and the last '}' and everything in between
// // //         const jsonMatch = text.match(/\{[\s\S]*\}/);

// // //         let feedback = {
// // //           score: 0,
// // //           strongPoint: "Manual Review Required",
// // //           weakPoint: "AI formatting error",
// // //           suggestion: "Please check terminal logs",
// // //         };

// // //         if (jsonMatch) {
// // //           try {
// // //             // ✅ STEP 2: PARSE THE MATCHED STRING
// // //             feedback = JSON.parse(jsonMatch[0]);
// // //           } catch (parseError) {
// // //             console.error("❌ Inner JSON Parse Error:", parseError.message);
// // //           }
// // //         }

// // //         // ✅ STEP 3: DATA NORMALIZATION
// // //         // Ensure marksObtained is always a number and feedback is never undefined
// // //         const finalScore = Number(feedback.score) || 0;

// // //         evaluatedAnswers.push({
// // //           questionId: questionData._id,
// // //           answerText: studentAns,
// // //           strongPoint: feedback.strongPoint || "Correct points noted.",
// // //           weakPoint: feedback.weakPoint || "Conceptual gaps identified.",
// // //           suggestion: feedback.suggestion || "Review the core concepts.",
// // //           marksObtained:
// // //             finalScore > questionData.maxMarks
// // //               ? questionData.maxMarks
// // //               : finalScore,
// // //         });

// // //         totalScore += finalScore;
// // //       } catch (err) {
// // //         console.error(`❌ Gemini Question ${i + 1} Error:`, err.message);

// // //         evaluatedAnswers.push({
// // //           questionId: questionData._id,
// // //           answerText: studentAns,
// // //           strongPoint: "Review Required",
// // //           weakPoint: "AI analysis failed (Check API/Model)",
// // //           suggestion: "Teacher must grade this manually.",
// // //           marksObtained: 0,
// // //         });
// // //       }
// // //     }

// // //     // 3. Update the submission document in MongoDB
// // //     submission.answers = evaluatedAnswers;
// // //     submission.totalScore = totalScore;

// // //     await submission.save();

// // //     // 4. Send success response back to Frontend
// // //     res.json({
// // //       message: "✅ AI Evaluation complete. UI updated.",
// // //       totalScore,
// // //       submission,
// // //     });
// // //   } catch (error) {
// // //     console.error("❌ CRITICAL EVALUATION FAILURE:", error.message);
// // //     res.status(500).json({
// // //       message: "Global evaluation failure",
// // //       error: error.message,
// // //     });
// // //   }
// // // };

// // const { GoogleGenerativeAI } = require("@google/generative-ai");
// // const Submission = require("../models/Submission");

// // // ✅ Initialize Gemini with the API Key from .env
// // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // exports.evaluateSubmission = async (req, res) => {
// //   try {
// //     const { submissionId } = req.body;

// //     // 1. Fetch submission and populate the test paper questions
// //     const submission =
// //       await Submission.findById(submissionId).populate("testPaper");

// //     if (!submission) {
// //       return res.status(404).json({ message: "Submission not found" });
// //     }

// //     // ✅ Using the latest model
// //     const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

// //     const evaluatedAnswers = [];
// //     let totalScore = 0;

// //     // 2. Loop through each student answer for evaluation
// //     for (let i = 0; i < submission.answers.length; i++) {
// //       const studentAns = submission.answers[i].answerText;
// //       const questionData = submission.testPaper.questions[i];

// //       // Optimized prompt to force strictly formatted JSON
// //       const prompt = `
// //         You are an expert academic professor in the field of ${submission.testPaper.domain}.
// //         Task: Grade the student's answer based on professional accuracy.

// //         Question: ${questionData.questionText}
// //         Student Answer: ${studentAns}
// //         Max Marks: ${questionData.maxMarks}

// //         Return ONLY a JSON object with this exact structure:
// //         {
// //           "score": number,
// //           "strongPoint": "text",
// //           "weakPoint": "text",
// //           "suggestion": "text"
// //         }
// //       `;

// //       try {
// //         const result = await model.generateContent(prompt);
// //         const response = await result.response;
// //         let text = response.text();

// //         console.log(`--- Gemini Output for Q${i + 1} ---`);
// //         console.log(text);

// //         // ✅ STEP 1: RESILIENT EXTRACTION
// //         const jsonMatch = text.match(/\{[\s\S]*\}/);

// //         let feedback = {
// //           score: 0,
// //           strongPoint: "Manual Review Required",
// //           weakPoint: "AI formatting error",
// //           suggestion: "Please check terminal logs",
// //         };

// //         if (jsonMatch) {
// //           try {
// //             // ✅ STEP 2: PARSE THE MATCHED STRING
// //             feedback = JSON.parse(jsonMatch[0]);
// //           } catch (parseError) {
// //             console.error("❌ Inner JSON Parse Error:", parseError.message);
// //           }
// //         }

// //         // ✅ STEP 3: DATA NORMALIZATION
// //         const finalScore = Number(feedback.score) || 0;

// //         evaluatedAnswers.push({
// //           questionId: questionData._id,
// //           answerText: studentAns,
// //           strongPoint: feedback.strongPoint || "Correct points noted.",
// //           weakPoint: feedback.weakPoint || "Conceptual gaps identified.",
// //           suggestion: feedback.suggestion || "Review the core concepts.",
// //           marksObtained:
// //             finalScore > questionData.maxMarks
// //               ? questionData.maxMarks
// //               : finalScore,
// //         });

// //         totalScore += finalScore;
// //       } catch (err) {
// //         console.error(`❌ Gemini Question ${i + 1} Error:`, err.message);

// //         evaluatedAnswers.push({
// //           questionId: questionData._id,
// //           answerText: studentAns,
// //           strongPoint: "Review Required",
// //           weakPoint: "AI analysis failed (Check API/Model)",
// //           suggestion: "Teacher must grade this manually.",
// //           marksObtained: 0,
// //         });
// //       }
// //     }

// //     // 3. Update the submission document in MongoDB
// //     submission.answers = evaluatedAnswers;
// //     submission.totalScore = totalScore;

// //     // ✅ CRITICAL FIX: Explicitly tracking evaluation completion via structural status
// //     submission.status = "Graded";

// //     await submission.save();

// //     // 4. Send success response back to Frontend
// //     res.json({
// //       message: "✅ AI Evaluation complete. UI updated.",
// //       totalScore,
// //       submission,
// //     });
// //   } catch (error) {
// //     console.error("❌ CRITICAL EVALUATION FAILURE:", error.message);
// //     res.status(500).json({
// //       message: "Global evaluation failure",
// //       error: error.message,
// //     });
// //   }
// // };

// const { GoogleGenerativeAI } = require("@google/generative-ai");
// const Submission = require("../models/Submission");

// // ✅ Initialize Gemini
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// exports.evaluateSubmission = async (req, res) => {
//   try {
//     const { submissionId } = req.body;

//     const submission =
//       await Submission.findById(submissionId).populate("testPaper");
//     if (!submission) {
//       return res.status(404).json({ message: "Submission not found" });
//     }

//     // ✅ RESILIENCY LAYER: Try Gemini 3 Preview, fallback to Stable Gemini 2.5 on 503
//     let model;
//     try {
//       model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
//     } catch (e) {
//       console.log("⚠️ Switching to fallback model gemini-2.5-flash");
//       model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
//     }

//     const evaluatedAnswers = [];
//     let totalScore = 0;

//     for (let i = 0; i < submission.answers.length; i++) {
//       const studentAns = submission.answers[i].answerText;
//       const questionData = submission.testPaper.questions[i];

//       const prompt = `
//         You are an expert academic professor in the field of ${submission.testPaper.domain}.
//         Task: Grade the student's answer based on professional accuracy.

//         Question: ${questionData.questionText}
//         Student Answer: ${studentAns}
//         Max Marks: ${questionData.maxMarks}

//         Return ONLY a JSON object with this exact structure:
//         {
//           "score": number,
//           "strongPoint": "text",
//           "weakPoint": "text",
//           "suggestion": "text"
//         }
//       `;

//       try {
//         // ✅ INNER FALLBACK: If a specific call hits a 503, retry once with the stable model
//         let result;
//         try {
//           result = await model.generateContent(prompt);
//         } catch (apiErr) {
//           if (
//             apiErr.message.includes("503") ||
//             apiErr.message.includes("demand")
//           ) {
//             console.log(
//               `🔄 503 Hit on Q${i + 1}. Retrying with stable gemini-2.5-flash...`,
//             );
//             const fallbackModel = genAI.getGenerativeModel({
//               model: "gemini-2.5-flash",
//             });
//             result = await fallbackModel.generateContent(prompt);
//           } else {
//             throw apiErr;
//           }
//         }

//         const response = await result.response;
//         let text = response.text();

//         const jsonMatch = text.match(/\{[\s\S]*\}/);
//         let feedback = {
//           score: 0,
//           strongPoint: "Manual Review Required",
//           weakPoint: "AI formatting error",
//           suggestion: "Please check terminal logs",
//         };

//         if (jsonMatch) {
//           try {
//             feedback = JSON.parse(jsonMatch[0]);
//           } catch (parseError) {
//             console.error("❌ Inner JSON Parse Error:", parseError.message);
//           }
//         }

//         const finalScore = Number(feedback.score) || 0;

//         evaluatedAnswers.push({
//           questionId: questionData._id,
//           answerText: studentAns,
//           strongPoint: feedback.strongPoint || "Correct points noted.",
//           weakPoint: feedback.weakPoint || "Conceptual gaps identified.",
//           suggestion: feedback.suggestion || "Review the core concepts.",
//           marksObtained:
//             finalScore > questionData.maxMarks
//               ? questionData.maxMarks
//               : finalScore,
//         });

//         totalScore += finalScore;
//       } catch (err) {
//         console.error(`❌ Gemini Question ${i + 1} Error:`, err.message);

//         evaluatedAnswers.push({
//           questionId: questionData._id,
//           answerText: studentAns,
//           strongPoint: "Review Required",
//           weakPoint: "AI temporarily overloaded. Please re-run.",
//           suggestion: "Teacher must verify execution details.",
//           marksObtained: 0,
//         });
//       }
//     }

//     // 3. Update the submission document in MongoDB
//     submission.answers = evaluatedAnswers;
//     submission.totalScore = totalScore;

//     // ✅ FIXING SCHEMA VALIDATION ENUM ERROR:
//     // Change this to whatever valid string your submission model uses (likely "Completed" or "Reviewed")
//     // If you don't know it, you can safely remove this line completely, because totalScore alone triggers the UI change!
//     submission.status = "Completed";

//     await submission.save();

//     res.json({
//       message: "✅ AI Evaluation complete.",
//       totalScore,
//       submission,
//     });
//   } catch (error) {
//     console.error("❌ CRITICAL EVALUATION FAILURE:", error.message);
//     res.status(500).json({
//       message: "Global evaluation failure",
//       error: error.message,
//     });
//   }
// };

const { GoogleGenerativeAI } = require("@google/generative-ai");
const Submission = require("../models/Submission");

// ✅ Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.evaluateSubmission = async (req, res) => {
  try {
    const { submissionId } = req.body;

    const submission =
      await Submission.findById(submissionId).populate("testPaper");
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    // ✅ Try Gemini 3 Preview, setup structural object initialization
    let model;
    try {
      model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
    } catch (e) {
      console.log("⚠️ Switching to fallback model gemini-2.5-flash");
      model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    }

    const evaluatedAnswers = [];
    let totalScore = 0;

    for (let i = 0; i < submission.answers.length; i++) {
      const studentAns = submission.answers[i].answerText;
      const questionData = submission.testPaper.questions[i];

      const prompt = `
        You are an expert academic professor in the field of ${submission.testPaper.domain}.
        Task: Grade the student's answer based on professional accuracy.

        Question: ${questionData.questionText}
        Student Answer: ${studentAns}
        Max Marks: ${questionData.maxMarks}

        Return ONLY a JSON object with this exact structure:
        {
          "score": number,
          "strongPoint": "text",
          "weakPoint": "text",
          "suggestion": "text"
        }
      `;

      try {
        let result;
        try {
          result = await model.generateContent(prompt);
        } catch (apiErr) {
          if (
            apiErr.message.includes("503") ||
            apiErr.message.includes("demand")
          ) {
            console.log(
              `🔄 503 Hit on Q${i + 1}. Retrying with stable gemini-2.5-flash...`,
            );
            const fallbackModel = genAI.getGenerativeModel({
              model: "gemini-2.5-flash",
            });
            result = await fallbackModel.generateContent(prompt);
          } else {
            throw apiErr;
          }
        }

        const response = await result.response;
        let text = response.text();

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        let feedback = {
          score: 0,
          strongPoint: "Manual Review Required",
          weakPoint: "AI formatting error",
          suggestion: "Please check terminal logs",
        };

        if (jsonMatch) {
          try {
            feedback = JSON.parse(jsonMatch[0]);
          } catch (parseError) {
            console.error("❌ Inner JSON Parse Error:", parseError.message);
          }
        }

        const finalScore = Number(feedback.score) || 0;

        evaluatedAnswers.push({
          questionId: questionData._id,
          answerText: studentAns,
          strongPoint: feedback.strongPoint || "Correct points noted.",
          weakPoint: feedback.weakPoint || "Conceptual gaps identified.",
          suggestion: feedback.suggestion || "Review the core concepts.",
          marksObtained:
            finalScore > questionData.maxMarks
              ? questionData.maxMarks
              : finalScore,
        });

        totalScore += finalScore;
      } catch (err) {
        console.error(`❌ Gemini Question ${i + 1} Error:`, err.message);

        evaluatedAnswers.push({
          questionId: questionData._id,
          answerText: studentAns,
          strongPoint: "Review Required",
          weakPoint: "AI temporarily overloaded. Please re-run.",
          suggestion: "Teacher must verify execution details.",
          marksObtained: 0,
        });
      }
    }

    // Update the submission document arrays and total numbers
    submission.answers = evaluatedAnswers;
    submission.totalScore = totalScore;

    // ✅ FIX: Removed status property allocation completely to dodge strict Mongoose validation enums.

    await submission.save();

    res.json({
      message: "✅ AI Evaluation complete.",
      totalScore,
      submission,
    });
  } catch (error) {
    console.error("❌ CRITICAL EVALUATION FAILURE:", error.message);
    res.status(500).json({
      message: "Global evaluation failure",
      error: error.message,
    });
  }
};
