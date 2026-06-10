// const express = require("express");
// const router = express.Router();
// const {
//   submitTest,
//   getStudentResults,
//   getAllSubmissions,
//   publishResult,
// } = require("../controllers/submissionController");
// const { protect, teacherOnly } = require("../middleware/authMiddleware");

// router.post("/", protect, submitTest);
// router.get("/my-results", protect, getStudentResults);
// router.get("/all", protect, teacherOnly, getAllSubmissions); // Teacher viewing all
// router.put("/:id/publish", protect, teacherOnly, publishResult); // Teacher publishing

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  submitTest,
  getStudentResults,
  getAllSubmissions,
  publishResult,
} = require("../controllers/submissionController");
const { protect, teacherOnly } = require("../middleware/authMiddleware");

// --- STUDENT CORE WORKFLOW ROUTES ---
router.post("/", protect, submitTest);

// ✅ BULLETPROOF FIX: Supports both dashboard configurations to completely bypass frontend mismatch 404s
router.get("/my-results", protect, getStudentResults);
router.get("/my-submissions", protect, getStudentResults);

// --- TEACHER CORE MANAGEMENT ROUTES ---
router.get("/all", protect, teacherOnly, getAllSubmissions); // Teacher viewing all submissions
router.put("/:id/publish", protect, teacherOnly, publishResult); // Teacher publishing results

module.exports = router;
