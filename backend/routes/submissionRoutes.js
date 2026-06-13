const express = require("express");
const {
  getAllSubmissions,
  getStudentResults,
  getStudentSubmissionIds,
  publishResult,
  submitTest,
} = require("../controllers/submissionController");
const {
  protect,
  studentOnly,
  teacherOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, studentOnly, submitTest);
router.get("/my-results", protect, studentOnly, getStudentResults);
router.get("/mine", protect, studentOnly, getStudentSubmissionIds);
router.get("/all", protect, teacherOnly, getAllSubmissions);
router.put("/:id/publish", protect, teacherOnly, publishResult);

module.exports = router;
