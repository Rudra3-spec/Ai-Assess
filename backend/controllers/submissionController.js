// const Submission = require("../models/Submission");
// const TestPaper = require("../models/TestPaper");

// exports.submitTest = async (req, res) => {
//   try {
//     const { testPaperId, answers } = req.body;
//     const submission = await Submission.create({
//       student: req.user.id,
//       testPaper: testPaperId,
//       answers,
//       status: "Pending",
//     });
//     res.status(201).json({
//       message: "Test submitted successfully!",
//       submissionId: submission._id,
//     });
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Submission failed", error: error.message });
//   }
// };

// exports.getStudentResults = async (req, res) => {
//   try {
//     const results = await Submission.find({ student: req.user.id })
//       .populate("testPaper", "title domain")
//       .sort("-createdAt");
//     res.json(results);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // NEW: Allow teachers to see all submissions
// exports.getAllSubmissions = async (req, res) => {
//   try {
//     const submissions = await Submission.find()
//       .populate("student", "name email")
//       .populate("testPaper", "title domain")
//       .sort("-createdAt");
//     res.json(submissions);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.publishResult = async (req, res) => {
//   try {
//     const submission = await Submission.findByIdAndUpdate(
//       req.params.id,
//       { status: "Published" },
//       { new: true },
//     );
//     res.json({
//       message: "Results published to student dashboard!",
//       submission,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Publishing failed" });
//   }
// };

// exports.getAllSubmissions = async (req, res) => {
//   try {
//     const submissions = await Submission.find()
//       .populate("student", "name email")
//       .populate({
//         path: "testPaper",
//         select: "title domain questions", // Explicitly fetch questions
//       })
//       .sort("-createdAt");
//     res.json(submissions);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const Submission = require("../models/Submission");
const TestPaper = require("../models/TestPaper");

// ✅ Submit an assessment
exports.submitTest = async (req, res) => {
  try {
    const { testPaperId, answers } = req.body;
    const submission = await Submission.create({
      student: req.user.id,
      testPaper: testPaperId,
      answers,
      status: "Pending",
    });
    res.status(201).json({
      message: "Test submitted successfully!",
      submissionId: submission._id,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Submission failed", error: error.message });
  }
};

// ✅ Fetch submissions belonging to the logged-in student
exports.getStudentResults = async (req, res) => {
  try {
    const results = await Submission.find({ student: req.user.id })
      // Explicitly population questions so that StudentResults.jsx detailed modal works flawlessly!
      .populate("testPaper", "title domain questions")
      .sort("-createdAt");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Allow teachers to see all student submissions (Cleaned up duplicates)
exports.getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate("student", "name email")
      .populate({
        path: "testPaper",
        select: "title domain questions", // Explicitly fetch questions for evaluation matching
      })
      .sort("-createdAt");
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update submission parameters on manual verification or final publication
exports.publishResult = async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { status: "Published" },
      { new: true },
    );
    res.json({
      message: "Results published to student dashboard!",
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: "Publishing failed" });
  }
};
